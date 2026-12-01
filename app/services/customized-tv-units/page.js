import Image from "next/image";
import Link from "next/link";
import SectionHeading from "@/app/components/SectionHeading";
import styles from "@/app/components/site.module.css";

export const metadata = {
  title: "Customized TV Units in Greater Noida, Noida & Ghaziabad",
  description:
    "Looking for customized TV units in Greater Noida, Noida or Ghaziabad? Get modern TV panels, wooden TV cabinets, floating TV units and custom TV wall designs.",
  keywords: [
    "Customized TV Units",
    "Modern TV Unit Design",
    "TV Unit Design",
    "Wooden TV Panel Design",
    "TV Cabinet Design",
    "Modern TV Wall Design",
    "Wall Mounted TV Unit",
    "Floating TV Unit Design",
    "TV Wall Unit Design",
    "Wooden TV Unit Design",
    "TV Unit with Storage",
    "Modern TV Cabinet",
    "Small TV Unit Design",
    "TV Unit for Living Room",
    "Luxury TV Unit Design",
    "Contemporary TV Unit Design",
    "Minimalist TV Unit Design",
    "Corner TV Unit Design",
    "TV Panel with Storage",
    "Custom TV Cabinet",
    "TV Unit Manufacturer",
    "Customized TV Furniture",
    "Affordable TV Unit Design",
  ],
};

const tvDesigns = [
  {
    title: "Modern TV Unit Design",
    text: "Give your living room a fresh and elegant look with modern TV unit designs. We create stylish TV units with practical storage spaces, shelves, and cabinets to keep your entertainment area organized.",
  },
  {
    title: "Wooden TV Panel Design",
    text: "Add warmth and elegance to your living room with a customized wooden TV panel. Choose from different design styles that complement your furniture and home interiors.",
  },
  {
    title: "Wall-Mounted TV Unit Design",
    text: "If you prefer a clean and modern appearance, a wall-mounted TV unit can be a great choice. These designs help keep the floor area open while providing a stylish space for your television and accessories.",
  },
  {
    title: "TV Cabinet Design",
    text: "Keep your entertainment accessories organized with customized TV cabinets. Get cabinets with drawers, shelves, and storage sections for set-top boxes, gaming devices, and other essentials.",
  },
  {
    title: "Floating TV Unit Design",
    text: "Create a modern and minimal look with a floating TV unit. These units are designed to give your living room a neat appearance while providing useful storage.",
  },
  {
    title: "Modern TV Wall Panel with Storage",
    text: "Make your TV wall both attractive and functional with a customized TV panel and storage combination. We plan shelves, cabinets, and display sections according to your available wall space.",
  },
  {
    title: "Floor-to-Ceiling TV Unit Design",
    text: "Give your living room a premium appearance with a floor-to-ceiling TV unit. These designs can combine TV panels, decorative shelves, and closed storage cabinets.",
  },
  {
    title: "Minimalist TV Unit Design",
    text: "Prefer simple and elegant interiors? A minimalist TV unit can give your living room a clean and uncluttered appearance with practical storage and a modern finish.",
  },
  {
    title: "Corner TV Unit Design",
    text: "Make use of unused corners with customized corner TV units. These designs are useful for living rooms where the available wall space is limited.",
  },
  {
    title: "Complete TV Wall Unit Design",
    text: "Create a beautiful entertainment area with a complete TV wall unit. Combine a TV panel, floating cabinet, display shelves, and storage units in one coordinated design.",
  },
];

const smallRoomOptions = [
  "Compact wall-mounted TV units",
  "Floating TV cabinets",
  "Small wooden TV panels",
  "Wall-mounted storage shelves",
  "Minimalist TV cabinet designs",
  "Corner TV unit designs",
  "TV units with hidden storage",
  "Multi-purpose TV wall units",
];

const interiorOptions = [
  "TV panels with decorative finishes",
  "TV cabinets with drawers",
  "Open display shelves",
  "Closed storage cabinets",
  "Floating TV consoles",
  "Wooden wall panels",
  "Decorative wall sections",
  "Combined TV and display units",
];

const whyChoose = [
  {
    label: "Customized Designs",
    text: "TV units planned according to your wall size and design preferences.",
  },
  {
    label: "Home Measurement",
    text: "We visit your home to understand the available space and take measurements.",
  },
  {
    label: "Modern Styles",
    text: "Different TV unit designs to match your home interiors.",
  },
  {
    label: "Smart Storage",
    text: "Practical cabinets, drawers, and shelves for entertainment accessories.",
  },
  {
    label: "Made to Fit",
    text: "Furniture manufactured according to your finalized measurements.",
  },
  {
    label: "Budget-Based Planning",
    text: "TV unit designs planned according to your requirements and budget.",
  },
];

