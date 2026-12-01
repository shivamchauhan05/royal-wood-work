import Image from "next/image";
import Link from "next/link";
import SectionHeading from "@/app/components/SectionHeading";
import styles from "@/app/components/site.module.css";

export const metadata = {
  title: "Furniture Repair & Renovation in Greater Noida, Noida & Ghaziabad",
  description:
    "Looking for furniture repair and renovation in Greater Noida, Noida or Ghaziabad? Get wooden furniture repair, wardrobe, bed, sofa, cabinet and TV unit renovation.",
  keywords: [
    "Furniture Repair & Renovation",
    "Furniture Repair",
    "Furniture Renovation",
    "Wooden Furniture Repair",
    "Old Furniture Renovation",
    "Wardrobe Repair",
    "Bed Repair",
    "Sofa Repair",
    "TV Unit Renovation",
    "Kitchen Cabinet Repair",
    "Wooden Cabinet Repair",
    "Furniture Modification",
    "Furniture Repair Service",
    "Furniture Repair in Greater Noida",
    "Furniture Repair in Noida",
    "Furniture Repair in Ghaziabad",
  ],
};

const repairServices = [
  {
    title: "Wooden Furniture Repair",
    text: "Damaged or worn-out wooden furniture can affect the appearance and usability of your space. We assess the furniture and plan suitable repair work according to its condition.",
  },
  {
    title: "Wardrobe Repair & Renovation",
    text: "Improve the functionality and appearance of your old wardrobe. We can assess issues with doors, hinges, drawers, shelves, and storage arrangements.",
  },
  {
    title: "Bed Repair & Renovation",
    text: "Give your existing bed a fresh look with suitable repair and renovation work. We assess its structure and identify the work required.",
  },
  {
    title: "Sofa Repair & Renovation",
    text: "Improve the appearance and usability of your existing sofa with suitable repair and renovation options based on its condition.",
  },
  {
    title: "TV Unit Repair & Renovation",
    text: "Upgrade your old TV unit by addressing damaged sections, storage issues, and design-related requirements.",
  },
  {
    title: "Kitchen Cabinet Repair",
    text: "Improve the functionality of existing kitchen cabinets by assessing doors, hinges, drawers, and storage sections.",
  },
  {
    title: "Drawer & Cabinet Repair",
    text: "Repair or improve furniture drawers, cabinet doors, shelves, and other storage components according to their condition.",
  },
  {
    title: "Furniture Modification & Upgrading",
    text: "If your existing furniture no longer suits your requirements, we can discuss suitable modifications and renovation options.",
  },
];

const renovationRooms = [
  {
    title: "Bedroom Furniture Renovation",
    text: "Improve the appearance and usability of your bedroom furniture, including beds, wardrobes, dressing tables, and bedside units.",
  },
  {
    title: "Living Room Furniture Renovation",
    text: "Refresh your living room by renovating existing TV units, cabinets, display units, and other furniture.",
  },
  {
    title: "Kitchen Furniture Renovation",
    text: "Improve your kitchen storage by addressing issues with existing cabinets, drawers, and other furniture components.",
  },
  {
    title: "Office Furniture Repair",
    text: "Maintain the usability of office furniture by assessing damaged tables, cabinets, storage units, and other furniture.",
  },
];

const upgradeOptions = [
  "Repairing damaged furniture sections",
  "Improving wardrobe doors and storage",
  "Modifying existing cabinets",
  "Renovating old beds and TV units",
  "Improving drawer and shelf arrangements",
  "Updating the furniture's overall appearance",
  "Making existing furniture more practical",
  "Modifying furniture according to available space",
];

const whyChoose = [
  {
    label: "Customized Repair Solutions",
    text: "We understand the condition of your furniture and plan suitable repair or renovation work according to your requirements.",
  },
  {
    label: "Home & Office Visits",
    text: "We visit your location to inspect the furniture and understand the work needed.",
  },
  {
    label: "Practical Furniture Improvements",
    text: "Our focus is on improving the usability, appearance, and functionality of existing furniture.",
  },
  {
    label: "Repair or Renovation Options",
    text: "Depending on the furniture's condition, we help you understand whether repair, modification, or renovation may be suitable.",
  },
  {
    label: "Budget-Based Planning",
    text: "We discuss the required work and your budget before proceeding with the renovation.",
  },
  {
    label: "Experience Across Different Furniture Types",
    text: "We work with different types of home and office furniture, including beds, wardrobes, sofas, cabinets, TV units, and tables.",
  },
];

const processSteps = [
  {
    number: "01",
    title: "Understand Your Requirements",
    text: "We discuss the furniture problem, the changes you want, and your expectations.",
  },
  {
    number: "02",
    title: "Home or Office Visit",
    text: "We visit your location to inspect the existing furniture and understand its condition.",
  },
  {
    number: "03",
    title: "Repair & Renovation Planning",
    text: "We identify the required work and discuss suitable repair, modification, or renovation options.",
  },
  {
    number: "04",
    title: "Repair & Renovation Work",
    text: "After finalizing the requirements, we carry out the agreed furniture repair or renovation work.",
  },
  {
    number: "05",
    title: "Final Inspection",
    text: "We review the completed work to check whether the agreed requirements have been addressed.",
  },
];

