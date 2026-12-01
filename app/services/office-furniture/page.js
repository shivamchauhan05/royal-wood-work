import Image from "next/image";
import Link from "next/link";
import SectionHeading from "@/app/components/SectionHeading";
import styles from "@/app/components/site.module.css";

export const metadata = {
  title: "Office Furniture in Greater Noida, Noida & Ghaziabad",
  description:
    "Looking for custom office furniture in Greater Noida, Noida or Ghaziabad? Get office tables, workstations, reception desks, conference tables and storage furniture.",
};

const officeDesigns = [
  {
    title: "Modern Office Furniture Design",
    text: "Give your workplace a professional look with modern office furniture. We design functional and stylish furniture according to your office layout and interior preferences.",
  },
  {
    title: "Office Table Design",
    text: "Get customized office tables designed according to your working requirements. Choose from executive office tables, manager tables, computer tables, and employee work tables.",
  },
  {
    title: "Office Workstation Design",
    text: "Make your workspace more organized with customized office workstations. We design workstation furniture for individual employees and multiple team members.",
  },
  {
    title: "Executive Office Table Design",
    text: "Create a professional workspace with customized executive office tables. Get practical desk designs with storage drawers, cabinets, and additional workspace.",
  },
  {
    title: "Reception Desk Design",
    text: "Make a great first impression with a modern reception desk. We create customized reception counters according to your office entrance, available space, and brand style.",
  },
  {
    title: "Conference Table Design",
    text: "Create a comfortable meeting space with customized conference tables. We design meeting tables according to your room size and seating requirements.",
  },
  {
    title: "Office Storage Cabinets",
    text: "Keep your office organized with customized storage cabinets, drawers, files cabinets, and shelves for documents and office essentials.",
  },
  {
    title: "Office Meeting Table Design",
    text: "Get functional meeting tables for team discussions, client meetings, and everyday office work. Choose designs according to your office space and requirements.",
  },
  {
    title: "Computer Table Design for Office",
    text: "Create a comfortable working area with customized computer tables. We plan desk space and storage according to your equipment and work requirements.",
  },
  {
    title: "Complete Office Furniture Setup",
    text: "Get a coordinated office furniture setup with office tables, workstations, reception desks, conference tables, storage cabinets, and other customized furniture.",
  },
];

const spaceSavingIdeas = [
  "Compact office tables",
  "Wall-mounted storage cabinets",
  "Multi-purpose office desks",
  "Customized employee workstations",
  "Space-saving reception counters",
  "Office file storage cabinets",
  "Modular office workstation designs",
  "Corner office tables",
];

const workspaces = [
  {
    title: "Corporate Office Furniture",
    text: "Professional office tables, employee workstations, conference tables, and storage cabinets for corporate workplaces.",
  },
  {
    title: "Small Office Furniture",
    text: "Practical and space-saving furniture for small offices and growing businesses.",
  },
  {
    title: "Home Office Furniture",
    text: "Customized computer tables, study desks, office chairs arrangements, and storage units for home workspaces.",
  },
  {
    title: "Reception Area Furniture",
    text: "Modern reception desks and storage furniture to create a professional entrance area.",
  },
  {
    title: "Manager & Executive Office Furniture",
    text: "Customized executive desks, manager tables, storage cabinets, and meeting furniture.",
  },
];

const whyChoose = [
  {
    label: "Customized Furniture",
    text: "Furniture designed according to your office layout and requirements.",
  },
  {
    label: "Office Measurement",
    text: "We visit your workplace to understand the available space and take measurements.",
  },
  {
    label: "Modern Designs",
    text: "Professional furniture designs for different types of offices.",
  },
  {
    label: "Smart Storage Solutions",
    text: "Practical drawers, cabinets, and shelves to keep your workspace organized.",
  },
  {
    label: "Made to Fit",
    text: "Furniture planned according to your available space.",
  },
  {
    label: "Complete Office Solutions",
    text: "From office desks and workstations to reception counters and conference tables.",
  },
];

const processSteps = [
  {
    number: "01",
    title: "Understand Your Requirements",
    text: "We discuss your office furniture needs, preferred designs, workspace layout, and budget.",
  },
  {
    number: "02",
    title: "Office Visit & Measurement",
    text: "Our team visits your office to understand the available space and take measurements.",
  },
  {
    number: "03",
    title: "Design & Planning",
    text: "We plan the furniture layout according to your office size, working requirements, and design preferences.",
  },
  {
    number: "04",
    title: "Furniture Manufacturing",
    text: "After finalizing the design and details, we manufacture your customized office furniture.",
  },
  {
    number: "05",
    title: "Installation",
    text: "The furniture is installed according to the finalized design and measurements.",
  },
];

