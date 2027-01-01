# King's Park Production Security Audit

Audit date: 2027-01-01  
Scope: current Next.js App Router source, dependencies, build configuration, and the existing public enquiry workflows.

## Executive summary

The project is a public school website with one public enquiry POST endpoint and a public sitemap GET endpoint. There are no account, admin, database, upload, or private-record routes to protect. The enquiry route validates and emails application data to the school's configured inbox; the project does not persist submissions.

The code has server-side validation, a request-size cap, same-origin checking, best-effort in-memory rate limiting, Resend request timeouts, Resend idempotency keys, and production response headers. The previous external rate-limiting integration has been removed; no third-party rate-limiter service or credentials are required. In-memory limits are local to each running instance and are not guaranteed across Vercel serverless instances. Live Resend delivery, deployed Vercel headers, and site-specific performance/privacy controls still need dashboard or browser verification.

## 1. Application security

| Item | Result | Evidence and remaining limits |
|---|---|---|
| Authentication and authorization | NOT APPLICABLE | `src/app/api/admission-enquiry/route.ts` is the only application API route and is intentionally public for contact/admission requests. `src/app/sitemap.xml/route.ts` is public read-only. No admin, account, or private resource routes were found. |
| Server validation and sanitization | FIXED | The enquiry route uses strict Zod schemas for every request type, trims/normalizes fields, rejects unknown fields, validates dates and email/mobile formats, caps request bodies at 16 KiB, and escapes user values in HTML email output. The email subject strips control characters. Direct route checks exercised invalid phones, oversized payloads, and all six workflows with a mocked mail provider. |
| XSS and HTML injection | PASS | User-controlled values are escaped before interpolation into the HTML email template. User values are not rendered into website HTML. The only `dangerouslySetInnerHTML` found is static school JSON-LD in `src/app/layout.tsx`. |
| Indian mobile validation | PASS | Mobile inputs are required in the shared contact/admission/application form and the tour/meeting forms. Server validation accepts 10-digit Indian numbers with optional `+91`, including surrounding whitespace, and rejects incomplete/invalid numbers. |
| Rate limiting | FIXED (BEST EFFORT) | The route keeps an in-memory limit of five requests per 15 minutes per process-local key and returns `429` with `Retry-After`. It reads Vercel's `x-vercel-forwarded-for` only when it contains a valid IP; if unavailable, requests share an `unknown-client` bucket. Memory is not shared across Vercel instances, so clients may receive separate limits across instances and state resets on cold starts. There is no external rate-limiting service or credential requirement. |
| CAPTCHA / bot protection | NEEDS TESTING | The existing hidden honeypot remains active and the distributed limiter adds server-side controls. No CAPTCHA was added because it needs Cloudflare credentials and adds accessibility and completion friction. If spam persists, enable Turnstile and validate its token server-side. |
| Database and query security | NOT APPLICABLE | No database client, ORM, SQL, or query endpoint was found. Enquiries are sent directly to Resend and are not stored by this application. |
| CORS and CSRF | FIXED | No cross-origin CORS access is enabled. The state-changing form route requires an `Origin` matching the request origin. It has no authenticated cookie session, so there is no session-based CSRF privilege to exploit. |
| File uploads | NOT APPLICABLE | No file input or upload endpoint exists. |
| Admin and private data | NOT APPLICABLE | No admin functionality or private-data API exists. Application details are included only in the server-side school notification. No client-side storage of form submissions or analytics events was found. |
| Error logging and monitoring | NEEDS CONFIGURATION | The form API returns generic errors and does not log submitted fields, children's information, IP addresses, or provider response bodies. No error-monitoring integration exists. Configure a service such as Sentry only if the school needs production alerting, with request-body capture disabled. |

## 2. API and Resend security

| Item | Result | Evidence and remaining limits |
|---|---|---|
| Public route access | PASS | `POST /api/admission-enquiry` is public by design; unsupported methods are handled by Next.js. The sitemap route is public and read-only. |
| Request limits | PASS | The enquiry route rejects declared and streamed bodies above 16 KiB with `413`. Direct route verification returned `413`. |
| Origin and payload validation | PASS | Cross-origin requests with a mismatched `Origin` returned `403`; invalid phones returned `400`; strict schemas reject unexpected keys. |
| Resend key handling | PASS | `RESEND_API_KEY` is read only in the server route. No public environment variable exposes it. |
| Recipient and reply-to | PASS | The destination is `ADMISSIONS_TO_EMAIL`. Mocked submissions for contact, admission, nursery, primary, tour, and meeting all produced one school-recipient email. Valid parent email is used as Reply-To on message/application requests; tour and meeting requests omit Reply-To because those forms do not collect email. |
| Duplicate delivery | FIXED / NEEDS TESTING | Each client submission reuses a UUID idempotency key and submission timestamp across retries; the route forwards an `Idempotency-Key` to Resend. This prevents repeat sends when Resend receives the same request within its idempotency window. Live provider behavior was not tested. |
| External timeouts and errors | FIXED | Resend calls abort after eight seconds and return generic `502` errors without exposing provider details. No automatic retry is performed; client retries retain the same idempotency key. Provider timeout and delivery behavior need a live configuration test. |
| Parent confirmation | PASS | The route sends a single notification to the school's configured inbox and does not send acknowledgement or confirmation messages to parents. |