const faqs = [
  {
    question: "Do you provide furniture repair services?",
    answer:
      "Yes, we provide furniture repair and renovation solutions for different types of home and office furniture, depending on the required work.",
  },
  {
    question: "Do you repair old wooden furniture?",
    answer:
      "We assess old wooden furniture and discuss suitable repair or renovation options according to its condition.",
  },
  {
    question: "Can you renovate an old wardrobe?",
    answer:
      "Yes, we can assess your existing wardrobe and discuss options for improving its doors, drawers, shelves, storage, and overall appearance.",
  },
  {
    question: "Do you provide bed and sofa repair?",
    answer:
      "We can assess existing beds and sofas and discuss suitable repair or renovation work according to their condition.",
  },
  {
    question: "Can you modify my existing furniture?",
    answer:
      "Yes, we can discuss possible modifications to make your existing furniture more suitable for your space and requirements.",
  },
  {
    question: "Do you visit homes for furniture inspection?",
    answer:
      "Yes, we visit homes and offices to inspect furniture and understand the repair or renovation requirements.",
  },
  {
    question: "Is furniture renovation cheaper than buying new furniture?",
    answer:
      "It depends on the furniture's condition and the amount of work required. In some cases, renovation can be a more economical option than replacement.",
  },
  {
    question: "Which areas do you serve?",
    answer:
      "We provide furniture repair and renovation services in Greater Noida, Noida, Ghaziabad, and nearby areas.",
  },
];

const locationServices = [
  {
    title: "Furniture Repair in Greater Noida",
    text: "Get furniture repair in Greater Noida for damaged beds, wardrobes, cabinets, and other wooden furniture, assessed and repaired according to condition.",
  },
  {
    title: "Furniture Repair in Noida",
    text: "We provide furniture repair services in Noida for homes and offices, based on the type of damage and the work required.",
  },
  {
    title: "Furniture Repair in Ghaziabad",
    text: "Looking for furniture repair in Ghaziabad? We inspect your existing furniture and discuss suitable repair options.",
  },
  {
    title: "Furniture Renovation in Greater Noida",
    text: "Give your old furniture a fresh look with furniture renovation in Greater Noida, planned according to its condition and your requirements.",
  },
  {
    title: "Furniture Renovation in Noida",
    text: "We offer furniture renovation in Noida to improve the appearance and usability of existing home and office furniture.",
  },
  {
    title: "Furniture Renovation in Ghaziabad",
    text: "Refresh outdated furniture with renovation services in Ghaziabad, discussed and planned according to your needs.",
  },
  {
    title: "Wooden Furniture Repair in Greater Noida",
    text: "Get wooden furniture repair in Greater Noida for worn or damaged pieces, with work planned according to their condition.",
  },
  {
    title: "Old Furniture Renovation in Noida",
    text: "Renovate old furniture in Noida and make it more practical and attractive, based on an assessment of its current condition.",
  },
  {
    title: "Furniture Repair Service in Ghaziabad",
    text: "Our furniture repair service in Ghaziabad covers beds, wardrobes, sofas, cabinets, TV units, and other furniture.",
  },
  {
    title: "Wardrobe Repair in Greater Noida",
    text: "Fix wardrobe doors, hinges, drawers, and storage issues with wardrobe repair in Greater Noida.",
  },
  {
    title: "Bed Repair in Noida",
    text: "Improve the structure and usability of your existing bed with bed repair in Noida, planned according to its condition.",
  },
  {
    title: "Sofa Repair in Ghaziabad",
    text: "Improve the appearance and usability of your existing sofa with sofa repair in Ghaziabad.",
  },
  {
    title: "TV Unit Renovation in Greater Noida",
    text: "Upgrade an old TV unit with renovation in Greater Noida, addressing damaged sections, storage, and design needs.",
  },
  {
    title: "Kitchen Cabinet Repair in Noida",
    text: "Improve existing kitchen cabinets in Noida by repairing doors, hinges, drawers, and storage sections.",
  },
  {
    title: "Wooden Cabinet Repair in Ghaziabad",
    text: "Get wooden cabinet repair in Ghaziabad for damaged storage units, planned according to their condition.",
  },
  {
    title: "Furniture Modification in Greater Noida",
    text: "Modify existing furniture in Greater Noida to better suit your space, requirements, and everyday use.",
  },
  {
    title: "Home Furniture Renovation in Noida",
    text: "We provide home furniture renovation in Noida for bedrooms, living rooms, kitchens, and other spaces.",
  },
  {
    title: "Office Furniture Repair in Ghaziabad",
    text: "Maintain the usability of office furniture in Ghaziabad with repair work for tables, cabinets, and storage units.",
  },
  {
    title: "Affordable Furniture Renovation in Greater Noida",
    text: "Get affordable furniture renovation in Greater Noida, planned according to the condition of your furniture and your budget.",
  },
  {
    title: "Custom Furniture Repair & Renovation in Noida",
    text: "We provide customized furniture repair and renovation in Noida, tailored to the furniture's condition and your requirements.",
  },
  {
    title: "Contact Us for Furniture Repair & Renovation",
    text: "Looking for furniture repair and renovation in Greater Noida, Noida, or Ghaziabad? Contact us to discuss your requirements and explore suitable options.",
  },
];

