import { isIP } from "node:net";
import { z } from "zod";

const MAX_BODY_BYTES = 16 * 1024;
const RATE_WINDOW_MS = 15 * 60 * 1000;
const RATE_LIMIT = 5;

const requestsByIp = new Map<string, { count: number; resetAt: number }>();

function currentIndiaDate() {
  const parts = new Intl.DateTimeFormat("en-IN", {
    timeZone: "Asia/Kolkata",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(new Date());
  const part = (type: Intl.DateTimeFormatPartTypes) =>
    parts.find((item) => item.type === type)?.value ?? "";
  return `${part("year")}-${part("month")}-${part("day")}`;
}

function normalizeMobile(value: unknown) {
  if (typeof value !== "string") return value;
  const compact = value.trim().replace(/[\s().-]/g, "");
  return compact.startsWith("+91") ? compact.slice(3) : compact;
}

const mobileSchema = z.preprocess(
  normalizeMobile,
  z.string().regex(/^[6-9]\d{9}$/, "Enter a valid 10-digit Indian mobile number."),
);

const emailSchema = z.string().trim().email().max(254);

const admissionEnquirySchema = z.object({
  submissionId: z.uuid(),
  submittedAt: z.iso.datetime().refine((value) => {
    const age = Date.now() - new Date(value).valueOf();
    return age >= -60_000 && age <= 10 * 60_000;
  }),
  requestType: z.literal("admission"),
  applicantName: z.string().trim().min(2).max(100),
  parentName: z.string().trim().min(2).max(100),
  email: emailSchema,
  mobile: mobileSchema,
  grade: z.enum([
    "Nursery",
    "LKG",
    "UKG",
    "Class I",
    "Class II",
    "Class III",
    "Class IV",
    "Class V",
  ]),
  message: z.string().trim().max(2000),
  website: z.string().optional(),
}).strict();

const assistanceRequestFields = z.object({
  submissionId: z.uuid(),
  submittedAt: z.iso.datetime().refine((value) => {
    const age = Date.now() - new Date(value).valueOf();
    return age >= -60_000 && age <= 10 * 60_000;
  }),
  name: z.string().trim().min(2).max(100),
  contactNumber: mobileSchema,
  preferredDate: z
    .iso
    .date()
    .refine((value) => value >= currentIndiaDate(), {
      message: "Choose today or a future date.",
    }),
  website: z.string().optional(),
}).strict();
const schoolTourSchema = assistanceRequestFields.extend({
  requestType: z.literal("school-tour"),
});
const teamMeetingSchema = assistanceRequestFields.extend({
  requestType: z.literal("team-meeting"),
});

const applicationSchema = admissionEnquirySchema
  .omit({ message: true })
  .extend({
    requestType: z.literal("application"),
    grade: z.enum(["Nursery", "Primary"]),
    birthDate: z.iso
      .date()
      .refine((date) => date <= currentIndiaDate()),
    gender: z.enum(["Female", "Male", "Other", "Prefer not to say"]),
    previousSchool: z.string().trim().max(150).default(""),
    address: z.string().trim().min(5).max(500),
  });

const contactSchema = admissionEnquirySchema.extend({
  requestType: z.literal("contact"),
  parentName: z.literal("").default(""),
  grade: z.enum([
    "Admissions",
    "Campus visit",
    "Academics",
    "School office",
    "Other",
  ]),
  message: z.string().trim().min(5).max(2000),
}).strict();

const enquirySchema = z.discriminatedUnion("requestType", [
  applicationSchema,
  contactSchema,
  admissionEnquirySchema,
  schoolTourSchema,
  teamMeetingSchema,
]);

function escapeHtml(value: string) {
  return value.replace(/[&<>"']/g, (character) => {
    const entities: Record<string, string> = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;",
    };
    return entities[character];
  });
}

async function readBoundedBody(request: Request) {
  const declaredLength = Number(request.headers.get("content-length") || 0);
  if (declaredLength > MAX_BODY_BYTES) throw new Error("too_large");
  if (!request.body) throw new Error("invalid_body");

  const reader = request.body.getReader();
  const chunks: Uint8Array[] = [];
  let size = 0;
  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    size += value.byteLength;
    if (size > MAX_BODY_BYTES) {
      await reader.cancel();
      throw new Error("too_large");
    }
    chunks.push(value);
  }

  const body = new Uint8Array(size);
  let offset = 0;
  for (const chunk of chunks) {
    body.set(chunk, offset);
    offset += chunk.byteLength;
  }
  return new TextDecoder().decode(body);
}

function getClientIp(request: Request) {
  const forwardedFor = request.headers
    .get("x-vercel-forwarded-for")
    ?.split(",")[0]
    ?.trim();
  if (forwardedFor && isIP(forwardedFor)) return forwardedFor;
  if (process.env.NODE_ENV !== "production") return "local-development";
  return "unknown-client";
}

async function checkRateLimit(request: Request) {
  const ip = getClientIp(request);
  const now = Date.now();

  for (const [key, entry] of requestsByIp) {
    if (entry.resetAt <= now) requestsByIp.delete(key);
  }

  const current = requestsByIp.get(ip);
  if (!current || current.resetAt <= now) {
    requestsByIp.set(ip, { count: 1, resetAt: now + RATE_WINDOW_MS });
    return { status: "allowed" as const };
  }
  if (current.count >= RATE_LIMIT) {
    return {
      status: "limited" as const,
      retryAfter: Math.max(1, Math.ceil((current.resetAt - now) / 1000)),
    };
  }
  current.count += 1;
  return { status: "allowed" as const };
}

