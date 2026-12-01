import Link from "next/link";
import { additionalServices, processSteps, services } from "@/app/data/site";
import SectionHeading from "../components/SectionHeading";
import ServiceCard from "../components/ServiceCard";
import styles from "../components/site.module.css";

export const metadata = {
  title: "Services",
  description:
    "Custom furniture, modular kitchens, doors, interior woodwork, restoration and wooden décor by Royal Wood Work.",
};

export default function ServicesPage() {
  return (
    <main>
      <section className={styles.pageHero}>
        <div className={styles.container}>
          <span className={styles.eyebrow}>Our services</span>
          <h1>Made for the way you live</h1>
          <p>
            Choose a piece from our craft or tell us what you have in mind. We
            design, build and fit it for your space.
          </p>
        </div>
      </section>

      <section className={styles.section}>
        <div className={styles.container}>
          <div className={styles.serviceGrid}>
            {services.map((service) => (
              <ServiceCard key={service.title} service={service} />
            ))}
          </div>
        </div>
      </section>

      <section className={styles.sectionAlt}>
        <div className={styles.container}>
          <SectionHeading
            eyebrow="Additional services"
            title="A little extra help"
            description="Everything around the furniture, so the whole job feels easy."
          />
          <ul className={styles.pillGrid}>
            {additionalServices.map((item) => (
              <li key={item} className={styles.pill}>
                {item}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className={styles.section}>
        <div className={styles.container}>
          <SectionHeading
            eyebrow="How it works"
            title="From idea to installation"
            description="Four simple steps, with you in the loop throughout."
          />
          <div className={styles.processGrid}>
            {processSteps.map((step) => (
              <div key={step.number} className={styles.processStep}>
                <span className={styles.reasonNumber}>{step.number}</span>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.container}>
        <div className={styles.ctaBanner}>
          <div>
            <span className={styles.eyebrow}>Not sure where to start?</span>
            <h2>We are happy to help.</h2>
            <p>Share a rough idea and we will take it from there.</p>
          </div>
          <Link href="/contact" className={styles.buttonLight}>
            Talk to us
          </Link>
        </div>
      </section>
    </main>
  );
}