const processSteps = [
  {
    number: "01",
    title: "Understand Your Requirements",
    text: "We discuss your preferred TV unit design, TV size, storage needs, and budget.",
  },
  {
    number: "02",
    title: "Home Visit & Measurement",
    text: "Our team visits your home to check the TV wall and take the required measurements.",
  },
  {
    number: "03",
    title: "Design & Planning",
    text: "We plan the TV unit according to your wall size, living room interiors, and storage requirements.",
  },
  {
    number: "04",
    title: "Furniture Manufacturing",
    text: "After finalizing the design and details, we manufacture your customized TV unit.",
  },
  {
    number: "05",
    title: "Installation",
    text: "The TV unit is installed according to the finalized design and measurements.",
  },
];

const faqs = [
  {
    question: "Do you make customized TV units?",
    answer:
      "Yes, we manufacture customized TV units according to your wall size, TV dimensions, storage requirements, and design preferences.",
  },
  {
    question: "What types of TV units do you manufacture?",
    answer:
      "We manufacture wall-mounted TV units, wooden TV panels, floating TV cabinets, TV storage units, corner TV units, and complete TV wall units.",
  },
  {
    question: "Can I get a TV unit designed for a small living room?",
    answer:
      "Yes, we create compact and space-saving TV unit designs that make better use of limited wall space.",
  },
  {
    question: "Do you visit homes for TV unit measurements?",
    answer:
      "Yes, our team visits your home to understand the available space and take measurements before planning the TV unit.",
  },
  {
    question: "Can I share my own TV unit design?",
    answer:
      "Yes, you can share reference images or your preferred design ideas. We will discuss the design according to your space and requirements.",
  },
  {
    question: "Can you make TV units with storage cabinets?",
    answer:
      "Yes, we manufacture TV units with drawers, shelves, and closed storage cabinets for your entertainment accessories and other items.",
  },
  {
    question:
      "Do you provide customized TV units in Greater Noida, Noida, and Ghaziabad?",
    answer:
      "Yes, we provide customized TV unit manufacturing services in Greater Noida, Noida, Ghaziabad, and nearby areas.",
  },
];

const locationServices = [
  {
    title: "Customized TV Unit in Greater Noida",
    text: "Looking for a customized TV unit in Greater Noida? We design and manufacture modern TV panels, wooden TV cabinets, floating TV units, and complete TV wall units according to your living room space.",
  },
  {
    title: "TV Unit Design in Noida",
    text: "Get modern TV unit designs in Noida for your home. We create customized TV cabinets, wall panels, and storage units according to your interior style and requirements.",
  },
  {
    title: "TV Unit Manufacturer in Ghaziabad",
    text: "Need a customized TV unit in Ghaziabad? Get TV panels, wooden cabinets, wall-mounted units, and modern entertainment furniture made according to your measurements.",
  },
  {
    title: "Modern TV Unit Design in Greater Noida",
    text: "Give your living room a stylish appearance with modern TV unit designs featuring practical storage and attractive wall panels.",
  },
  {
    title: "Wooden TV Panel Design in Noida",
    text: "Upgrade your entertainment area with customized wooden TV panels designed to match your living room interiors.",
  },
  {
    title: "Affordable TV Unit Design in Ghaziabad",
    text: "Looking for an affordable TV unit? Get customized designs planned according to your living room size and budget.",
  },
  {
    title: "Wall-Mounted TV Unit in Greater Noida",
    text: "Create a clean and modern entertainment space with customized wall-mounted TV units and floating storage cabinets.",
  },
  {
    title: "Floating TV Cabinet Design in Noida",
    text: "Make your living room look neat and modern with customized floating TV cabinets designed according to your wall space.",
  },
  {
    title: "TV Wall Unit Design in Ghaziabad",
    text: "Get a complete TV wall unit with panels, shelves, display sections, and storage cabinets designed for your home.",
  },
  {
    title: "Small TV Unit Design in Greater Noida",
    text: "Make the most of limited living room space with compact and space-saving TV unit designs.",
  },
  {
    title: "Modern TV Cabinet Design in Noida",
    text: "Organize your entertainment accessories with stylish TV cabinets featuring drawers, shelves, and practical storage.",
  },
  {
    title: "Luxury TV Unit Design in Ghaziabad",
    text: "Give your living room a premium appearance with customized TV wall designs and elegant storage combinations.",
  },
  {
    title: "TV Unit with Storage in Greater Noida",
    text: "Get a customized TV unit with additional storage space for your electronic accessories and living room essentials.",
  },
  {
    title: "Custom Wooden TV Unit in Noida",
    text: "Get a wooden TV unit manufactured according to your wall measurements, preferred design, and storage requirements.",
  },
  {
    title: "Contact Us for Customized TV Units",
    text: "Looking for customized TV units in Greater Noida, Noida, or Ghaziabad? Contact us to discuss your design ideas and get a TV unit made for your home.",
  },
];

