import Image from "next/image";
import Link from "next/link";
import SectionHeading from "@/app/components/SectionHeading";
import styles from "@/app/components/site.module.css";

export const metadata = {
  title: "Furniture Installation Services in Greater Noida, Noida & Ghaziabad",
  description:
    "Looking for furniture installation in Greater Noida, Noida or Ghaziabad? Get wardrobe, bed, modular kitchen, TV unit, study table, bookshelf and office furniture fitting.",
  keywords: [
    "Furniture Installation",
    "Furniture Fitting",
    "Wardrobe Installation",
    "Bed Assembly & Installation",
    "Modular Kitchen Installation",
    "TV Unit Installation",
    "Wall-Mounted Furniture Installation",
    "Study Table Installation",
    "Bookshelf Installation",
    "Office Furniture Installation",
    "Home Furniture Installation",
    "Furniture Installer",
    "Furniture Installation in Greater Noida",
    "Furniture Installation in Noida",
    "Furniture Installation in Ghaziabad",
  ],
};

const installationServices = [
  {
    title: "Wardrobe Installation",
    text: "Get your wardrobe fitted according to your bedroom layout and available space. We help with wardrobe positioning, fitting, and installation requirements.",
  },
  {
    title: "Modular Kitchen Installation",
    text: "Get kitchen cabinets and modular kitchen units fitted according to your kitchen layout and measurements.",
  },
  {
    title: "Bed Assembly & Installation",
    text: "We provide bed fitting and installation solutions for different bed designs, including standard beds and storage beds.",
  },
  {
    title: "TV Unit Installation",
    text: "Get your TV unit fitted according to your living room layout. We also handle installation planning for wall-mounted TV units and TV panels, subject to wall suitability.",
  },
  {
    title: "Wall-Mounted Furniture Installation",
    text: "Wall-mounted furniture can help save floor space and create a modern look. Installation requirements are assessed according to the furniture design and wall condition.",
  },
  {
    title: "Study Table Installation",
    text: "Get customized study tables and computer desks fitted according to your room layout and working requirements.",
  },
  {
    title: "Bookshelf Installation",
    text: "We provide installation solutions for wall-mounted bookshelves, storage shelves, and other bookshelf designs.",
  },
  {
    title: "Office Furniture Installation",
    text: "Get office tables, workstations, storage cabinets, and other office furniture installed according to your workspace requirements.",
  },
  {
    title: "Cabinet & Storage Unit Installation",
    text: "Get kitchen cabinets, bedroom storage units, wall cabinets, and other furniture units fitted according to the available space.",
  },
  {
    title: "Complete Home Furniture Installation",
    text: "Planning multiple furniture installations? We can discuss installation requirements for different rooms, including bedrooms, living rooms, kitchens, and study areas.",
  },
];

const installationRooms = [
  {
    title: "Bedroom Furniture Installation",
    text: "Get beds, wardrobes, dressing tables, bedside units, and bedroom storage furniture installed according to your room layout.",
  },
  {
    title: "Living Room Furniture Installation",
    text: "Install TV units, wall panels, display cabinets, shelves, and other living room furniture to make your space more functional.",
  },
  {
    title: "Kitchen Furniture Installation",
    text: "Get modular kitchen cabinets, storage units, and other kitchen furniture fitted according to your kitchen measurements.",
  },
  {
    title: "Study Room Furniture Installation",
    text: "Create an organized study space with properly fitted study tables, computer desks, and bookshelves.",
  },
  {
    title: "Office Furniture Installation",
    text: "Set up your workspace with office tables, workstations, cabinets, and other office furniture.",
  },
];

const fittingConsiderations = [
  "Furniture size and placement",
  "Room layout and available space",
  "Wardrobe and cabinet fitting",
  "Wall-mounted furniture positioning",
  "Bed and storage unit assembly",
  "Study table and bookshelf installation",
  "Kitchen cabinet fitting",
  "Office furniture arrangement",
];

const whyChoose = [
  {
    label: "Installation According to Your Space",
    text: "We consider your room layout and furniture dimensions before planning the installation.",
  },
  {
    label: "Home & Office Visits",
    text: "We visit your location to understand the furniture fitting requirements and available space.",
  },
  {
    label: "Different Furniture Types",
    text: "We provide installation solutions for wardrobes, beds, TV units, kitchen cabinets, study tables, bookshelves, and office furniture.",
  },
  {
    label: "Customized Installation Planning",
    text: "Every furniture unit has different fitting requirements. We plan the work according to the furniture design and installation conditions.",
  },
  {
    label: "Practical Furniture Placement",
    text: "We consider furniture positioning and room usability while planning the installation.",
  },
  {
    label: "Budget-Based Planning",
    text: "We discuss your installation requirements and the work involved before proceeding.",
  },
];