## 3. Production security checklist

| Item | Result | Evidence and remaining limits |
|---|---|---|
| HTTPS everywhere | NEEDS CONFIGURATION | Vercel provides TLS termination. Confirm the production custom domain and redirects in Vercel; this local repository cannot verify DNS or deployment settings. |
| Debug mode | PASS | Production behavior is controlled by `NODE_ENV`; no production debug flags or source-map opt-in were found. `unsafe-eval` is allowed only in development CSP. |
| Environment variables | NEEDS CONFIGURATION | `.env.example` contains blank secret placeholders. `.env*` remains ignored except `.env.example`. Set Resend values in Vercel Production and Preview as appropriate. Never commit `.env` or `.env.local`. |
| Dependencies | FIXED | `npm audit fix` updated vulnerable transitive `minimatch` packages within compatible ranges. `npm audit` now reports zero vulnerabilities. |
| Cookies | NOT APPLICABLE | No authentication or application cookies are used. |
| Private storage | NOT APPLICABLE | There is no private upload or object storage. |
| IDOR | NOT APPLICABLE | There are no user-owned records or resource identifiers. |
| Security headers | FIXED / NEEDS TESTING | `next.config.ts` configures CSP, HSTS in production, `nosniff`, referrer policy, permissions policy, frame denial, and cross-domain policy. The CSP allows same-origin scripts plus inline scripts required by the current static Next.js page/JSON-LD setup, and allows the existing Pexels video source. Production browser behavior needs a successful deployment check. |
| Secret leakage | PASS | No `.env` file is tracked. `RESEND_API_KEY` is server-only. |
| Public/private assets | NEEDS SCHOOL CONFIRMATION | The `public/` directory contains school photos and public video assets. `scripts/prepare-production.mjs` excludes `public/videos/activity` and `public/videos/about` source directories from the standalone package. No directory-listing route exists. Confirm that all remaining photos/videos are approved for public access. |
| Development endpoints | PASS | No admin, debug, or development API route was found. `useLocalPreview` explicitly hides sample teacher qualifications outside localhost. |

## 4. Infrastructure and performance

| Concept | Result | Evaluation |
|---|---|---|
| Rate limiting | FIXED (BEST EFFORT) | A lightweight process-local map limits requests without external infrastructure. Vercel instances do not share this map, so this is not a distributed or guaranteed global limit. |
| Caching | PASS | Next.js static/partial-prerendered public pages use framework defaults. The email POST route is not cached. It does not return submitted personal information. No personal enquiry data is cached. |
| Load balancing | NOT APPLICABLE | Vercel's managed edge/function platform is sufficient for this site. No separate load balancer is justified by current traffic or architecture. |
| Reverse proxy | NOT APPLICABLE | Vercel and Next.js already provide routing and proxy behavior. No custom Nginx or rewrite configuration is present or needed. |
| API gateway | NOT APPLICABLE | The single form route is adequately handled by Next.js with validation, same-origin checking, request limits, and rate limiting. No extra gateway is justified. |
| CI/CD | FIXED / NEEDS CONFIGURATION | `.github/workflows/ci.yml` runs `npm ci`, lint, TypeScript, `npm audit --audit-level=moderate`, and production build on pull requests and pushes to `main`. Configure Vercel's Git integration to require the GitHub CI check before production promotion. Workflow execution on GitHub was not observed in this local environment. |
| Docker | NOT APPLICABLE | The project deploys to Vercel and already builds a standalone Next.js output. Docker adds no needed capability. |
| Kubernetes | NOT APPLICABLE | Vercel manages runtime scaling; a school brochure/enquiry site does not need Kubernetes. |
| Service discovery | NOT APPLICABLE | The application calls the managed Resend endpoint directly; there are no internal services to discover. |
| Circuit breaker | NOT APPLICABLE | There is one low-volume email request and a short timeout with clear failure handling. A circuit breaker would add state and complexity without evidence of repeated provider failures. Resend idempotency supports safe client retry. |
| Images, fonts, and video | PASS / NEEDS TESTING | Local fonts are bundled, most images use `next/image`, video galleries use thumbnails and user-initiated playback, and source videos are removed from standalone output. No Lighthouse/Core Web Vitals run was performed, so real-device performance remains unmeasured. |
| JavaScript and animation | NEEDS TESTING | Existing client components use GSAP, Framer Motion, and video galleries. No redesign or speculative bundle changes were made. Bundle and Core Web Vitals measurements are needed before further optimization. |