const faqs = [
  {
    question: "Do you make customized office furniture?",
    answer:
      "Yes, we manufacture customized office furniture according to your workspace size, design preferences, and business requirements.",
  },
  {
    question: "What types of office furniture do you make?",
    answer:
      "We make office tables, workstations, reception desks, conference tables, computer tables, and storage cabinets.",
  },
  {
    question: "Do you provide office measurement services?",
    answer:
      "Yes, we visit your office to understand your requirements and take measurements before planning the furniture.",
  },
  {
    question: "Can you make furniture for small offices?",
    answer:
      "Yes, we design space-saving office furniture to make better use of your available workspace.",
  },
  {
    question: "Do you make reception desks and conference tables?",
    answer:
      "Yes, we manufacture customized reception desks, meeting tables, and conference tables according to your requirements.",
  },
  {
    question:
      "Do you provide office furniture in Greater Noida, Noida, and Ghaziabad?",
    answer:
      "Yes, we provide customized office furniture manufacturing services in Greater Noida, Noida, Ghaziabad, and nearby areas.",
  },
  {
    question: "Can you manufacture complete office furniture?",
    answer:
      "Yes, we can manufacture different types of office furniture, including desks, workstations, storage cabinets, reception counters, and conference tables.",
  },
];

const locationServices = [
  {
    title: "Office Furniture in Greater Noida",
    text: "Looking for customized office furniture in Greater Noida? We design and manufacture office tables, workstations, reception desks, conference tables, and storage cabinets according to your workplace requirements.",
  },
  {
    title: "Office Furniture in Noida",
    text: "Get modern and customized office furniture in Noida. We create professional and practical furniture solutions according to your office space and business needs.",
  },
  {
    title: "Office Furniture in Ghaziabad",
    text: "Planning to upgrade your workplace? Get customized office furniture in Ghaziabad, designed to match your workspace, professional requirements, and storage needs.",
  },
  {
    title: "Custom Office Furniture Manufacturer in Greater Noida",
    text: "Get made-to-order office furniture manufactured according to your office measurements and design preferences.",
  },
  {
    title: "Affordable Office Furniture in Noida",
    text: "Explore customized office furniture solutions in Noida that match your workspace requirements and budget.",
  },
  {
    title: "Office Furniture Maker in Ghaziabad",
    text: "Looking for an office furniture maker in Ghaziabad? Get customized office tables, workstations, reception desks, and storage cabinets made according to your requirements.",
  },
  {
    title: "Modern Office Furniture Design in Greater Noida",
    text: "Give your workplace a professional appearance with modern office furniture designs made according to your available space.",
  },
  {
    title: "Wooden Office Furniture in Noida",
    text: "Get customized wooden office furniture, including office desks, storage cabinets, conference tables, and reception counters.",
  },
  {
    title: "Executive Office Table Design in Ghaziabad",
    text: "Create a professional workspace with customized executive office tables designed according to your working requirements.",
  },
  {
    title: "Office Workstation Design in Greater Noida",
    text: "Make your workplace more organized with customized office workstation designs for individual employees and teams.",
  },
  {
    title: "Reception Desk Design in Noida",
    text: "Create a welcoming office entrance with a customized reception desk designed according to your office interiors.",
  },
  {
    title: "Conference Table Design in Ghaziabad",
    text: "Get customized conference and meeting tables designed according to your meeting room size and seating requirements.",
  },
  {
    title: "Small Office Furniture in Greater Noida",
    text: "Make better use of limited workspace with compact and functional office furniture designs.",
  },
  {
    title: "Complete Office Furniture Setup in Noida",
    text: "Get a complete office furniture setup, including office tables, workstations, reception desks, conference tables, and storage cabinets.",
  },
  {
    title: "Contact Us for Custom Office Furniture",
    text: "Looking for customized office furniture in Greater Noida, Noida, or Ghaziabad? Contact us to discuss your requirements and get furniture made for your workplace.",
  },
];

