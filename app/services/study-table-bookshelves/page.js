import Image from "next/image";
import Link from "next/link";
import SectionHeading from "@/app/components/SectionHeading";
import styles from "@/app/components/site.module.css";

export const metadata = {
  title: "Study Table & Bookshelves in Greater Noida, Noida & Ghaziabad",
  description:
    "Looking for customized study tables and bookshelves in Greater Noida, Noida or Ghaziabad? Get modern study desks, computer tables, kids study tables and custom bookshelves.",
  keywords: [
    "Study Table & Bookshelves",
    "Custom Study Table",
    "Modern Study Table Design",
    "Computer Table Design",
    "Kids Study Table",
    "Wall-Mounted Study Table",
    "Study Table with Storage",
    "Wooden Study Table",
    "Modern Bookshelf Design",
    "Wall-Mounted Bookshelves",
    "Bookshelf with Study Table",
    "Complete Study Room Furniture",
    "Study Table Manufacturer",
    "Bookshelf Manufacturer",
    "Small Room Study Table Design",
    "Study Table in Greater Noida",
    "Study Table Design in Noida",
    "Study Table Manufacturer in Ghaziabad",
  ],
};

const studyServices = [
  {
    title: "Modern Study Table Design",
    text: "Make your study area more functional with a modern study table designed according to your room layout. Choose a suitable size, storage arrangement, and design for your everyday needs.",
  },
  {
    title: "Computer Table Design",
    text: "Get a customized computer table for your desktop, laptop, and other accessories. We plan the table according to your working requirements and available space.",
  },
  {
    title: "Kids' Study Table",
    text: "Create a dedicated learning space for children with a study table designed according to their room size and storage needs.",
  },
  {
    title: "Wall-Mounted Study Table",
    text: "Wall-mounted study tables are useful for small bedrooms and compact homes. They help save floor space while creating a practical study corner.",
  },
  {
    title: "Study Table with Storage",
    text: "Keep books, notebooks, stationery, and other essentials organized with a study table that includes drawers, shelves, or cabinets.",
  },
  {
    title: "Wooden Study Table",
    text: "Choose a customized wooden study table that complements your room interiors and provides a comfortable space for studying or working.",
  },
  {
    title: "Modern Bookshelf Design",
    text: "Organize your books and display items with bookshelves designed according to your available wall and floor space.",
  },
  {
    title: "Wall-Mounted Bookshelves",
    text: "Wall-mounted bookshelves are a practical option for rooms where floor space is limited. They can be planned in different sizes and arrangements.",
  },
  {
    title: "Bookshelf with Study Table",
    text: "Combine a study desk and bookshelf in one furniture unit. This arrangement helps keep books and study materials within easy reach.",
  },
  {
    title: "Complete Study Room Furniture",
    text: "Plan a complete study area with a customized desk, bookshelves, drawers, cabinets, and additional storage according to your requirements.",
  },
];

const studyRooms = [
  {
    title: "Bedroom Study Table",
    text: "Make a comfortable study or work corner in your bedroom with a customized table that fits your available space.",
  },
  {
    title: "Kids' Room Study Furniture",
    text: "Create an organized learning area with a study table, bookshelf, and storage space for books and stationery.",
  },
  {
    title: "Home Office Computer Table",
    text: "Set up a practical work-from-home space with a customized computer desk and suitable storage.",
  },
  {
    title: "Study Room Bookshelves",
    text: "Make your study room more organized with bookshelves and storage units designed according to your book collection and room layout.",
  },
];

const smallSpaceOptions = [
  "Compact study tables for small rooms",
  "Wall-mounted study desks",
  "Study tables with drawers and shelves",
  "Corner study table designs",
  "Vertical bookshelves",
  "Wall-mounted book racks",
  "Study tables with overhead storage",
  "Combined study table and bookshelf units",
];

const whyChoose = [
  {
    label: "Customized Furniture",
    text: "We plan study tables and bookshelves according to your preferred design, room size, and storage requirements.",
  },
  {
    label: "Home & Office Visits",
    text: "We visit your location to understand the available space and take measurements before planning your furniture.",
  },
  {
    label: "Practical Storage Solutions",
    text: "We consider your books, computer equipment, stationery, and other essentials while planning the furniture.",
  },
  {
    label: "Designs for Small & Large Spaces",
    text: "Whether you have a compact study corner or a separate study room, we plan furniture according to the available space.",
  },
  {
    label: "Budget-Based Planning",
    text: "We discuss your requirements and budget to plan a suitable furniture solution.",
  },
  {
    label: "Direct Furniture Manufacturing",
    text: "We manufacture furniture according to your requirements rather than offering only ready-made study tables and bookshelves.",
  },
];

const processSteps = [
  {
    number: "01",
    title: "Understand Your Requirements",
    text: "We discuss how you plan to use the study table, what storage you need, and which design you prefer.",
  },
  {
    number: "02",
    title: "Home or Office Visit",
    text: "We visit your location to understand the room layout and take the required measurements.",
  },
  {
    number: "03",
    title: "Design & Planning",
    text: "We plan the study table, computer desk, bookshelf, and storage arrangement according to your requirements.",
  },
  {
    number: "04",
    title: "Furniture Manufacturing",
    text: "Once the requirements are finalized, we manufacture your customized study furniture.",
  },
  {
    number: "05",
    title: "Installation",
    text: "After manufacturing, we coordinate the installation of your furniture at your location.",
  },
];

