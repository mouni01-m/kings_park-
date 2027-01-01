import { Film } from "@/components/motion";
import { film } from "@/lib/films";
import type { Metadata } from "next";
import { Mail, MessageCircle, Phone } from "lucide-react";
import { AdmissionAssistanceOptions } from "@/components/admission-assistance-options";
import { AdmissionEnquiryForm } from "@/components/admission-enquiry-form";
import { InnerPage } from "@/components/inner-page";
import { SchoolContactHero } from "@/components/school-contact-hero";
import { pageMetadata } from "@/lib/seo";

const admissionWhatsAppUrl =
  "https://wa.me/917989086003?text=" +
  encodeURIComponent(
    "Hello, I would like to enquire about admissions at King's Park Nursery and Primary School.",
  );

export const metadata: Metadata = pageMetadata({ title: "School Admissions in Ennore, Chennai | King's Park", description: "Enquire about Nursery and primary admissions at King's Park in Ennore, Chennai. Contact the school about classes, eligibility, fees, documents or a visit.", path: "/admissions" });

export default function Page() {
  return (
    <InnerPage
      hero={<SchoolContactHero page="admissions" />}
      mainClassName="admissions-page"
      mobileActionMode="admissions"
    >
      <section
        className="admission-enquiry-section"
        id="admission-enquiry-form"
      >
        <div className="container admission-enquiry-layout">
          <div className="admission-film" data-feature>
            <Film featured {...film("admissions")} />
          </div>
          <div data-intro-copy className="admission-enquiry-intro">
            <h2>Plan your child’s admission</h2>
            <p>
              Choose a class and tell us when you would like to start. Ask about
              age eligibility, fees, documents or a campus visit.
            </p>
            <div
              className="admission-contact-links"
              aria-label="School admission contact details"
            >
              <a href="tel:+918270661421">
                <Phone size={18} />
                <span>
                  <strong>Call Support</strong>
                  <small>+91 8270661421</small>
                </span>
              </a>
              <a
                href={admissionWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                <MessageCircle size={18} />
                <span>
                  <strong>WhatsApp Support</strong>
                  <small>+91 7989086003</small>
                </span>
              </a>
              <a href="mailto:academykingspark@gmail.com">
                <Mail size={18} />
                <span>
                  <strong>Email</strong>
                  <small>academykingspark@gmail.com</small>
                </span>
              </a>
            </div>
          </div>
          <AdmissionEnquiryForm />
        </div>
      </section>
      <AdmissionAssistanceOptions />
      <section className="container admission-faq" aria-labelledby="admission-faq-title">
        <h2 id="admission-faq-title">Admissions questions</h2>
        <div className="admission-faq-list">
          <details><summary>Which classes can families enquire about?</summary><p>King&apos;s Park offers classes from Nursery through Class V. Use the enquiry form to ask about the class you are considering.</p></details>
          <details><summary>Where is King&apos;s Park located?</summary><p>The school is at 8th Street, Ulaganathapuram, Ennore, Chennai 600057.</p></details>
          <details><summary>How can I ask about eligibility, fees or required documents?</summary><p>These details can vary by class and are not listed here. Contact the school by phone or email, or send an enquiry so the school team can guide you.</p></details>
          <details><summary>Can I arrange a school visit?</summary><p>Please call the school office ahead to arrange a school tour. The office is open Monday to Saturday, 9 am to 4 pm.</p></details>
          <details><summary>How do I contact the school?</summary><p>Call +91 8270661421 or email academykingspark@gmail.com. You can also use the admission enquiry form on this page.</p></details>
        </div>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: [
          { "@type": "Question", name: "Which classes can families enquire about?", acceptedAnswer: { "@type": "Answer", text: "King's Park offers classes from Nursery through Class V. Use the enquiry form to ask about the class you are considering." } },
          { "@type": "Question", name: "Where is King's Park located?", acceptedAnswer: { "@type": "Answer", text: "The school is at 8th Street, Ulaganathapuram, Ennore, Chennai 600057." } },
          { "@type": "Question", name: "How can I ask about eligibility, fees or required documents?", acceptedAnswer: { "@type": "Answer", text: "These details can vary by class and are not listed here. Contact the school by phone or email, or send an enquiry so the school team can guide you." } },
          { "@type": "Question", name: "Can I arrange a school visit?", acceptedAnswer: { "@type": "Answer", text: "Please call the school office ahead to arrange a school tour. The office is open Monday to Saturday, 9 am to 4 pm." } },
          { "@type": "Question", name: "How do I contact the school?", acceptedAnswer: { "@type": "Answer", text: "Call +91 8270661421 or email academykingspark@gmail.com. You can also use the admission enquiry form on this page." } },
        ] }) }} />
      </section>
    </InnerPage>
  );
}