const processSteps = [
  {
    number: "01",
    title: "Understand Your Requirements",
    text: "We discuss the type of furniture you want to install and understand your installation needs.",
  },
  {
    number: "02",
    title: "Home or Office Visit",
    text: "We visit your location to check the available space, furniture dimensions, and installation requirements.",
  },
  {
    number: "03",
    title: "Installation Planning",
    text: "We plan the fitting and positioning of your furniture according to the room layout and furniture design.",
  },
  {
    number: "04",
    title: "Furniture Fitting & Installation",
    text: "We carry out the agreed installation work according to the furniture requirements.",
  },
  {
    number: "05",
    title: "Final Inspection",
    text: "We review the installed furniture to check its fitting, positioning, and overall installation.",
  },
];

const faqs = [
  {
    question: "Do you provide furniture installation at home?",
    answer:
      "Yes, we provide home furniture fitting and installation services according to the furniture type and installation requirements.",
  },
  {
    question: "Do you install wardrobes and beds?",
    answer:
      "Yes, we provide wardrobe fitting and bed assembly and installation solutions.",
  },
  {
    question: "Can you install wall-mounted TV units?",
    answer:
      "Yes, we can assess the TV unit and wall conditions and discuss suitable installation options.",
  },
  {
    question: "Do you provide modular kitchen installation?",
    answer:
      "Yes, we provide modular kitchen cabinet and furniture installation solutions according to the kitchen layout.",
  },
  {
    question: "Do you install study tables and bookshelves?",
    answer:
      "Yes, we provide installation solutions for study tables, computer desks, bookshelves, and storage units.",
  },
  {
    question: "Do you provide office furniture installation?",
    answer:
      "Yes, we provide installation solutions for office tables, workstations, cabinets, and other office furniture.",
  },
  {
    question: "Do you visit homes before furniture installation?",
    answer:
      "Yes, we visit your home or office to understand the installation requirements and check the available space.",
  },
  {
    question: "Which areas do you serve?",
    answer:
      "We provide furniture installation services in Greater Noida, Noida, Ghaziabad, and nearby areas.",
  },
];

const locationServices = [
  {
    title: "Furniture Installation in Greater Noida",
    text: "Get furniture installation in Greater Noida for wardrobes, beds, TV units, cabinets, and other home and office furniture.",
  },
  {
    title: "Furniture Installation in Noida",
    text: "We provide furniture fitting and installation in Noida according to your furniture type, room layout, and installation requirements.",
  },
  {
    title: "Furniture Installation in Ghaziabad",
    text: "Looking for furniture installation in Ghaziabad? We help fit and install different types of furniture at your location.",
  },
  {
    title: "Home Furniture Installation in Greater Noida",
    text: "Get complete home furniture installation in Greater Noida, planned according to your rooms and furniture dimensions.",
  },
  {
    title: "Furniture Fitting Service in Noida",
    text: "Our furniture fitting service in Noida covers wardrobe, bed, TV unit, kitchen cabinet, and study furniture fitting.",
  },
  {
    title: "Furniture Installer in Ghaziabad",
    text: "Looking for a furniture installer in Ghaziabad? We fit and install furniture according to the available space and requirements.",
  },
  {
    title: "Wardrobe Installation in Greater Noida",
    text: "Get your wardrobe fitted and installed in Greater Noida according to your bedroom layout and available space.",
  },
  {
    title: "Bed Installation in Noida",
    text: "We provide bed assembly and installation in Noida for standard and storage bed designs.",
  },
  {
    title: "Modular Kitchen Installation in Ghaziabad",
    text: "Get modular kitchen cabinets and units installed in Ghaziabad according to your kitchen layout and measurements.",
  },
  {
    title: "TV Unit Installation in Greater Noida",
    text: "Get your TV unit fitted and installed in Greater Noida according to your living room layout.",
  },
  {
    title: "Wall-Mounted TV Unit Installation in Noida",
    text: "We plan wall-mounted TV unit installation in Noida, subject to the TV unit and wall suitability.",
  },
  {
    title: "Study Table Installation in Ghaziabad",
    text: "Get study tables and computer desks fitted and installed in Ghaziabad according to your room layout.",
  },
  {
    title: "Bookshelf Installation in Greater Noida",
    text: "We provide bookshelf installation in Greater Noida for wall-mounted shelves and other bookshelf designs.",
  },
  {
    title: "Kitchen Cabinet Installation in Noida",
    text: "Get kitchen cabinets and storage units fitted and installed in Noida according to your kitchen measurements.",
  },
  {
    title: "Office Furniture Installation in Ghaziabad",
    text: "Set up your workspace with office furniture installation in Ghaziabad, including tables, workstations, and cabinets.",
  },
  {
    title: "Bedroom Furniture Fitting in Greater Noida",
    text: "Get beds, wardrobes, dressing tables, and bedside units fitted in Greater Noida according to your room layout.",
  },
  {
    title: "Living Room Furniture Installation in Noida",
    text: "Install TV units, wall panels, display cabinets, and shelves in your Noida living room for a functional space.",
  },
  {
    title: "Home Furniture Fitting Service in Ghaziabad",
    text: "Our home furniture fitting service in Ghaziabad covers different rooms, including bedrooms, living rooms, and kitchens.",
  },
  {
    title: "Affordable Furniture Installation in Greater Noida",
    text: "Get affordable furniture installation in Greater Noida, discussed and planned according to your requirements.",
  },
  {
    title: "Complete Home Furniture Installation in Noida",
    text: "Planning multiple installations? Get complete home furniture installation in Noida for different rooms and furniture types.",
  },
  {
    title: "Contact Us for Furniture Fitting & Installation",
    text: "Looking for furniture fitting and installation in Greater Noida, Noida, or Ghaziabad? Contact us to discuss your requirements and plan the installation.",
  },
];