export default function CustomizedTvUnitsPage() {
  return (
    <main>
      <section className={styles.pageHero}>
        <div className={styles.container}>
          <span className={styles.eyebrow}>Customized TV units</span>
          <h1>Customized TV Units</h1>
          <p>
            Modern TV panels, wooden TV cabinets and floating TV units designed
            and manufactured to match your living room size, style and storage
            requirements.
          </p>
        </div>
      </section>

      <section className={styles.section}>
        <div className={styles.container}>
          <div className={styles.detailGrid}>
            <div>
              <SectionHeading
                eyebrow="Made for your living room"
                title="Give Your Living Room a Stylish Look with Modern Customized TV Units"
                description="Your TV wall is one of the main attractions of your living room. A beautifully designed TV unit can make your entertainment area look more stylish, organized, and comfortable."
              />
              <p className={styles.bodyText}>
                At Royal Wood Work, we design and manufacture customized TV units
                according to your living room size, interior style, and storage
                requirements. Whether you prefer a simple wall-mounted TV unit, a
                modern wooden TV panel, or a complete TV cabinet with storage, we
                create designs that match your home.
              </p>
              <p className={styles.bodyText}>
                We provide customized TV unit design and manufacturing services
                in Greater Noida, Noida, and Ghaziabad. Our team visits your home
                to understand your requirements, take measurements, and plan a TV
                unit that fits perfectly into your available space.
              </p>
            </div>

            <div className={styles.photoSingle}>
              <Image
                src="/images/hero.png"
                alt="Modern customized TV unit and wooden TV panel for a living room"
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
            eyebrow="TV unit designs"
            title="Modern TV Unit Designs for Every Living Room"
            description="Every living room has a different layout and interior style. That is why we create customized TV units according to your wall size, TV dimensions, and personal preferences."
          />
          <div className={styles.serviceGrid}>
            {tvDesigns.map((design) => (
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
            eyebrow="Small living rooms"
            title="TV Unit Designs for Small Living Rooms"
            description="Have a small living room? The right TV unit can help you save space while keeping your entertainment area attractive and organized. We create customized TV unit designs for small and large living rooms."
          />
          <p className={styles.bodyText}>
            Our space-saving TV unit options include:
          </p>
          <ul className={styles.pillGrid}>
            {smallRoomOptions.map((item) => (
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
            eyebrow="Match your interiors"
            title="Customized TV Units According to Your Home Interiors"
            description="A TV unit should complement the overall look of your living room. We plan customized designs according to your furniture, wall size, and interior preferences."
          />
          <p className={styles.bodyText}>
            Whether you prefer a modern, contemporary, simple, or elegant wooden
            TV unit, we help you plan a design that suits your home. Our
            customized TV unit solutions can include:
          </p>
          <ul className={styles.pillGrid}>
            {interiorOptions.map((item) => (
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
            title="Why Choose Us for Customized TV Units?"
            description="Choosing the right furniture manufacturer is important when you want a TV unit that looks good and fits your living room perfectly."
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
            title="Our TV Unit Manufacturing Process"
            description="We follow a simple process to create a customized TV unit for your home."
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
            title="Affordable Customized TV Unit Designs for Every Budget"
            description="Looking for a stylish TV unit without going beyond your budget? We help you plan customized TV furniture according to your design preferences, available space, and budget."
          />
          <p className={styles.bodyText}>
            Whether you need a simple TV cabinet, a modern wooden TV panel, a
            floating TV unit, or a complete TV wall design, we create furniture
            according to your requirements.
          </p>
        </div>
      </section>

      <section className={styles.sectionAlt}>
        <div className={styles.container}>
          <SectionHeading
            eyebrow="FAQs"
            title="Frequently Asked Questions About Customized TV Units"
            description="Answers to the questions we hear most often about customized TV units."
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
            title="Give Your TV Wall a Beautiful New Look"
            description="Looking for a modern TV unit that matches your living room interiors? Contact Royal Wood Work for customized TV unit design and manufacturing."
          />
          <p className={styles.bodyText}>
            From simple TV cabinets and wooden TV panels to modern floating TV
            units and complete TV wall designs, we create furniture according to
            your space and preferences.
          </p>
          <div className={styles.centerAction}>
            <Link href="/contact" className={styles.buttonPrimary}>
              Discuss your TV unit requirements
            </Link>
          </div>
        </div>
      </section>

      <section className={styles.sectionAlt}>
        <div className={styles.container}>
          <SectionHeading
            eyebrow="Areas we serve"
            title="Customized TV Unit Services in Greater Noida, Noida & Ghaziabad"
            description="Customized TV unit design and manufacturing across Greater Noida, Noida, and Ghaziabad."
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
              Contact us for customized TV units
            </span>
            <h2>Let us design your TV wall.</h2>
            <p>
              Share your design ideas and we will plan a customized TV unit for
              your home in Greater Noida, Noida, or Ghaziabad.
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
