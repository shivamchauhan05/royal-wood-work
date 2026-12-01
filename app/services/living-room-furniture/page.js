import Image from "next/image";
import Link from "next/link";
import SectionHeading from "@/app/components/SectionHeading";
import styles from "@/app/components/site.module.css";

export const metadata = {
  title: "Living Room Furniture in Greater Noida, Noida & Ghaziabad",
  description:
    "Looking for custom living room furniture in Greater Noida, Noida or Ghaziabad? Get modern TV units, wall panels, storage cabinets and customized furniture.",
};

const livingRoomDesigns = [
  {
    title: "Modern Living Room Furniture Design",
    text: "Give your home a stylish and modern look with customized living room furniture. We design furniture that complements your wall colours, flooring, and overall home interiors.",
  },
  {
    title: "Modern TV Unit Design",
    text: "Make your entertainment area look beautiful with a customized TV unit. Choose from wall-mounted TV units, floating TV cabinets, wooden TV panels, and modern TV storage designs.",
  },
  {
    title: "Wooden TV Panel Design",
    text: "Add an elegant touch to your living room with customized wooden TV panels. We create designs according to your wall size and preferred interior style.",
  },
  {
    title: "Living Room Sofa Design",
    text: "Make your living room more comfortable with sofa designs that match your available space and interior preferences. Plan your seating area according to your family and room requirements.",
  },
  {
    title: "Coffee Table Design",
    text: "Complete your living room seating area with a stylish coffee table. Get customized centre tables and side tables in designs that match your furniture.",
  },
  {
    title: "Living Room Wall Unit Design",
    text: "Make your walls more functional and attractive with customized wall units. These can include shelves, cabinets, display spaces, and decorative storage sections.",
  },
  {
    title: "Living Room Storage Cabinets",
    text: "Keep your living room organized with customized storage cabinets, drawers, and shelves. Get practical storage solutions designed according to your space.",
  },
  {
    title: "Display Unit & Showcase Design",
    text: "Display your decorative items, family photographs, books, and accessories with customized showcase and display unit designs.",
  },
  {
    title: "Modern Wall Shelves Design",
    text: "Give your living room a clean and stylish appearance with customized wall shelves. They are useful for displaying decorative items while making better use of wall space.",
  },
  {
    title: "Complete Living Room Furniture Set",
    text: "Get a coordinated living room furniture setup with TV units, wall panels, storage cabinets, coffee tables, and other customized furniture designed to match your interiors.",
  },
];

const spaceSavingIdeas = [
  "Wall-mounted TV units",
  "Floating TV cabinets",
  "Compact coffee tables",
  "Wall-mounted shelves",
  "Multi-purpose storage cabinets",
  "Corner display units",
  "Space-saving wall units",
  "Customized TV storage furniture",
];

const whyChoose = [
  {
    label: "Customized Furniture",
    text: "Furniture designed according to your living room size and preferences.",
  },
  {
    label: "Home Measurement",
    text: "We visit your home to understand the layout and take measurements.",
  },
  {
    label: "Modern Designs",
    text: "Stylish furniture options for different home interior styles.",
  },
  {
    label: "Smart Storage Solutions",
    text: "Practical cabinets, drawers, and shelves to keep your living room organized.",
  },
  {
    label: "Made to Fit",
    text: "Furniture planned according to your available wall and floor space.",
  },
  {
    label: "Complete Living Room Solutions",
    text: "From TV units and wall panels to storage cabinets and coffee tables.",
  },
];

const processSteps = [
  {
    number: "01",
    title: "Understand Your Requirements",
    text: "We discuss your furniture needs, preferred designs, living room layout, and budget.",
  },
  {
    number: "02",
    title: "Home Visit & Measurement",
    text: "Our team visits your home to understand the available space and take measurements.",
  },
  {
    number: "03",
    title: "Design & Planning",
    text: "We plan the furniture layout according to your living room size, interior style, and storage requirements.",
  },
  {
    number: "04",
    title: "Furniture Manufacturing",
    text: "After finalizing the design and details, we manufacture your customized living room furniture.",
  },
  {
    number: "05",
    title: "Installation",
    text: "The furniture is installed according to the finalized design and measurements.",
  },
];

