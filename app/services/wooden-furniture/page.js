import Image from "next/image";
import Link from "next/link";
import SectionHeading from "@/app/components/SectionHeading";
import styles from "@/app/components/site.module.css";

export const metadata = {
  title: "Wooden Furniture in Greater Noida, Noida & Ghaziabad",
  description:
    "Looking for customized wooden furniture in Greater Noida, Noida or Ghaziabad? Get wooden beds, wardrobes, TV units, cabinets and complete home furniture.",
  keywords: [
    "Wooden Furniture",
    "Custom Wooden Furniture",
    "Modern Wooden Furniture",
    "Wooden Furniture Design",
    "Customized Wooden Furniture",
    "Wooden Furniture Manufacturer",
    "Wooden Furniture Maker",
    "Wooden Furniture for Home",
    "Modern Wooden Bed Design",
    "Custom Wooden Bed",
    "Wooden Wardrobe Design",
    "Wooden TV Unit Design",
    "Wooden TV Panel Design",
    "Wooden Cabinet Design",
    "Wooden Dining Table Design",
    "Wooden Dressing Table Design",
    "Wooden Study Table Design",
    "Wooden Sofa Design",
    "Wooden Bedroom Furniture",
    "Wooden Living Room Furniture",
    "Wooden Kitchen Cabinets",
    "Wooden Storage Furniture",
    "Space Saving Wooden Furniture",
    "Affordable Wooden Furniture",
    "Luxury Wooden Furniture Design",
    "Wooden Furniture in Greater Noida",
    "Wooden Furniture in Noida",
    "Wooden Furniture in Ghaziabad",
    "Custom Wooden Furniture in Greater Noida",
    "Modern Wooden Furniture in Noida",
  ],
};

const woodenDesigns = [
  {
    title: "Modern Wooden Furniture Design",
    text: "Give your home a stylish and elegant look with modern wooden furniture. We create practical and attractive furniture designs that complement different types of home interiors.",
  },
  {
    title: "Wooden Bed Design",
    text: "Make your bedroom more comfortable with a customized wooden bed. Choose from modern, simple, storage, and contemporary bed designs according to your bedroom size and preferences.",
  },
  {
    title: "Wooden Wardrobe Design",
    text: "Keep your bedroom organized with customized wooden wardrobes. We manufacture sliding wardrobes, hinged wardrobes, modular wardrobes, and wooden storage cabinets according to your requirements.",
  },
  {
    title: "Wooden TV Unit Design",
    text: "Make your living room more attractive with a customized wooden TV unit. Get wooden TV panels, floating TV cabinets, wall-mounted units, and TV storage designs.",
  },
  {
    title: "Wooden Sofa Design",
    text: "Create a comfortable seating area with customized wooden sofa frames and sofa furniture designs according to your living room space and preferred style.",
  },
  {
    title: "Wooden Dining Table Design",
    text: "Make family dining more special with a customized wooden dining table. We plan dining furniture according to your available space and seating requirements.",
  },
  {
    title: "Wooden Cabinet Design",
    text: "Organize your home with customized wooden cabinets. Get storage cabinets, display cabinets, kitchen cabinets, and living room storage furniture made according to your needs.",
  },
  {
    title: "Wooden Dressing Table Design",
    text: "Add functionality and style to your bedroom with a customized wooden dressing table featuring practical drawers, storage sections, and mirror arrangements.",
  },
  {
    title: "Wooden Study Table Design",
    text: "Create a comfortable study or work area with a customized wooden study table. Choose practical designs with drawers, shelves, and storage space.",
  },
  {
    title: "Complete Wooden Furniture for Home",
    text: "Get customized wooden furniture for different areas of your home, including bedrooms, living rooms, kitchens, dining areas, and study spaces.",
  },
];