const faqs = [
  {
    question: "Do you manufacture customized study tables?",
    answer:
      "Yes, we manufacture study tables according to your preferred design, room measurements, storage needs, and budget.",
  },
  {
    question: "Can you make a computer table according to my room size?",
    answer:
      "Yes, we can plan a customized computer table according to your available space and computer setup.",
  },
  {
    question: "Do you make study tables for kids?",
    answer:
      "Yes, we manufacture customized study tables for children's rooms according to the available space and storage requirements.",
  },
  {
    question: "Can I get a bookshelf with a study table?",
    answer:
      "Yes, we can plan a combined study table and bookshelf unit to keep your books and study materials organized.",
  },
  {
    question: "Do you make study tables for small rooms?",
    answer:
      "Yes, we can plan compact, corner, and wall-mounted study tables for smaller rooms.",
  },
  {
    question: "Do you provide home visits for measurements?",
    answer:
      "Yes, we visit homes and offices to understand your requirements and take measurements before planning customized furniture.",
  },
  {
    question: "Which areas do you serve?",
    answer:
      "We provide customized study table and bookshelf services in Greater Noida, Noida, Ghaziabad, and nearby areas.",
  },
];

const locationServices = [
  {
    title: "Study Table in Greater Noida",
    text: "Get a customized study table in Greater Noida, designed according to your room size, storage needs, and preferred style.",
  },
  {
    title: "Study Table Design in Noida",
    text: "Explore modern study table designs in Noida for students, professionals, and home offices, planned around your available space.",
  },
  {
    title: "Study Table Manufacturer in Ghaziabad",
    text: "Looking for a study table manufacturer in Ghaziabad? We design and manufacture study tables according to your measurements and requirements.",
  },
  {
    title: "Custom Study Table Manufacturer in Greater Noida",
    text: "Get made-to-order study tables in Greater Noida, built according to your room layout, storage needs, and design preferences.",
  },
  {
    title: "Affordable Study Table Design in Noida",
    text: "Get affordable study table designs in Noida planned according to your space, requirements, and budget.",
  },
  {
    title: "Study Table Maker in Ghaziabad",
    text: "Searching for a study table maker in Ghaziabad? Get customized study desks and computer tables made according to your needs.",
  },
  {
    title: "Modern Study Table Design in Greater Noida",
    text: "Give your study area a clean and modern look with contemporary study table designs in Greater Noida.",
  },
  {
    title: "Wooden Study Table in Noida",
    text: "Choose a customized wooden study table in Noida that complements your room interiors and offers a comfortable workspace.",
  },
  {
    title: "Computer Table Design in Ghaziabad",
    text: "Set up a practical work area with a customized computer table in Ghaziabad, planned around your equipment and available space.",
  },
  {
    title: "Kids' Study Table in Greater Noida",
    text: "Create a dedicated learning corner for children with a customized kids' study table in Greater Noida.",
  },
  {
    title: "Study Table with Storage in Noida",
    text: "Keep books and stationery organized with a customized study table with drawers and shelves in Noida.",
  },
  {
    title: "Wall-Mounted Study Table in Ghaziabad",
    text: "Save floor space with a wall-mounted study table in Ghaziabad, ideal for small bedrooms and compact homes.",
  },
  {
    title: "Bookshelf Design in Greater Noida",
    text: "Organize your books with customized bookshelf designs in Greater Noida, planned according to your wall and floor space.",
  },
  {
    title: "Bookshelf Manufacturer in Noida",
    text: "We manufacture customized bookshelves in Noida according to your book collection, storage needs, and room layout.",
  },
  {
    title: "Wooden Bookshelf Design in Ghaziabad",
    text: "Add warmth and storage to your study or living room with a customized wooden bookshelf in Ghaziabad.",
  },
  {
    title: "Wall-Mounted Bookshelf in Greater Noida",
    text: "Make the most of limited floor space with wall-mounted bookshelves in Greater Noida, designed for your wall measurements.",
  },
  {
    title: "Study Table with Bookshelf in Noida",
    text: "Combine your desk and storage in one unit with a customized study table with bookshelf in Noida.",
  },
  {
    title: "Custom Bookshelf Manufacturer in Ghaziabad",
    text: "Get a custom bookshelf in Ghaziabad designed and manufactured according to your space, style, and storage requirements.",
  },
  {
    title: "Small Room Study Table Design in Greater Noida",
    text: "Make better use of limited space with compact and corner study table designs in Greater Noida.",
  },
  {
    title: "Complete Study Room Furniture in Noida",
    text: "Set up a complete study room in Noida with a customized desk, bookshelves, drawers, and storage units.",
  },
  {
    title: "Contact Us for Custom Study Tables & Bookshelves",
    text: "Looking for customized study tables and bookshelves in Greater Noida, Noida, or Ghaziabad? Contact us to discuss your requirements and get furniture made for your space.",
  },
];

