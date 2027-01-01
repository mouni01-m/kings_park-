# King's Park SEO, AEO, GEO & Technical SEO Audit

**Site:** [https://kingsparkacademy.in](https://kingsparkacademy.in)  
**Review date:** 1 January 2027  
**Scope:** Source-code and content review of the Next.js website. Search Console, Bing Webmaster Tools, live deployment headers, rankings, traffic, indexing and AI citations were not available for verification.

## Summary

The site now has page-specific titles and descriptions, canonical URLs, Open Graph and X/Twitter metadata, an automatically generated social image, structured school and website entities, a native XML sitemap, and a robots file. Admissions includes visible answers to common family questions and matching FAQ structured data. Search phrases below are recommendations based on page content and local intent, not measured search volume.

## Original audit findings

| Area | Finding before this update | Result |
|---|---|---|
| Metadata | Root-only defaults; child pages had brief titles and lacked canonical/share metadata; no full metadata coverage for activity detail pages | FIXED |
| Canonicals | No shared canonical base or per-page canonical declarations | FIXED |
| Sitemap | Custom XML route used request host as fallback, omitted `/activities` and included no reliable metadata; redirected pages were not listed in route inventory | FIXED |
| Robots | No App Router `robots.txt` metadata route found | FIXED |
| Structured data | One inline school object lacked stable IDs, state, hours, URL, logo/social linkage and a website entity | FIXED |
| Answer content | Admissions page had enquiry instructions but no compact visible FAQ | FIXED |
| Headings and links | Shared hero components provide visible H1s; route links connect key pages | PASS (source review) |
| Images and video | Existing useful alt text, local assets and Next.js media components found; permission state cannot be verified from source | NEEDS SCHOOL CONFIRMATION |
| Redirects and external links | `/news` and `/careers` are permanent redirects; external profiles and live host behavior need deployment/owner verification | NEEDS LIVE CHECK |
| Index state and performance | Search indexing and Core Web Vitals require live tools/data | NEEDS TESTING |

## Page metadata and intent map

| URL | Page title | Primary topic / intent | Status |
|---|---|---|---|
| `/` | King's Park Nursery & Primary School \| Ennore, Chennai | School in Ennore; brand and local discovery | FIXED |
| `/about` | About King's Park School \| Vision & Learning in Ennore | School background and community | FIXED |
| `/academics` | Nursery & Primary Education in Ennore \| King's Park | Nursery and primary programmes | FIXED |
| `/academics/nursery` | Nursery School in Ennore, Chennai \| King's Park | Nursery learning and admissions | FIXED |
| `/academics/primary` | Primary School in Ennore, Chennai \| King's Park | Primary learning through Class V | FIXED |
| `/admissions` | School Admissions in Ennore, Chennai \| King's Park | Nursery and primary admission enquiry | FIXED |
| `/activities` | School Activities & Student Development \| King's Park | School activities and student development | FIXED |
| `/activities/janmashtami` | Janmashtami Celebrations at King's Park \| Ennore, Chennai | Janmashtami school photos | FIXED |
| `/activities/graduation-day` | Graduation Day at King's Park \| Ennore, Chennai | Graduation celebration photos | FIXED |
| `/activities/fancy-dress` | Fancy Dress Competition at King's Park \| Ennore, Chennai | Fancy dress event photos | FIXED |
| `/activities/annual-dance` | Annual Dance Performance at King's Park \| Ennore, Chennai | Annual dance event photos | FIXED |
| `/school-life` | Student Life at King's Park School, Ennore | School life gallery | FIXED |
| `/gallery` | King's Park School Gallery \| Campus & Activities | School gallery | FIXED |
| `/contact` | Contact King's Park School \| Ennore, Chennai | Address and contact details | FIXED |
| `/parent-corner` | Parent Information & School Resources \| King's Park | Family and school information | FIXED |

Every indexable page has a canonical URL, an explicit index/follow directive, a unique description, and share metadata. Page titles are absolute, so the site template does not append duplicate brand text. `/news` and `/careers` redirect and are omitted from the sitemap. The sitemap is generated from canonical routes and known activity categories, without guessed `lastModified` dates.

Final meta descriptions:

| URL | Meta description |
|---|---|
| `/` | King's Park Nursery and Primary School in Ennore, Chennai, welcomes children from Nursery through Class V. Explore learning, activities and admissions. |
| `/about` | Learn about King's Park Nursery and Primary School, its founders and learning community in Ennore, Chennai, established in 2004. |
| `/academics` | Explore nursery and primary learning at King's Park in Ennore, Chennai, with programmes from early years through Class V. |
| `/academics/nursery` | Discover nursery learning at King's Park in Ennore, Chennai, where stories, songs and play help young children explore and settle into school. |
| `/academics/primary` | Explore primary learning at King's Park in Ennore, Chennai, where reading, writing, mathematics and activities build strong foundations through Class V. |
| `/admissions` | Enquire about Nursery and primary admissions at King's Park in Ennore, Chennai. Contact the school about classes, eligibility, fees, documents or a visit. |
| `/activities` | Explore yoga, silambam, karate, language learning and school celebrations at King's Park Nursery and Primary School in Ennore, Chennai. |
| `/activities/janmashtami` | A joyful celebration of tradition, colour and childhood. View photographs from this King's Park Nursery and Primary School celebration in Ennore, Chennai. |
| `/activities/graduation-day` | Celebrating every milestone and a bright new beginning. View photographs from this King's Park Nursery and Primary School celebration in Ennore, Chennai. |
| `/activities/fancy-dress` | Big imaginations take centre stage. View photographs from this King's Park Nursery and Primary School celebration in Ennore, Chennai. |
| `/activities/annual-dance` | A showcase of rhythm, confidence and creativity. View photographs from this King's Park Nursery and Primary School celebration in Ennore, Chennai. |
| `/school-life` | See student art, classroom projects, celebrations and everyday moments from life at King's Park Nursery and Primary School in Ennore. |
| `/gallery` | Browse photographs of King's Park school celebrations, student projects, classroom learning and activities in Ennore, Chennai. |
| `/contact` | Contact King's Park Nursery and Primary School in Ulaganathapuram, Ennore. Find the address, office hours, phone, email and visit information. |
| `/parent-corner` | Find family information, school office hours and admission guidance for King's Park Nursery and Primary School in Ennore, Chennai. |

## Keyword and content recommendations

Suggested page targeting (no volume or ranking claim):

| Page | Suggested phrase themes |
|---|---|
| Home | primary school in Ennore; school in Ennore, Chennai |
| Nursery | nursery school in Ennore; nursery admissions in Ennore |
| Primary | primary school in Ennore; primary admission in Ennore |
| Admissions | school admissions in Ennore; Nursery and primary admission enquiry |
| Academics | nursery and primary education in Ennore |
| Activities | school activities, yoga, silambam, karate and celebrations in Ennore |
| School life / Gallery | school life, classroom projects and celebrations at King's Park |
| About / Contact / Parent Corner | brand, location, contact and family information |

The visible content already describes the school's classes, teaching activities, community and contact options. Keep each page focused on its topic, use natural local references, and update copy only when school facts change. Avoid unsupported claims about curriculum accreditation, exam outcomes, facilities, fees or admissions eligibility.

## Structured data and local discovery

- **School entity:** `ElementarySchool` graph node with stable `@id`, school name, canonical URL, 2004 founding date (already stated by the site), address, phone, email, logo/image, office hours and the official Instagram profile.
- **Website entity:** `WebSite` node connected to the school entity and marked `en-IN`.
- **Admissions FAQ:** `FAQPage` markup matches the five visible questions and answers on `/admissions`.
- No review, rating, award, course, event or breadcrumb data is invented.
- Address and office details match the current Contact page: 8th Street, Ulaganathapuram, Ennore, Chennai 600057; Monday–Saturday, 9 am–4 pm.
- Google Business Profile accuracy, verification and category settings require an owner account and remain **NEEDS CONFIGURATION**. Keep its name, address, phone, hours and website consistent with the site.

## Technical SEO and sharing

- Canonical origin defaults to `https://kingsparkacademy.in`; `NEXT_PUBLIC_SITE_URL` can specify the production origin.
- Next.js metadata includes canonical URLs, Open Graph and X/Twitter card data. `opengraph-image.png` is rendered from a brand graphic, avoiding reuse of pupil photographs for link previews.
- Native `/sitemap.xml` contains the home, content and activity category pages. `/robots.txt` permits crawling and points to the sitemap.
- No route was added for authentication or private content. Form API behavior is not a search landing page.
- HTTPS and host redirects (HTTP → HTTPS and www/non-www → canonical host) need confirmation on the deployed Vercel domain: **NEEDS LIVE CHECK**.
- Google and Bing verification tokens are optional blank variables in `.env.example`; add actual values only when registering the site with those services.
- No analytics service was introduced. GA4/Search Console performance measurement requires owner configuration and was not tested.

## Content and media checks

- Main page sections use a single visible page-level H1 through the shared hero components; section headings follow beneath it.
- Existing useful image alt text and descriptive media names were retained. Decorative imagery continues to use decorative treatment where appropriate.
- Images and video are served from the site's own assets and existing Next.js media components. No external paid SEO service was added.
- Internal navigation connects academic, admission, activity, school-life and contact content. Keep links updated if route names change.
- As the galleries show children, confirm the school has the required guardian permissions for public display and search indexing before publishing those photos. This review cannot establish permission status.

## AEO and GEO actions

- Admissions answers direct questions about offered classes, location, contact methods, office hours and arranging a visit. Matching FAQ markup is included.
- Keep answers concise, factual and visible to visitors; update the page and schema together when school policies change.
- For future AI/search answer visibility, publish only confirmed information, maintain a complete school profile, and make contact/location details consistent across trusted listings. No system can guarantee inclusion or citations in generated answers.
- An `llms.txt` file was considered and not added: it is not required for Google indexing, and the existing server-rendered pages, sitemap and robots file provide the supported discovery paths. No AI-specific metadata or crawler-only content was added.

## Recommended owner follow-up

1. Verify the canonical domain, HTTPS, redirects, sitemap and robots responses after deployment.
2. Add the deployed sitemap in Google Search Console and Bing Webmaster Tools; complete verification using the optional environment values if needed.
3. Check indexing and enhancement reports after crawlers revisit the pages; resolve any actual reported issues.
4. Confirm Google Business Profile ownership and keep business details aligned with the Contact page.
5. Confirm guardian media permissions for gallery images and review any requested removals promptly.
6. Recheck page titles, structured data and contact details when classes, hours, school policies or school branding change.

### Google Business Profile checklist

- Confirm the existing profile is owned and verified; do not create a duplicate.
- Select the most accurate available primary school category.
- Keep the school name, verified address, phone, hours and website URL consistent with this site.
- Add the admissions URL and current school photographs after confirming permissions.
- Publish only accurate school updates; do not solicit or create fabricated reviews.

## Verification status

Source-level implementation is **FIXED** for metadata, canonical URLs, structured data, sitemap, robots, and visible admissions answers.

| Check | Result |
|---|---|
| `npm ci` | PASS; dependencies installed, zero vulnerabilities reported |
| `npm run lint` | PASS |
| `npx tsc --noEmit` | PASS |
| `npm audit` | PASS; 0 vulnerabilities |
| `npm run build` | PASS; all routes generated |
| Local metadata smoke check | PASS; 15 indexable routes returned HTTP 200 with unique title/description, canonical and Open Graph image metadata |
| Local sitemap and robots check | PASS; HTTP 200, canonical sitemap URLs and redirect routes absent |
| JSON-LD syntax | PASS; school/website and FAQ JSON-LD parsed as JSON |
| Same-origin links | PASS; 15 distinct rendered destinations checked with no 404 or 5xx |
| Search Console/Bing, rich result eligibility, deployment redirect behavior and Core Web Vitals | NEEDS TESTING after deployment |
| Rankings, traffic, indexing and AI citations | NOT MEASURED |

Deployment behavior, webmaster verification, index coverage, rich result eligibility, rankings, traffic, and AI citations are **NEEDS LIVE CHECK** or **NOT MEASURED**; no such result is claimed here.