const roomGroups = [
  {
    title: "Wooden Bedroom Furniture",
    items: [
      "Wooden beds",
      "Wooden wardrobes",
      "Bedside tables",
      "Dressing tables",
      "Bedroom storage cabinets",
    ],
  },
  {
    title: "Wooden Living Room Furniture",
    items: [
      "Wooden TV units",
      "Wooden TV panels",
      "Wooden sofa frames",
      "Coffee tables",
      "Display cabinets",
      "Wall-mounted shelves",
    ],
  },
  {
    title: "Wooden Kitchen Furniture",
    items: [
      "Wooden kitchen cabinets",
      "Customized kitchen storage",
      "Pantry cabinets",
      "Kitchen wall cabinets",
      "Modular kitchen furniture",
    ],
  },
  {
    title: "Wooden Dining Room Furniture",
    items: [
      "Wooden dining tables",
      "Dining storage cabinets",
      "Crockery units",
      "Display cabinets",
    ],
  },
  {
    title: "Wooden Office Furniture",
    items: [
      "Wooden office tables",
      "Computer tables",
      "Office storage cabinets",
      "Executive desks",
      "Conference tables",
    ],
  },
];

const smallHomeOptions = [
  "Wooden storage beds",
  "Floor-to-ceiling wooden wardrobes",
  "Compact wooden TV units",
  "Wall-mounted wooden shelves",
  "Multi-purpose wooden cabinets",
  "Space-saving study tables",
  "Customized corner storage units",
  "Wooden furniture with drawers",
];

const whyChoose = [
  {
    label: "Customized Designs",
    text: "Wooden furniture designed according to your room size and preferences.",
  },
  {
    label: "Home Measurement",
    text: "We visit your home to understand the available space and take measurements.",
  },
  {
    label: "Modern & Classic Styles",
    text: "Different wooden furniture designs to match your home interiors.",
  },
  {
    label: "Practical Storage",
    text: "Cabinets, drawers, shelves, and storage furniture designed for everyday use.",
  },
  {
    label: "Made to Fit",
    text: "Furniture manufactured according to your finalized measurements.",
  },
  {
    label: "Budget-Based Planning",
    text: "Wooden furniture planned according to your requirements and budget.",
  },
];

const processSteps = [
  {
    number: "01",
    title: "Understand Your Requirements",
    text: "We discuss your furniture needs, preferred wooden designs, available space, and budget.",
  },
  {
    number: "02",
    title: "Home Visit & Measurement",
    text: "Our team visits your home to understand the available space and take measurements.",
  },
  {
    number: "03",
    title: "Design & Planning",
    text: "We plan the wooden furniture according to your room size, interior style, and storage requirements.",
  },
  {
    number: "04",
    title: "Furniture Manufacturing",
    text: "After finalizing the design, material details, and measurements, we manufacture your customized wooden furniture.",
  },
  {
    number: "05",
    title: "Installation",
    text: "The furniture is installed according to the finalized design and measurements.",
  },
];

const faqs = [
  {
    question: "Do you manufacture customized wooden furniture?",
    answer:
      "Yes, we manufacture customized wooden furniture according to your room size, design preferences, and storage requirements.",
  },
  {
    question: "What types of wooden furniture do you make?",
    answer:
      "We make wooden beds, wardrobes, TV units, cabinets, dining tables, dressing tables, study tables, and other customized furniture.",
  },
  {
    question: "Do you visit homes for wooden furniture measurements?",
    answer:
      "Yes, our team visits your home to understand your requirements and take measurements before planning the furniture.",
  },
  {
    question: "Can I choose my own wooden furniture design?",
    answer:
      "Yes, you can share your preferred designs or reference images. We discuss your ideas and plan furniture according to your space and requirements.",
  },
  {
    question: "Can you make wooden furniture for small homes?",
    answer:
      "Yes, we create space-saving wooden furniture with practical storage solutions for small homes and apartments.",
  },
  {
    question: "Do you make modern and traditional wooden furniture?",
    answer:
      "Yes, we create different styles of wooden furniture, including modern, contemporary, simple, and classic designs.",
  },
  {
    question:
      "Do you provide wooden furniture in Greater Noida, Noida, and Ghaziabad?",
    answer:
      "Yes, we provide customized wooden furniture manufacturing services in Greater Noida, Noida, Ghaziabad, and nearby areas.",
  },
];