export default function FurnitureRepairRenovationPage() {
  return (
    <main>
      <section className={styles.pageHero}>
        <div className={styles.container}>
          <span className={styles.eyebrow}>Repair &amp; renovation</span>
          <h1>Furniture Repair &amp; Renovation</h1>
          <p>
            Repair, renovate or modify existing furniture to make it more
            useful, attractive, and suited to your current needs.
          </p>
        </div>
      </section>

      <section className={styles.section}>
        <div className={styles.container}>
          <div className={styles.detailGrid}>
            <div>
              <SectionHeading
                eyebrow="Made useful again"
                title="Give Your Old Furniture a Fresh Look with Repair & Renovation"
                description="Old or damaged furniture does not always need to be replaced. With the right repair and renovation work, existing furniture can become more useful, attractive, and suitable for your current needs."
              />
              <p className={styles.bodyText}>
                At Royal Wood Work, we provide customized furniture repair and
                renovation solutions for homes and offices. Whether you want to
                repair a damaged wardrobe, renovate an old bed, upgrade a TV
                unit, or improve the appearance of existing furniture, we
                understand your requirements and plan the work accordingly.
              </p>
              <p className={styles.bodyText}>
                We visit your home or office to inspect the furniture, understand
                the required work, and take necessary measurements. Our aim is to
                help you improve your existing furniture according to its
                condition, your preferences, and your budget. We provide
                furniture repair and renovation services in Greater Noida,
                Noida, Ghaziabad, and nearby areas.
              </p>
            </div>

            <div className={styles.photoSingle}>
              <Image
                src="/images/almirha.jpeg"
                alt="Furniture repair and renovation of a customized wooden almirah"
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
            title="Our Furniture Repair & Renovation Services"
            description="Repair, renovation, and modification for different types of home and office furniture."
          />
          <div className={styles.serviceGrid}>
            {repairServices.map((service) => (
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
            title="Furniture Renovation for Every Room"
            description="Practical repair and renovation for furniture across your home and office."
          />
          <div className={styles.serviceGrid}>
            {renovationRooms.map((room) => (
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
            eyebrow="Old furniture"
            title="Old Furniture Renovation & Upgrading"
            description="If your existing furniture looks outdated or does not match your current interiors, renovation may be a practical option. Every renovation requirement is different, so we first assess the furniture and then discuss suitable options."
          />
          <p className={styles.bodyText}>
            Depending on the condition of your furniture, we can discuss options
            such as:
          </p>
          <ul className={styles.pillGrid}>
            {upgradeOptions.map((item) => (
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
            title="Why Choose Us for Furniture Repair & Renovation?"
            description="We focus on improving what you already have, according to its condition and your budget."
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
            title="Our Furniture Repair & Renovation Process"
            description="Five simple steps from inspection to the final check."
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
            title="Affordable Furniture Repair & Renovation"
            description="Replacing old furniture can sometimes be more expensive than improving what you already have. Depending on its condition, repairing or renovating existing furniture may be a practical and budget-friendly option."
          />
          <p className={styles.bodyText}>
            Whether you need a wardrobe repair, bed renovation, cabinet
            modification, or a complete furniture upgrade, we discuss suitable
            options according to your requirements and budget.
          </p>
        </div>
      </section>

      <section className={styles.sectionAlt}>
        <div className={styles.container}>
          <SectionHeading
            eyebrow="FAQs"
            title="Frequently Asked Questions About Furniture Repair"
            description="Answers to the questions we hear most often about furniture repair and renovation."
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
            title="Contact Us for Furniture Repair & Renovation"
            description="Looking to repair, renovate, or upgrade your existing furniture? Contact Royal Wood Work to discuss your requirements."
          />
          <p className={styles.bodyText}>
            From wardrobe and bed repair to cabinet renovation and furniture
            modification, we help you explore suitable options for improving your
            existing furniture. We visit your home or office, inspect the
            furniture, and plan the required work according to its condition and
            your budget.
          </p>
          <div className={styles.centerAction}>
            <Link href="/contact" className={styles.buttonPrimary}>
              Discuss your repair requirements
            </Link>
          </div>
        </div>
      </section>

      <section className={styles.sectionAlt}>
        <div className={styles.container}>
          <SectionHeading
            eyebrow="Areas we serve"
            title="Furniture Repair & Renovation Services in Greater Noida, Noida & Ghaziabad"
            description="Furniture repair, renovation, and modification across Greater Noida, Noida, and Ghaziabad."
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
              Contact us for repair & renovation
            </span>
            <h2>Give your furniture a second life.</h2>
            <p>
              Share your requirements and we will help you explore suitable
              repair or renovation options for your furniture.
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