const faqs = [
  {
    question: "Do you make customized living room furniture?",
    answer:
      "Yes, we manufacture customized living room furniture according to your room size, design preferences, and requirements.",
  },
  {
    question: "What types of living room furniture do you make?",
    answer:
      "We make TV units, wooden TV panels, storage cabinets, wall units, coffee tables, display units, and other customized furniture.",
  },
  {
    question: "Do you provide home measurement services?",
    answer:
      "Yes, we visit your home to understand your requirements and take measurements before planning the furniture.",
  },
  {
    question: "Can you make furniture for small living rooms?",
    answer:
      "Yes, we create space-saving furniture designs that help you make better use of your available space.",
  },
  {
    question: "Do you make modern TV units and wall panels?",
    answer:
      "Yes, we manufacture customized TV units, floating TV cabinets, wooden TV panels, and modern wall units.",
  },
  {
    question:
      "Do you provide living room furniture in Greater Noida, Noida, and Ghaziabad?",
    answer:
      "Yes, we provide customized living room furniture manufacturing services in Greater Noida, Noida, Ghaziabad, and nearby areas.",
  },
];

const locationServices = [
  {
    title: "Living Room Furniture in Greater Noida",
    text: "Looking for customized living room furniture in Greater Noida? We design and manufacture TV units, wall panels, storage cabinets, coffee tables, and complete living room furniture according to your home interiors.",
  },
  {
    title: "Living Room Furniture in Noida",
    text: "Get modern and customized living room furniture in Noida. We create stylish and practical furniture solutions according to your living room space and requirements.",
  },
  {
    title: "Living Room Furniture in Ghaziabad",
    text: "Planning to upgrade your living room? Get customized living room furniture in Ghaziabad, designed to match your style, comfort, and storage needs.",
  },
  {
    title: "Custom Living Room Furniture Manufacturer in Greater Noida",
    text: "Get made-to-order living room furniture manufactured according to your room measurements and design preferences.",
  },
  {
    title: "Affordable Living Room Furniture in Noida",
    text: "Explore customized living room furniture solutions in Noida that match your design preferences and budget.",
  },
  {
    title: "Living Room Furniture Maker in Ghaziabad",
    text: "Looking for a living room furniture maker in Ghaziabad? Get customized TV units, wall cabinets, coffee tables, and storage furniture made according to your requirements.",
  },
  {
    title: "Modern Living Room Furniture Design in Greater Noida",
    text: "Give your home a stylish appearance with modern living room furniture designs made according to your available space.",
  },
  {
    title: "Wooden Living Room Furniture in Noida",
    text: "Get customized wooden living room furniture, including TV units, wall panels, storage cabinets, and display units.",
  },
  {
    title: "Modern TV Unit Design in Ghaziabad",
    text: "Upgrade your entertainment area with a customized TV unit designed according to your wall size and interior preferences.",
  },
  {
    title: "Wooden TV Panel Design in Greater Noida",
    text: "Make your TV wall attractive with customized wooden TV panel designs and practical storage options.",
  },
  {
    title: "Living Room Wall Unit Design in Noida",
    text: "Get modern wall unit designs with shelves, cabinets, and display spaces for your living room.",
  },
  {
    title: "Space-Saving Living Room Furniture in Ghaziabad",
    text: "Make better use of your living room space with smart and functional furniture designs.",
  },
  {
    title: "Coffee Table Design in Greater Noida",
    text: "Complete your living room seating area with customized coffee tables and centre table designs.",
  },
  {
    title: "Complete Living Room Furniture Set in Noida",
    text: "Get a complete living room furniture setup, including TV units, wall panels, storage cabinets, and coffee tables.",
  },
  {
    title: "Contact Us for Custom Living Room Furniture",
    text: "Looking for customized living room furniture in Greater Noida, Noida, or Ghaziabad? Contact us to discuss your requirements and get furniture made for your home.",
  },
];