const locationServices = [
  {
    title: "Wooden Furniture in Greater Noida",
    text: "Looking for customized wooden furniture in Greater Noida? We design and manufacture wooden beds, wardrobes, TV units, cabinets, dining tables, and complete home furniture according to your requirements.",
  },
  {
    title: "Wooden Furniture in Noida",
    text: "Get modern and customized wooden furniture in Noida. We create stylish and practical furniture solutions according to your home interiors, available space, and preferences.",
  },
  {
    title: "Wooden Furniture in Ghaziabad",
    text: "Planning to upgrade your home interiors? Get customized wooden furniture in Ghaziabad, designed according to your style, comfort, and storage needs.",
  },
  {
    title: "Custom Wooden Furniture Manufacturer in Greater Noida",
    text: "Get made-to-order wooden furniture manufactured according to your room measurements and preferred designs.",
  },
  {
    title: "Affordable Wooden Furniture in Noida",
    text: "Explore customized wooden furniture solutions in Noida that match your design preferences and budget.",
  },
  {
    title: "Wooden Furniture Maker in Ghaziabad",
    text: "Looking for a wooden furniture maker in Ghaziabad? Get customized beds, wardrobes, TV units, cabinets, and other wooden furniture made according to your requirements.",
  },
  {
    title: "Modern Wooden Furniture Design in Greater Noida",
    text: "Give your home a stylish appearance with modern wooden furniture designs made according to your available space.",
  },
  {
    title: "Wooden Bed Design in Noida",
    text: "Get customized wooden beds designed according to your bedroom size, comfort, and preferred style.",
  },
  {
    title: "Wooden Wardrobe Design in Ghaziabad",
    text: "Organize your bedroom with customized wooden wardrobes, including sliding, hinged, and modular wardrobe designs.",
  },
  {
    title: "Wooden TV Unit Design in Greater Noida",
    text: "Upgrade your living room with customized wooden TV units, TV panels, and storage cabinets.",
  },
  {
    title: "Wooden Cabinet Design in Noida",
    text: "Get practical wooden storage cabinets designed for your bedroom, living room, kitchen, and other spaces.",
  },
  {
    title: "Wooden Dining Table Design in Ghaziabad",
    text: "Make your dining area more attractive with customized wooden dining tables designed according to your seating requirements.",
  },
  {
    title: "Space-Saving Wooden Furniture in Greater Noida",
    text: "Make better use of your available space with customized wooden furniture and smart storage designs.",
  },
  {
    title: "Complete Wooden Furniture for Home in Noida",
    text: "Get a complete wooden furniture setup, including beds, wardrobes, TV units, cabinets, and dining furniture.",
  },
  {
    title: "Contact Us for Customized Wooden Furniture",
    text: "Looking for customized wooden furniture in Greater Noida, Noida, or Ghaziabad? Contact us to discuss your requirements and get furniture made for your home.",
  },
];

