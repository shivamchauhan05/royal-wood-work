import Image from "next/image";
import Link from "next/link";
import SectionHeading from "@/app/components/SectionHeading";
import styles from "@/app/components/site.module.css";

export const metadata = {
  title: "Why Choose Us",
  description:
    "Looking for a reliable custom furniture manufacturer in Greater Noida, Noida or Ghaziabad? Get customized home and office furniture made according to your space and requirements.",
};

const differentiators = [
  {
    title: "Customized Furniture Made for Your Space",
    text: "Every home and office has different requirements. We manufacture furniture according to your available space, preferred design, and daily needs. Whether you need a custom wardrobe, modular kitchen, TV unit, or office workstation, we plan it according to your requirements.",
  },
  {
    title: "Home & Office Measurement Service",
    text: "Getting the right measurements is important for well-fitted furniture. Our team visits your home or office to understand the space, discuss your requirements, and take measurements before manufacturing.",
  },
  {
    title: "Direct Furniture Manufacturing",
    text: "We focus on manufacturing furniture according to your needs rather than simply selling ready-made products. This allows us to plan designs around your space and preferences.",
  },
  {
    title: "Modern & Practical Designs",
    text: "We create furniture that looks attractive and is useful in everyday life. Our designs focus on appearance, functionality, storage, and better space utilization.",
  },
  {
    title: "Furniture According to Your Budget",
    text: "Every customer has a different budget. We discuss your requirements and help plan furniture solutions that suit your preferences and budget.",
  },
  {
    title: "Complete Home Furniture Solutions",
    text: "From a single furniture item to multiple rooms, we provide customized furniture manufacturing solutions for different areas of your home.",
  },
  {
    title: "Furniture for Homes & Offices",
    text: "Whether you are designing a new home, renovating an existing space, or setting up an office, we manufacture furniture according to your requirements.",
  },
  {
    title: "Focus on Quality & Finishing",
    text: "We pay attention to furniture design, material selection, measurements, and finishing to create furniture that looks good and fits your space.",
  },
];

const furnitureServiceList = [
  "Modular Kitchen Design",
  "Bedroom Furniture",
  "Wardrobe Design",
  "Living Room Furniture",
  "TV Unit Design",
  "Wooden Furniture",
  "Office Furniture",
  "Customized Storage Units",
];

const processSteps = [
  {
    number: "01",
    title: "Discuss Your Requirements",
    text: "Tell us what type of furniture you need, your preferred design, and your budget.",
  },
  {
    number: "02",
    title: "Visit & Measurement",
    text: "Our team visits your home or office to understand the available space and take measurements.",
  },
  {
    number: "03",
    title: "Design & Planning",
    text: "We plan the furniture according to your measurements, requirements, and preferred style.",
  },
  {
    number: "04",
    title: "Manufacturing",
    text: "Once the design and details are finalized, we manufacture your customized furniture.",
  },
  {
    number: "05",
    title: "Installation",
    text: "The furniture is installed according to the finalized plan and measurements.",
  },
];

const locations = [
  {
    title: "Greater Noida",
    text: "Looking for a custom furniture manufacturer in Greater Noida? Get customized modular kitchens, wardrobes, bedroom furniture, living room furniture, and office furniture made according to your space.",
  },
  {
    title: "Noida",
    text: "Need modern furniture for your home or office in Noida? We manufacture customized furniture according to your design preferences, measurements, and requirements.",
  },
  {
    title: "Ghaziabad",
    text: "Planning to upgrade your home interiors or office? Get customized furniture manufacturing solutions in Ghaziabad for different spaces and requirements.",
  },
];

const faqs = [
  {
    question: "Why should I choose you for custom furniture?",
    answer:
      "We manufacture furniture according to your space, measurements, design preferences, and requirements instead of limiting you to ready-made designs.",
  },
  {
    question: "Do you have a furniture showroom or shop?",
    answer:
      "Our focus is on customized furniture manufacturing. We visit customers' homes and offices to understand their requirements and take measurements.",
  },
  {
    question: "Do you visit homes for furniture measurements?",
    answer:
      "Yes, our team visits your home to understand the available space and take measurements before planning the furniture.",
  },
  {
    question: "Can I choose my own furniture design?",
    answer:
      "Yes, you can share your preferred designs and ideas. We discuss your requirements and plan customized furniture accordingly.",
  },
  {
    question: "What types of furniture do you manufacture?",
    answer:
      "We manufacture modular kitchens, wardrobes, beds, TV units, living room furniture, office furniture, storage cabinets, and other customized furniture.",
  },
  {
    question:
      "Do you provide furniture manufacturing services in Noida, Greater Noida, and Ghaziabad?",
    answer:
      "Yes, we provide customized furniture manufacturing services in Greater Noida, Noida, Ghaziabad, and nearby areas.",
  },
  {
    question: "Can you manufacture furniture according to my budget?",
    answer:
      "Yes, we discuss your requirements and budget before planning the furniture design and manufacturing details.",
  },
];