export default function LivingRoomFurniturePage() {
  return (
    <main>
      <section className={styles.pageHero}>
        <div className={styles.container}>
          <span className={styles.eyebrow}>Living room furniture</span>
          <h1>Living Room Furniture</h1>
          <p>
            Custom living room furniture designed and manufactured according to
            your space, lifestyle, and design preferences in Greater Noida,
            Noida, and Ghaziabad.
          </p>
        </div>
      </section>

      <section className={styles.section}>
        <div className={styles.container}>
          <div className={styles.detailGrid}>
            <div>
              <SectionHeading
                eyebrow="Stylish and functional"
                title="Make Your Living Room Beautiful with Modern & Custom Furniture Designs"
                description="Your living room is one of the most important spaces in your home. It is where you spend time with family, welcome guests, and relax after a busy day. The right furniture can make your living room more comfortable, stylish, and functional."
              />
              <p className={styles.bodyText}>
                At Royal Wood Work, we design and manufacture customized living
                room furniture according to your space, lifestyle, and design
                preferences. Whether you need a modern TV unit, stylish storage
                cabinets, a coffee table, or a complete living room furniture
                setup, we create furniture that perfectly matches your home
                interiors.
              </p>
              <p className={styles.bodyText}>
                We provide customized living room furniture solutions in Greater
                Noida, Noida, and Ghaziabad. Our team visits your home to
                understand your requirements, take measurements, and plan
                furniture according to your available space.
              </p>
            </div>

            <div className={styles.photoSingle}>
              <Image
                src="/images/hero.png"
                alt="Custom living room furniture and interior woodwork"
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
            title="Custom Living Room Furniture Design for Every Home"
            description="Every living room has a different layout and style. We create customized furniture that makes your space look attractive while providing practical storage and comfort."
          />
          <div className={styles.serviceGrid}>
            {livingRoomDesigns.map((design) => (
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
            eyebrow="Small homes"
            title="Space-Saving Living Room Furniture Ideas for Small Homes"
            description="Have a small living room? Smart furniture planning can help you make better use of your available space without making the room look crowded."
          />
          <p className={styles.bodyText}>
            We create practical furniture solutions for small and large living
            rooms. Our space-saving living room furniture options include:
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
            eyebrow="Why choose us"
            title="Why Choose Us for Custom Living Room Furniture?"
            description="Choosing the right furniture maker can make a big difference in your home interiors. We focus on creating furniture according to your space and requirements."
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

      <section className={styles.section}>
        <div className={styles.container}>
          <SectionHeading
            eyebrow="How we work"
            title="Our Living Room Furniture Making Process"
            description="We follow a simple process to create customized living room furniture according to your requirements."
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
            eyebrow="Budget friendly"
            title="Affordable Living Room Furniture Designs for Every Budget"
            description="Looking for stylish living room furniture within your budget? We create customized furniture according to your requirements, available space, and design preferences."
          />
          <p className={styles.bodyText}>
            Whether you need a simple TV unit, a modern wall panel, a stylish
            coffee table, or a complete living room furniture setup, we help you
            plan furniture that suits your home.
          </p>
        </div>
      </section>

      <section className={styles.section}>
        <div className={styles.container}>
          <SectionHeading
            eyebrow="FAQs"
            title="Frequently Asked Questions"
            description="Answers to common questions about custom living room furniture."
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
            eyebrow="Ready when you are"
            title="Get Customized Living Room Furniture for Your Home"
            description="Ready to give your living room a beautiful new look? Contact us for customized living room furniture designed according to your space, style, and lifestyle."
          />
          <p className={styles.bodyText}>
            From modern TV units and wooden wall panels to coffee tables and
            complete living room furniture solutions, we help turn your ideas
            into functional furniture for your home. Contact us today to discuss
            your living room furniture requirements.
          </p>
          <div className={styles.centerAction}>
            <Link href="/contact" className={styles.buttonPrimary}>
              Talk to us about your living room
            </Link>
          </div>
        </div>
      </section>

      <section className={styles.section}>
        <div className={styles.container}>
          <SectionHeading
            eyebrow="Areas we serve"
            title="Living Room Furniture Services in Greater Noida, Noida & Ghaziabad"
            description="Custom living room furniture design and manufacturing across Greater Noida, Noida, and Ghaziabad."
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
              Contact us for custom living room furniture
            </span>
            <h2>Make your living room beautiful.</h2>
            <p>
              Looking for customized living room furniture in Greater Noida,
              Noida, or Ghaziabad? Contact us to discuss your requirements and
              get furniture made for your home.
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