export async function POST(request: Request) {
  const rateLimit = await checkRateLimit(request);
  if (rateLimit.status === "limited") {
    return Response.json(
      { message: "Too many requests. Please wait a little and try again." },
      { status: 429, headers: { "Retry-After": String(rateLimit.retryAfter) } },
    );
  }

  const origin = request.headers.get("origin");
  if (!origin || origin !== new URL(request.url).origin) {
    return Response.json(
      { message: "Please submit this form from the King's Park website." },
      { status: 403 },
    );
  }

  let body: unknown;
  try {
    body = JSON.parse(await readBoundedBody(request));
  } catch (error) {
    const tooLarge = error instanceof Error && error.message === "too_large";
    return Response.json(
      { message: tooLarge ? "This form submission is too large." : "Please submit a valid enquiry form." },
      { status: tooLarge ? 413 : 400 },
    );
  }

  const parsed = enquirySchema.safeParse(body);
  if (!parsed.success || parsed.data.website?.trim()) {
    return Response.json(
      { message: "Please check your details and submit the form again." },
      { status: 400 },
    );
  }

  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.RESEND_FROM_EMAIL;
  const to = process.env.ADMISSIONS_TO_EMAIL;
  if (!apiKey || !from || !to) {
    return Response.json(
      { message: "The school enquiry service is temporarily unavailable. Please try again later or call the school." },
      { status: 503 },
    );
  }

  const enquiry = parsed.data;
  const submittedAt = new Intl.DateTimeFormat("en-IN", {
    dateStyle: "full",
    timeStyle: "long",
    timeZone: "Asia/Kolkata",
  }).format(new Date(enquiry.submittedAt));
  const isContact = enquiry.requestType === "contact";
  const isApplication = enquiry.requestType === "application";
  const requestTitle = isContact
    ? "Contact enquiry"
    : isApplication
      ? "Admission application"
      : enquiry.requestType === "admission"
        ? "Admission enquiry"
        : enquiry.requestType === "school-tour"
          ? "School tour request"
          : "Meet our team request";

  const fields: Array<[string, string]> = [
    ["Enquiry type", requestTitle],
    ["Submitted", submittedAt],
  ];
  if (enquiry.requestType === "school-tour" || enquiry.requestType === "team-meeting") {
    fields.push(
      ["Name", enquiry.name],
      ["Mobile number", enquiry.contactNumber],
      ["Preferred date", enquiry.preferredDate],
    );
  } else {
    const contact = enquiry.requestType === "contact";
    fields.push(
      [contact ? "Contact name" : "Student name", enquiry.applicantName],
      ...(!contact
        ? [["Parent/guardian name", enquiry.parentName] as [string, string]]
        : []),
      ["Mobile number", enquiry.mobile],
      ["Email address", enquiry.email],
      [contact ? "Enquiry topic" : enquiry.requestType === "application" ? "Applying for" : "Class requested", enquiry.grade],
    );
  }

  if (enquiry.requestType === "application") {
    fields.push(
      ["Date of birth", enquiry.birthDate],
      ["Gender", enquiry.gender],
      ["Previous school", enquiry.previousSchool || "Not provided"],
      ["Address", enquiry.address],
    );
  } else if (enquiry.requestType !== "school-tour" && enquiry.requestType !== "team-meeting") {
    fields.push(["Additional message", enquiry.message || "Not provided"]);
  }

  const text = fields.map(([label, value]) => `${label}:\n${value}`).join("\n\n");
  const html = `<div style="font-family:Arial,sans-serif;color:#342b27;max-width:640px;margin:auto;border:1px solid #e9dfd2;border-radius:8px;overflow:hidden"><div style="background:#6f1d2c;color:#fff;padding:22px 26px"><div style="font-size:12px;letter-spacing:1px;text-transform:uppercase;color:#f0d9a5">King’s Park Nursery and Primary School</div><h1 style="font-size:22px;margin:10px 0 0">${escapeHtml(requestTitle)}</h1></div><div style="padding:12px 26px 24px">${fields.map(([label, value]) => `<p style="margin:14px 0;line-height:1.5"><strong style="color:#6f1d2c">${escapeHtml(label)}</strong><br>${escapeHtml(value).replace(/\n/g, "<br>")}</p>`).join("")}</div></div>`;
  const contactName =
    enquiry.requestType === "school-tour" || enquiry.requestType === "team-meeting"
      ? enquiry.name
      : enquiry.applicantName;

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      signal: AbortSignal.timeout(8_000),
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
        "Idempotency-Key": `school-enquiry/${enquiry.submissionId}`,
      },
      body: JSON.stringify({
        from,
        to: [to],
        ...(enquiry.requestType !== "school-tour" && enquiry.requestType !== "team-meeting"
          ? { reply_to: enquiry.email }
          : {}),
        subject: `${requestTitle} from ${contactName.replace(/[\r\n\u0000-\u001f]/g, " ")}`,
        text,
        html,
      }),
    });

    if (!response.ok) {
      return Response.json(
        { message: "We couldn’t send your enquiry right now. Please try again later or call the school." },
        { status: 502 },
      );
    }

    return Response.json({
      message: "Thank you for contacting King's Park Nursery and Primary School. Your enquiry has been received successfully. Our school team will contact you shortly.",
    });
  } catch {
    return Response.json(
      { message: "We couldn’t send your enquiry right now. Please try again later or call the school." },
      { status: 502 },
    );
  }
}