export default function OfficeFurniturePage() {
  return (
    <main>
      <section className={styles.pageHero}>
        <div className={styles.container}>
          <span className={styles.eyebrow}>Office furniture</span>
          <h1>Office Furniture</h1>
          <p>
            Custom office furniture designed and manufactured according to your
            workspace, business requirements, and design preferences in Greater
            Noida, Noida, and Ghaziabad.
          </p>
        </div>
      </section>

      <section className={styles.section}>
        <div className={styles.container}>
          <div className={styles.detailGrid}>
            <div>
              <SectionHeading
                eyebrow="Professional workspace"
                title="Create a Professional Workspace with Modern & Custom Office Furniture"
                description="A well-designed office creates a comfortable and productive working environment. The right furniture not only improves the appearance of your workplace but also helps you organize your space and work more efficiently."
              />
              <p className={styles.bodyText}>
                At Royal Wood Work, we design and manufacture customized office
                furniture according to your workspace, business requirements,
                and design preferences. Whether you need office tables,
                workstations, reception desks, conference tables, or complete
                office furniture solutions, we create furniture that matches
                your professional needs.
              </p>
              <p className={styles.bodyText}>
                We provide customized office furniture solutions in Greater
                Noida, Noida, and Ghaziabad. Our team visits your office to
                understand your requirements, take measurements, and plan
                furniture according to your available space.
              </p>
            </div>

            <div className={styles.photoSingle}>
              <Image
                src="/images/hero.png"
                alt="Custom office furniture and professional woodwork interior"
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
            eyebrow="Our services"
            title="Custom Office Furniture Design for Every Workspace"
            description="Every office has different furniture and storage requirements. We create customized office furniture for small offices, corporate workplaces, commercial spaces, and home offices."
          />
          <div className={styles.serviceGrid}>
            {officeDesigns.map((design) => (
              <article key={design.title} className={styles.serviceCard}>
                <h3>{design.title}</h3>
                <p>{design.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.section}>
        <div className={styles.container}>
          <SectionHeading
            eyebrow="Small offices"
            title="Space-Saving Office Furniture Ideas for Small Offices"
            description="Have a small office or limited workspace? Smart furniture planning can help you make better use of your available space while keeping your workplace comfortable and organized."
          />
          <p className={styles.bodyText}>
            Our space-saving office furniture options include:
          </p>
          <ul className={styles.pillGrid}>
            {spaceSavingIdeas.map((idea) => (
              <li key={idea} className={styles.pill}>
                {idea}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className={styles.sectionAlt}>
        <div className={styles.container}>
          <SectionHeading
            eyebrow="Workspaces"
            title="Office Furniture for Different Workspaces"
            description="We manufacture customized furniture according to different types of work environments."
          />
          <div className={styles.serviceGrid}>
            {workspaces.map((workspace) => (
              <article key={workspace.title} className={styles.serviceCard}>
                <h3>{workspace.title}</h3>
                <p>{workspace.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.section}>
        <div className={styles.container}>
          <SectionHeading
            eyebrow="Why choose us"
            title="Why Choose Us for Custom Office Furniture?"
            description="Choosing the right furniture maker is important for creating a functional and professional workplace."
          />
          <ul className={styles.pillGrid}>
            {whyChoose.map((item) => (
              <li key={item.label} className={styles.pill}>
                <strong>{item.label}:</strong> {item.text}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className={styles.sectionAlt}>
        <div className={styles.container}>
          <SectionHeading
            eyebrow="How we work"
            title="Our Office Furniture Making Process"
            description="We follow a simple process to manufacture customized office furniture according to your requirements."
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

      <section className={styles.section}>
        <div className={styles.container}>
          <SectionHeading
            eyebrow="Budget friendly"
            title="Affordable Office Furniture Designs for Every Budget"
            description="Looking for professional office furniture within your budget? We create customized furniture according to your workspace, design preferences, and business requirements."
          />
          <p className={styles.bodyText}>
            Whether you need a simple office table, a modern workstation, an
            executive desk, or a complete office furniture setup, we help you
            plan furniture that suits your workplace.
          </p>
        </div>
      </section>

      <section className={styles.sectionAlt}>
        <div className={styles.container}>
          <SectionHeading
            eyebrow="FAQs"
            title="Frequently Asked Questions"
            description="Answers to common questions about custom office furniture."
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
            eyebrow="Ready when you are"
            title="Get Customized Office Furniture for Your Workspace"
            description="Planning to upgrade your office or set up a new workspace? Contact us for customized office furniture designed according to your space, working requirements, and business needs."
          />
          <p className={styles.bodyText}>
            From modern office tables and workstations to reception desks and
            complete office furniture solutions, we help turn your ideas into
            functional furniture for your workplace. Contact us today to discuss
            your office furniture requirements.
          </p>
          <div className={styles.centerAction}>
            <Link href="/contact" className={styles.buttonPrimary}>
              Talk to us about your office
            </Link>
          </div>
        </div>
      </section>

      <section className={styles.sectionAlt}>
        <div className={styles.container}>
          <SectionHeading
            eyebrow="Areas we serve"
            title="Office Furniture Services in Greater Noida, Noida & Ghaziabad"
            description="Custom office furniture design and manufacturing across Greater Noida, Noida, and Ghaziabad."
          />
          <div className={styles.serviceGrid}>
            {locationServices.map((service) => (
              <article key={service.title} className={styles.serviceCard}>
                <h3>{service.title}</h3>
                <p>{service.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.container}>
        <div className={styles.ctaBanner}>
          <div>
            <span className={styles.eyebrow}>
              Contact us for custom office furniture
            </span>
            <h2>Create a professional workspace.</h2>
            <p>
              Looking for customized office furniture in Greater Noida, Noida,
              or Ghaziabad? Contact us to discuss your requirements and get
              furniture made for your workplace.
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
