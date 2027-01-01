import type { Metadata } from "next";

const configuredSiteUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim();
export const siteUrl = new URL(
  configuredSiteUrl || "https://kingsparkacademy.in",
).origin;

export const schoolName = "King's Park Nursery and Primary School";
export const schoolPhone = "+91 8270661421";
export const schoolEmail = "academykingspark@gmail.com";
export const schoolAddress = {
  "@type": "PostalAddress",
  streetAddress: "8th Street, Ulaganathapuram, Ennore",
  addressLocality: "Chennai",
  addressRegion: "Tamil Nadu",
  postalCode: "600057",
  addressCountry: "IN",
};

export function pageMetadata({
  title,
  description,
  path,
}: {
  title: string;
  description: string;
  path: `/${string}` | "/";
}): Metadata {
  const url = new URL(path, `${siteUrl}/`).toString();
  const image = `${siteUrl}/opengraph-image.png`;

  return {
    title: { absolute: title },
    description,
    alternates: { canonical: path },
    openGraph: {
      title,
      description,
      url,
      siteName: schoolName,
      locale: "en_IN",
      type: "website",
      images: [
        {
          url: image,
          width: 1200,
          height: 630,
          alt: "King's Park Nursery and Primary School in Ennore, Chennai",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image],
    },
    robots: { index: true, follow: true },
  };
}