export default function FurnitureInstallationPage() {
  return (
    <main>
      <section className={styles.pageHero}>
        <div className={styles.container}>
          <span className={styles.eyebrow}>Installation services</span>
          <h1>Furniture Installation Services</h1>
          <p>
            Professional furniture fitting and installation at your home or
            office, planned according to your furniture type and available space.
          </p>
        </div>
      </section>

      <section className={styles.section}>
        <div className={styles.container}>
          <div className={styles.detailGrid}>
            <div>
              <SectionHeading
                eyebrow="Fitted right"
                title="Professional Furniture Fitting & Installation at Your Home"
                description="Get your furniture fitted and installed according to your space and requirements with our customized furniture installation services. Proper furniture installation helps make your home organized, functional, and comfortable."
              />
              <p className={styles.bodyText}>
                At Royal Wood Work, we provide furniture fitting and installation
                services for different types of home and office furniture.
                Whether you need a wardrobe installed, a bed assembled, a TV unit
                fitted, or kitchen cabinets installed, we plan the installation
                according to your furniture type and available space.
              </p>
              <p className={styles.bodyText}>
                We visit your home or office to understand the installation
                requirements, check the available space, and take necessary
                measurements. Our aim is to provide suitable furniture fitting
                and installation solutions for your requirements. We serve
                Greater Noida, Noida, Ghaziabad, and nearby areas.
              </p>
            </div>

            <div className={styles.photoSingle}>
              <Image
                src="/images/hero.png"
                alt="Furniture fitting and installation at a home"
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
            title="Our Furniture Installation Services"
            description="Fitting and installation for different types of home and office furniture."
          />
          <div className={styles.serviceGrid}>
            {installationServices.map((service) => (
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
            title="Furniture Installation for Every Room"
            description="Practical installation for furniture across your home and office."
          />
          <div className={styles.serviceGrid}>
            {installationRooms.map((room) => (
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
            eyebrow="Planned for your space"
            title="Customized Furniture Fitting for Your Space"
            description="Every home and office has a different layout. Furniture installation should be planned according to the furniture dimensions, available space, and fitting requirements. We consider different requirements, such as:"
          />
          <ul className={styles.pillGrid}>
            {fittingConsiderations.map((item) => (
              <li key={item} className={styles.pill}>
                {item}
              </li>
            ))}
          </ul>
          <p className={`${styles.bodyText} ${styles.bodyTextSpaced}`}>
            Our goal is to help you get furniture installed in a practical and
            suitable way.
          </p>
        </div>
      </section>

      <section className={styles.section}>
        <div className={styles.container}>
          <SectionHeading
            eyebrow="Why choose us"
            title="Why Choose Us for Furniture Installation?"
            description="We plan every installation around your space, furniture, and requirements."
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
            title="Our Furniture Installation Process"
            description="Five simple steps from the first discussion to the final inspection."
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
            title="Affordable Furniture Installation Services"
            description="Getting furniture installed properly is important for its usability and appearance. Whether you need a single wardrobe fitted or multiple furniture units installed throughout your home, we discuss the required work according to your needs and budget."
          />
          <p className={styles.bodyText}>
            From bedroom furniture and kitchen cabinets to TV units and office
            workstations, we provide suitable furniture installation solutions
            for different spaces.
          </p>
        </div>
      </section>

      <section className={styles.sectionAlt}>
        <div className={styles.container}>
          <SectionHeading
            eyebrow="FAQs"
            title="Frequently Asked Questions About Furniture Installation"
            description="Answers to the questions we hear most often about furniture fitting and installation."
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
            title="Contact Us for Furniture Fitting & Installation"
            description="Looking for furniture fitting and installation at your home or office? Contact Royal Wood Work to discuss your requirements."
          />
          <p className={styles.bodyText}>
            From wardrobe and bed installation to modular kitchen fitting, TV
            unit installation, and complete home furniture installation, we help
            you plan suitable solutions for your space. We visit your location,
            understand your requirements, and plan the installation according to
            your furniture type and available space.
          </p>
          <div className={styles.centerAction}>
            <Link href="/contact" className={styles.buttonPrimary}>
              Discuss your installation requirements
            </Link>
          </div>
        </div>
      </section>

      <section className={styles.sectionAlt}>
        <div className={styles.container}>
          <SectionHeading
            eyebrow="Areas we serve"
            title="Furniture Installation Services in Greater Noida, Noida & Ghaziabad"
            description="Furniture fitting and installation across Greater Noida, Noida, and Ghaziabad."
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
              Contact us for furniture installation
            </span>
            <h2>Let us fit your furniture right.</h2>
            <p>
              Share your requirements and we will plan furniture fitting and
              installation for your home or office.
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
