import Image from "next/image";
import Link from "next/link";
import { contact } from "@/app/data/site";
import EnquiryForm from "../components/EnquiryForm";
import SectionHeading from "../components/SectionHeading";
import styles from "../components/site.module.css";

export const metadata = {
  title: "Contact Us",
  description:
    "Get in touch for customized furniture design and manufacturing in Greater Noida, Noida and Ghaziabad. Call, WhatsApp or send an enquiry to Royal Wood Work.",
};

const furnitureEnquiries = [
  "Custom Furniture Design",
  "Modular Kitchen Design",
  "Wardrobe Design",
  "Bedroom Furniture",
  "Living Room Furniture",
  "Office Furniture",
  "TV Unit Design",
  "Wooden Furniture",
  "Complete Home Furniture Solutions",
];

const locations = [
  {
    title: "Custom Furniture Manufacturer in Greater Noida",
    text: "Contact us for customized furniture manufacturing in Greater Noida. Get modern furniture solutions for bedrooms, kitchens, living rooms, and offices.",
  },
  {
    title: "Custom Furniture Manufacturer in Noida",
    text: "Looking for customized furniture in Noida? Discuss your furniture requirements with us and get furniture planned according to your space.",
  },
  {
    title: "Custom Furniture Manufacturer in Ghaziabad",
    text: "Get customized furniture manufacturing services in Ghaziabad for your home and office requirements.",
  },
];

const faqs = [
  {
    question: "How can I contact you for custom furniture?",
    answer:
      "You can contact us through the phone number, WhatsApp, or enquiry form available on our website.",
  },
  {
    question: "Do you visit homes for furniture measurements?",
    answer:
      "Yes, we visit customers' homes and offices to understand their requirements and take measurements.",
  },
  {
    question: "Which areas do you serve?",
    answer:
      "We provide customized furniture manufacturing services in Greater Noida, Noida, Ghaziabad, and nearby areas.",
  },
  {
    question: "What types of furniture can I enquire about?",
    answer:
      "You can contact us for modular kitchens, wardrobes, beds, TV units, living room furniture, office furniture, and other customized furniture.",
  },
  {
    question: "Can I share my furniture design ideas?",
    answer:
      "Yes, you can share reference images, design ideas, or your requirements with us. We will discuss the possibilities according to your space.",
  },
];

