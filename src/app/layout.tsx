import type { Metadata } from "next";
import { type ReactNode } from "react";
import "@fontsource-variable/nunito/index.css";
import "@fontsource-variable/dm-sans/index.css";
import "lenis/dist/lenis.css";
import "./globals.css";
import "./school.css";
import "pannellum/build/pannellum.css";
import "./cinema.css";
import "./red.css";
import "./videos.css";
import { SchoolBackdrop } from "@/components/school-backdrop";
import { schoolAddress, schoolEmail, schoolName, schoolPhone, siteUrl } from "@/lib/seo";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: "King's Park Nursery & Primary School | Ennore, Chennai", template: "%s" },
  description: "King's Park Nursery and Primary School in Ennore, Chennai, welcomes children from Nursery through Class V. Explore learning, school life and admissions.",
  alternates: { canonical: "/" },
  openGraph: { title: "King's Park Nursery & Primary School | Ennore, Chennai", description: "Nursery and primary learning, activities and admissions at King's Park in Ennore, Chennai.", url: "/", siteName: schoolName, locale: "en_IN", type: "website", images: [{ url: "/opengraph-image.png", width: 1200, height: 630, alt: "King's Park Nursery and Primary School in Ennore, Chennai" }] },
  twitter: { card: "summary_large_image", title: "King's Park Nursery & Primary School | Ennore, Chennai", description: "Nursery and primary learning, activities and admissions at King's Park in Ennore, Chennai.", images: ["/opengraph-image.png"] },
  robots: { index: true, follow: true },
  verification: {
    ...(process.env.GOOGLE_SITE_VERIFICATION ? { google: process.env.GOOGLE_SITE_VERIFICATION } : {}),
    ...(process.env.BING_SITE_VERIFICATION ? { other: { "msvalidate.01": process.env.BING_SITE_VERIFICATION } } : {}),
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    // Writing extensions add attributes to both root elements before hydration.
    <html lang="en" className="h-full antialiased" suppressHydrationWarning>
      <body className="min-h-full flex flex-col" suppressHydrationWarning>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@graph": [
                { "@type": "ElementarySchool", "@id": `${siteUrl}/#school`, name: schoolName, url: siteUrl, foundingDate: "2004", telephone: schoolPhone, email: schoolEmail, address: schoolAddress, logo: `${siteUrl}/images/King%E2%80%99s%20Park%20Gold%20Crest%20Logo.png`, image: `${siteUrl}/images/King%E2%80%99s%20Park%20Gold%20Crest%20Logo.png`, sameAs: ["https://www.instagram.com/kingsparkacademy/"], openingHoursSpecification: [{ "@type": "OpeningHoursSpecification", dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"], opens: "09:00", closes: "16:00" }], contactPoint: [{ "@type": "ContactPoint", contactType: "school enquiries", telephone: schoolPhone, email: schoolEmail, areaServed: "IN", availableLanguage: "English" }] },
                { "@type": "WebSite", "@id": `${siteUrl}/#website`, url: siteUrl, name: schoolName, inLanguage: "en-IN", publisher: { "@id": `${siteUrl}/#school` } },
              ],
            }),
          }}
        />
        <SchoolBackdrop />
        {children}
      </body>
    </html>
  );
}
