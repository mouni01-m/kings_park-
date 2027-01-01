import Image from "next/image";
import { AcademicHero } from "../academic-hero";
import { film as footage } from "@/lib/films";
import { InnerPage } from "@/components/inner-page";
import { AdmissionEnquiryForm } from "@/components/admission-enquiry-form";
import { Film } from "@/components/motion";
import styles from "../admission.module.css";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({ title: "Primary School in Ennore, Chennai | King's Park", description: "Explore primary learning at King's Park in Ennore, Chennai, where reading, writing, mathematics and activities build strong foundations through Class V.", path: "/academics/primary" });
export default function Page() {
  return (
    <InnerPage
      hero={<AcademicHero stage="primary" description="Explore primary learning at King's Park in Ennore, Chennai, where reading, writing, mathematics and activities build strong foundations through Class V." />}
    >
      <section id="learning" className="container chapter duo">
        <Film {...footage("study")} />
        <div>
          <h2>Finding a voice</h2>
          <p>
            From reading aloud to explaining how they solved a sum, children
            practise putting their thoughts into words. Language activities,
            sport and performances give them more ways to share what they know.
          </p>
        </div>
      </section>
      <section
        className={`container chapter ${styles.admission}`}
        aria-label="Admission form"
      >
        <AdmissionEnquiryForm programme="Primary" />
        <div className={styles.overview}>
          <Image
            className={styles.classroom}
            src="/images/little%20movements/classroom%20learning%20.jpeg"
            alt="Coloured pencils and drawings on a classroom table"
            width={641}
            height={1140}
            unoptimized
          />
          <h3>Learning Today, Leading Tomorrow</h3>
          <p>
            We inspire young minds through engaging classroom experiences,
            creative activities and meaningful learning. Our primary education
            nurtures curiosity, builds strong foundations and prepares children
            for a confident future.
          </p>
        </div>
      </section>
    </InnerPage>
  );
}