export default function ContactPage() {
  return (
    <main>
      <section className={styles.pageHero}>
        <div className={styles.container}>
          <span className={styles.eyebrow}>Contact us</span>
          <h1>Contact Us</h1>
          <p>
            Get in touch for customized furniture design and manufacturing in
            Greater Noida, Noida, and Ghaziabad. We are here to help you turn
            your furniture ideas into reality.
          </p>
        </div>
      </section>

      <section className={styles.section}>
        <div className={styles.container}>
          <div className={styles.detailGrid}>
            <div>
              <SectionHeading
                eyebrow="Let us help"
                title="Get in Touch for Customized Furniture Design & Manufacturing"
                description="Looking for customized furniture for your home or office? We are here to help you turn your furniture ideas into reality."
              />
              <p className={styles.bodyText}>
                At Royal Wood Work, we design and manufacture customized
                furniture according to your space, requirements, design
                preferences, and budget. Whether you need a modular kitchen,
                wardrobe, bedroom furniture, living room furniture, or office
                furniture, we provide furniture solutions made for your needs.
              </p>
              <p className={styles.bodyText}>
                Our team visits your home or office to understand your
                requirements and take measurements before planning your
                furniture. We provide customized furniture manufacturing
                services in Greater Noida, Noida, Ghaziabad, and nearby areas.
              </p>
            </div>

            <div className={styles.photoSingle}>
              <Image
                src="/images/hero.png"
                alt="Custom furniture and interior woodwork by Royal Wood Work"
                fill
                unoptimized
                sizes="(max-width: 760px) 100vw, 45vw"
              />
            </div>
          </div>
        </div>
      </section>

      <section className={styles.sectionAlt}>
        <div className={`${styles.container} ${styles.contactGrid}`}>
          <div className={styles.formPanel}>
            <SectionHeading
              eyebrow="Send an enquiry"
              title="Tell us about your project"
              description="Fill in a few details and we will take it from there."
            />
            <EnquiryForm />
          </div>

          <div className={styles.contactSide}>
            <div className={styles.contactCard}>
              <span className={styles.contactLabel}>Call or WhatsApp</span>
              <a href={contact.phoneHref} className={styles.contactValue}>
                {contact.phone}
              </a>
            </div>
            <div className={styles.contactCard}>
              <span className={styles.contactLabel}>Email</span>
              <a
                href={`mailto:${contact.email}`}
                className={styles.contactValue}
              >
                {contact.email}
              </a>
            </div>
            <div className={styles.contactCard}>
              <span className={styles.contactLabel}>Visit us</span>
              <p className={styles.contactValue}>{contact.address}</p>
            </div>
            <div className={styles.contactCard}>
              <span className={styles.contactLabel}>Working hours</span>
              <p className={styles.contactValue}>{contact.hours}</p>
            </div>
            <div className={styles.contactHelp}>
              <strong>Prefer to talk it through?</strong>
              <p>
                Give us a call and we will discuss your space, your timeline and
                the finish you have in mind.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className={styles.section}>
        <div className={styles.container}>
          <SectionHeading
            eyebrow="Your requirements"
            title="Tell Us About Your Furniture Requirements"
            description="Have a furniture project in mind? Get in touch with us and share your requirements. Our team will help you understand the next steps for your customized furniture project."
          />
          <p className={styles.bodyText}>You can contact us for:</p>
          <ul className={styles.pillGrid}>
            {furnitureEnquiries.map((item) => (
              <li key={item} className={styles.pill}>
                {item}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className={styles.sectionAlt}>
        <div className={styles.container}>
          <SectionHeading
            eyebrow="Home and office visits"
            title="Request a Home or Office Visit"
            description="Not sure which furniture design will suit your space? No problem!"
          />
          <p className={styles.bodyText}>
            Our team can visit your home or office to understand your
            requirements, check the available space, and take measurements.
            Based on your needs, we can plan customized furniture for your
            property.
          </p>
        </div>
      </section>

      <section className={styles.section}>
        <div className={styles.container}>
          <SectionHeading
            eyebrow="Areas we serve"
            title="Our Service Locations"
            description="We provide customized furniture manufacturing services in Greater Noida, Noida, Ghaziabad, and nearby areas."
          />
          <div className={styles.serviceGrid}>
            {locations.map((location) => (
              <article key={location.title} className={styles.serviceCard}>
                <h3>{location.title}</h3>
                <p>{location.text}</p>
              </article>
            ))}
          </div>
          <p className={`${styles.bodyText} ${styles.bodyTextSpaced}`}>
            We also serve nearby areas, depending on project requirements.
          </p>
        </div>
      </section>

      <section className={styles.sectionAlt}>
        <div className={styles.container}>
          <SectionHeading
            eyebrow="FAQs"
            title="Frequently Asked Questions"
            description="Answers to common questions about contacting us for custom furniture."
          />
          <ul className={styles.faqList}>
            {faqs.map((faq) => (
              <li key={faq.question} className={styles.faqItem}>
                <h3>{faq.question}</h3>
                <p>{faq.answer}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className={styles.section}>
        <div className={styles.container}>
          <SectionHeading
            eyebrow="Let us talk"
            title="Let's Discuss Your Furniture Project"
            description="Ready to get customized furniture made for your home or office?"
          />
          <p className={styles.bodyText}>
            Contact Royal Wood Work today and tell us what you are looking for.
            We will help you plan furniture according to your space, style, and
            requirements.
          </p>
          <div className={styles.centerAction}>
            <a href={contact.phoneHref} className={styles.buttonPrimary}>
              Call or WhatsApp us today
            </a>
          </div>
        </div>
      </section>

      <section className={styles.container}>
        <div className={styles.ctaBanner}>
          <div>
            <span className={styles.eyebrow}>Get started</span>
            <h2>Let us plan your furniture together.</h2>
            <p>
              Share your requirements and we will help you plan customized
              furniture according to your space, style, and budget.
            </p>
          </div>
          <Link href="/services" className={styles.buttonLight}>
            Explore services
          </Link>
        </div>
      </section>
    </main>
  );
}