## 5. Privacy and child data

| Item | Result | Evidence and remaining limits |
|---|---|---|
| Data exposure | PASS | Student and parent fields are sent from the form to the server over the same-origin API, then to the configured school inbox. They are not placed in URLs, local storage, analytics events, or logs. |
| Data persistence | PASS | No application database or browser persistence was found. Resend and the school's mail system retain submitted data under their own settings. |
| Privacy policy and consent | NEEDS CONFIGURATION | No privacy policy or consent implementation was found in the current pages. The school must provide an approved policy covering children's information, purpose, access, retention, parent rights, and the email/hosting providers. Do not treat this code audit as legal compliance. |
| Retention and access | NEEDS SCHOOL CONFIRMATION | Confirm who can access the admissions mailbox and how long applications and enquiry emails are retained/deleted. These controls are outside this repository. |
| Public school media | NEEDS SCHOOL CONFIRMATION | Confirm guardian permissions and school approval for all public images/videos of children. Repository inspection cannot establish consent. |

## 6. Verification performed

- `npm audit`: zero vulnerabilities after compatible transitive updates.
- `npm run lint`: passed in a clean isolated worktree after all source changes.
- `npx tsc --noEmit`: passed in a clean isolated worktree after all source changes.
- `npm ci` and `npm run build`: passed in the same isolated worktree. The production build generated the standalone output and excluded source video directories.
- Direct production-mode route checks with a mocked Resend fetch and no rate-limiter service variables: all six workflows returned success; each created one mocked notification addressed only to the school. No live email was sent.
- Invalid phone returned `400`; a 17 KiB body returned `413`; a mismatched origin returned `403`; six requests from one test IP returned `429` on the sixth request with `Retry-After: 900` using only the in-memory limiter.
- A valid +91 number with surrounding whitespace reached the email configuration stage (no Resend credentials were used during that check).
- The pre-existing local Next dev server returned `500` while logging a missing Tailwind Turbopack module during dependency reinstallation. It was not stopped because it was not started by this audit. The clean isolated production build passed. Restart the existing dev process to use the reinstalled dependencies.
- Production-mode HTTP check against the isolated standalone build returned `200` for `/contact` with CSP, HSTS, `nosniff`, referrer, permissions, and frame headers.
- No live Resend, Vercel production, browser, accessibility, or Core Web Vitals test was performed.

## 7. Manual configuration, prioritized

1. In Vercel, set `RESEND_API_KEY`, `RESEND_FROM_EMAIL`, and `ADMISSIONS_TO_EMAIL` for each environment that should send enquiries. Use a Resend sending-only key scoped to `kingsparkacademy.in` where available.
2. Set `NEXT_PUBLIC_SITE_URL` to the canonical HTTPS site origin so the sitemap uses the production domain. Verify custom-domain TLS and HTTP-to-HTTPS behavior.
3. Run the GitHub Actions workflow and require its CI check in Vercel before production deploys.
4. Have the school approve and publish a privacy policy, decide mailbox access and retention rules, and confirm photo/video permissions for children's media.
5. After deployment, submit one controlled test enquiry and confirm delivery to the school inbox, Reply-To, sender, and absence of parent confirmations. Resend supports the idempotency header used for retries; confirm it against the configured account during this test ([Resend idempotency documentation](https://resend.com/docs/dashboard/emails/idempotency-keys)). Then verify response headers and the six form workflows in desktop and mobile browsers.
6. The in-memory limiter needs no dashboard configuration, but it is best-effort per server process and cannot guarantee a global per-IP cap on Vercel.
7. Add Cloudflare Turnstile only if observed spam warrants its accessibility and operational trade-offs. Keep its secret server-side and validate every token in the route.

## Architecture decisions

Vercel's managed infrastructure makes extra load balancers, Nginx, an API gateway, Docker, Kubernetes, and service discovery unnecessary for the current single application. No database, upload feature, or external rate-limiting service is used. The in-memory limiter is a lightweight best-effort safeguard; it is not shared across Vercel instances and is not presented as a distributed guarantee.