export default function WoodenFurniturePage() {
  return (
    <main>
      <section className={styles.pageHero}>
        <div className={styles.container}>
          <span className={styles.eyebrow}>Wooden furniture</span>
          <h1>Wooden Furniture</h1>
          <p>
            Customized wooden beds, wardrobes, TV units, cabinets and complete
            home furniture made to match your space, style and everyday needs.
          </p>
        </div>
      </section>

      <section className={styles.section}>
        <div className={styles.container}>
          <div className={styles.detailGrid}>
            <div>
              <SectionHeading
                eyebrow="Made for your home"
                title="Make Your Home Beautiful with Customized Wooden Furniture"
                description="Wooden furniture adds warmth, elegance, and a timeless look to every home. Whether you prefer a modern interior or a classic wooden finish, the right furniture can make your space more comfortable, attractive, and functional."
              />
              <p className={styles.bodyText}>
                At Royal Wood Work, we design and manufacture customized wooden
                furniture according to your space, design preferences, and
                everyday requirements. From wooden beds and wardrobes to TV
                units, cabinets, and complete home furniture, we create
                furniture that matches your home interiors.
              </p>
              <p className={styles.bodyText}>
                We provide customized wooden furniture design and manufacturing
                services in Greater Noida, Noida, and Ghaziabad. Our team visits
                your home to understand your requirements, take measurements,
                and plan furniture according to your available space.
              </p>
            </div>

            <div className={styles.photoSingle}>
              <Image
                src="/images/bed-images.jpeg"
                alt="Customized wooden bed and furniture made for a home"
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
            eyebrow="Wooden furniture designs"
            title="Customized Wooden Furniture Designs for Every Home"
            description="Every home has a different interior style and furniture requirement. We create customized wooden furniture according to your room size, preferred design, and storage needs."
          />
          <div className={styles.serviceGrid}>
            {woodenDesigns.map((design) => (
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
            eyebrow="For every room"
            title="Wooden Furniture for Every Room"
            description="We manufacture customized wooden furniture for different spaces in your home."
          />
          <div className={styles.serviceGrid}>
            {roomGroups.map((group) => (
              <article key={group.title} className={styles.serviceCard}>
                <h3>{group.title}</h3>
                <ul className={styles.cardList}>
                  {group.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.sectionAlt}>
        <div className={styles.container}>
          <SectionHeading
            eyebrow="Small homes"
            title="Wooden Furniture for Small Homes & Apartments"
            description="Have limited space in your home? Smart furniture planning can help you make better use of every corner. We create customized wooden furniture that combines practical storage with attractive designs."
          />
          <p className={styles.bodyText}>
            Our space-saving wooden furniture options include:
          </p>
          <ul className={styles.pillGrid}>
            {smallHomeOptions.map((item) => (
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
            title="Why Choose Us for Customized Wooden Furniture?"
            description="Choosing the right furniture manufacturer is important when you want furniture that matches your home and lifestyle."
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
            title="Our Wooden Furniture Manufacturing Process"
            description="We follow a simple process to create customized wooden furniture for your home."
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
            title="Affordable Wooden Furniture Designs for Every Budget"
            description="Looking for beautiful wooden furniture within your budget? We help you plan customized wooden furniture according to your design preferences, available space, and requirements."
          />
          <p className={styles.bodyText}>
            Whether you need a simple wooden bed, a modern wooden wardrobe, a
            stylish TV unit, or complete wooden furniture for your home, we
            create furniture according to your needs.
          </p>
        </div>
      </section>

      <section className={styles.sectionAlt}>
        <div className={styles.container}>
          <SectionHeading
            eyebrow="FAQs"
            title="Frequently Asked Questions About Wooden Furniture"
            description="Answers to the questions we hear most often about customized wooden furniture."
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
            title="Get Customized Wooden Furniture for Your Home"
            description="Looking for wooden furniture that perfectly matches your home interiors? Contact Royal Wood Work for customized wooden furniture design and manufacturing."
          />
          <p className={styles.bodyText}>
            From wooden beds and wardrobes to TV units, dining tables, storage
            cabinets, and complete home furniture solutions, we create furniture
            according to your space and preferences.
          </p>
          <div className={styles.centerAction}>
            <Link href="/contact" className={styles.buttonPrimary}>
              Discuss your wooden furniture requirements
            </Link>
          </div>
        </div>
      </section>

      <section className={styles.sectionAlt}>
        <div className={styles.container}>
          <SectionHeading
            eyebrow="Areas we serve"
            title="Wooden Furniture Services in Greater Noida, Noida & Ghaziabad"
            description="Customized wooden furniture design and manufacturing across Greater Noida, Noida, and Ghaziabad."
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
              Contact us for customized wooden furniture
            </span>
            <h2>Let us craft furniture for your home.</h2>
            <p>
              Share your requirements and we will plan customized wooden
              furniture for your home in Greater Noida, Noida, or Ghaziabad.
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