export default function StudyTableBookshelvesPage() {
  return (
    <main>
      <section className={styles.pageHero}>
        <div className={styles.container}>
          <span className={styles.eyebrow}>Study table &amp; bookshelves</span>
          <h1>Study Table &amp; Bookshelves</h1>
          <p>
            Customized study tables, computer desks and bookshelves designed for
            a comfortable, organized study space in your home or office.
          </p>
        </div>
      </section>

      <section className={styles.section}>
        <div className={styles.container}>
          <div className={styles.detailGrid}>
            <div>
              <SectionHeading
                eyebrow="Made for your space"
                title="Custom Study Tables & Bookshelves Designed for Your Space"
                description="Create a comfortable and organized study space with customized study tables, computer tables, and bookshelves designed according to your room size, working needs, and personal preferences."
              />
              <p className={styles.bodyText}>
                At Royal Wood Work, we manufacture custom study tables and
                bookshelves for homes, students, and professionals. Whether you
                need a simple study desk for your bedroom, a computer table for
                your home office, or a complete study unit with storage, we plan
                the furniture according to your requirements.
              </p>
              <p className={styles.bodyText}>
                We visit your home or office to understand your needs and take
                measurements before planning your furniture. Our aim is to make
                your study area practical, comfortable, and well-organized. We
                provide customized study table and bookshelf solutions in
                Greater Noida, Noida, Ghaziabad, and nearby areas.
              </p>
            </div>

            <div className={styles.photoSingle}>
              <Image
                src="/images/hero.png"
                alt="Customized study table and bookshelf for a home study room"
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
            title="Our Study Table & Bookshelf Services"
            description="Study desks, computer tables, and bookshelves designed to fit your room and how you work."
          />
          <div className={styles.serviceGrid}>
            {studyServices.map((service) => (
              <article key={service.title} className={styles.serviceCard}>
                <h3>{service.title}</h3>
                <p>{service.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.section}>
        <div className={styles.container}>
          <SectionHeading
            eyebrow="For every room"
            title="Study Furniture for Every Room"
            description="Practical study furniture planned around the space and purpose of each room."
          />
          <div className={styles.serviceGrid}>
            {studyRooms.map((room) => (
              <article key={room.title} className={styles.serviceCard}>
                <h3>{room.title}</h3>
                <p>{room.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.sectionAlt}>
        <div className={styles.container}>
          <SectionHeading
            eyebrow="Small spaces"
            title="Space-Saving Study Tables & Bookshelves"
            description="If you have a small bedroom or limited study space, customized furniture can help you use every available corner effectively. Each furniture unit can be planned according to your room measurements and daily requirements."
          />
          <p className={styles.bodyText}>
            We can plan different space-saving options, such as:
          </p>
          <ul className={styles.pillGrid}>
            {smallSpaceOptions.map((item) => (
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
            eyebrow="Why choose us"
            title="Why Choose Us for Study Tables & Bookshelves?"
            description="We focus on furniture that fits your space, your work, and your budget."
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
            title="Our Study Furniture Manufacturing Process"
            description="Five simple steps from your first idea to the final installation."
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
            eyebrow="Every budget"
            title="Affordable Study Table & Bookshelf Designs"
            description="A functional study area can be created even in a limited space and budget. The right furniture design can help you organize your books, computer, and study materials without overcrowding the room."
          />
          <p className={styles.bodyText}>
            Whether you need a simple study desk, a computer table with drawers,
            a wall-mounted bookshelf, or a complete study unit, we can discuss
            suitable options according to your requirements and budget.
          </p>
        </div>
      </section>

      <section className={styles.sectionAlt}>
        <div className={styles.container}>
          <SectionHeading
            eyebrow="FAQs"
            title="Frequently Asked Questions About Study Furniture"
            description="Answers to the questions we hear most often about customized study tables and bookshelves."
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
            title="Get Customized Study Tables & Bookshelves for Your Home"
            description="Looking for a study table or bookshelf that fits your room perfectly? Contact Royal Wood Work to discuss your furniture requirements."
          />
          <p className={styles.bodyText}>
            From compact study desks and computer tables to modern bookshelves
            and complete study room furniture, we plan and manufacture furniture
            according to your space, needs, and budget.
          </p>
          <div className={styles.centerAction}>
            <Link href="/contact" className={styles.buttonPrimary}>
              Discuss your study furniture requirements
            </Link>
          </div>
        </div>
      </section>

      <section className={styles.sectionAlt}>
        <div className={styles.container}>
          <SectionHeading
            eyebrow="Areas we serve"
            title="Study Table & Bookshelf Services in Greater Noida, Noida & Ghaziabad"
            description="Customized study tables and bookshelves across Greater Noida, Noida, and Ghaziabad."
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
              Contact us for study tables & bookshelves
            </span>
            <h2>Let us build your study space.</h2>
            <p>
              Share your requirements and we will plan customized study tables
              and bookshelves for your home or office.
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