export default function WhyUsPage() {
  return (
    <main>
      <section className={styles.pageHero}>
        <div className={styles.container}>
          <span className={styles.eyebrow}>Why choose us</span>
          <h1>Why Choose Us</h1>
          <p>
            Custom furniture design and manufacturing built around your space,
            style, and requirements in Greater Noida, Noida, and Ghaziabad.
          </p>
        </div>
      </section>

      <section className={styles.section}>
        <div className={styles.container}>
          <div className={styles.detailGrid}>
            <div>
              <SectionHeading
                eyebrow="Made for your space"
                title="Why Choose Us for Custom Furniture Design & Manufacturing?"
                description="Choosing the right furniture manufacturer is important when you want furniture that perfectly matches your space, style, and requirements. At Royal Wood Work, we believe that every home and workplace deserves furniture designed around its needs."
              />
              <p className={styles.bodyText}>
                We specialize in customized furniture manufacturing for homes
                and offices. Instead of offering only ready-made furniture, we
                focus on creating furniture according to your space,
                measurements, design preferences, and budget.
              </p>
              <p className={styles.bodyText}>
                From modern modular kitchens and bedroom furniture to living room
                interiors and office furniture, we help turn your ideas into
                practical and beautiful furniture. We serve customers in Greater
                Noida, Noida, Ghaziabad, and nearby areas.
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
        <div className={styles.container}>
          <SectionHeading
            eyebrow="What makes us different"
            title="What Makes Us Different?"
            description="Eight reasons families and businesses choose Royal Wood Work for customized furniture."
          />
          <div className={styles.serviceGrid}>
            {differentiators.map((item) => (
              <article key={item.title} className={styles.serviceCard}>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
          <div className={styles.centerAction}>
            <span className={styles.eyebrow}>Our furniture services include</span>
          </div>
          <ul className={styles.pillGrid}>
            {furnitureServiceList.map((service) => (
              <li key={service} className={styles.pill}>
                {service}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className={styles.section}>
        <div className={styles.container}>
          <SectionHeading
            eyebrow="How we work"
            title="Our Working Process"
            description="We keep the furniture manufacturing process simple and organized so you know how your furniture is planned."
          />
          <div className={styles.reasonGrid}>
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

      <section className={styles.sectionAlt}>
        <div className={styles.container}>
          <SectionHeading
            eyebrow="Areas we serve"
            title="Furniture Manufacturing Services in Greater Noida, Noida & Ghaziabad"
            description="We provide customized furniture manufacturing services in and around these locations."
          />
          <div className={styles.serviceGrid}>
            {locations.map((location) => (
              <article key={location.title} className={styles.serviceCard}>
                <h3>{location.title}</h3>
                <p>{location.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.section}>
        <div className={styles.container}>
          <SectionHeading
            eyebrow="FAQs"
            title="Frequently Asked Questions"
            description="Answers to common questions about choosing us for custom furniture."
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

      <section className={styles.sectionAlt}>
        <div className={styles.container}>
          <SectionHeading
            eyebrow="Let us build it"
            title="Let's Create Furniture That Fits Your Space"
            description="Your home and office deserve furniture that matches your style, comfort, and everyday needs."
          />
          <p className={styles.bodyText}>
            At Royal Wood Work, we are committed to creating customized
            furniture solutions according to your space and requirements.
            Whether you need a modern modular kitchen, a customized wardrobe,
            beautiful living room furniture, or professional office furniture,
            we are here to help.
          </p>
          <p className={styles.bodyText}>
            Contact us today to discuss your furniture requirements and get
            started with your customized furniture project.
          </p>
          <div className={styles.centerAction}>
            <Link href="/contact" className={styles.buttonPrimary}>
              Start your project
            </Link>
          </div>
        </div>
      </section>

      <section className={styles.container}>
        <div className={styles.ctaBanner}>
          <div>
            <span className={styles.eyebrow}>Furniture that fits your space</span>
            <h2>Let us build something for you.</h2>
            <p>
              Contact us today to discuss your furniture requirements and get
              started with your customized furniture project in Greater Noida,
              Noida, and Ghaziabad.
            </p>
          </div>
          <Link href="/contact" className={styles.buttonLight}>
            Get in touch
          </Link>
        </div>
      </section>
    </main>
  );
}
