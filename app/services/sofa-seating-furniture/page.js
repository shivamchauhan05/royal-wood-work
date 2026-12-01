import Image from "next/image";
import Link from "next/link";
import SectionHeading from "@/app/components/SectionHeading";
import styles from "@/app/components/site.module.css";

export const metadata = {
  title: "Sofa & Seating Furniture in Greater Noida, Noida & Ghaziabad",
  description:
    "Looking for customized sofa and seating furniture in Greater Noida, Noida or Ghaziabad? Get modern sofas, L-shaped sofas, sectional sofas, sofa cum beds and office seating.",
  keywords: [
    "Sofa & Seating Furniture",
    "Custom Sofa",
    "Modern Sofa Design",
    "L-Shaped Sofa",
    "3-Seater Sofa",
    "2-Seater Sofa",
    "Sectional Sofa",
    "Sofa Cum Bed",
    "Accent Chairs",
    "Lounge Seating",
    "Office Sofa",
    "Reception Seating",
    "Custom Sofa Manufacturer",
    "Sofa Maker",
    "Small Living Room Sofa",
    "Customized Seating Furniture",
    "Sofa & Seating Furniture in Greater Noida",
    "Sofa & Seating Furniture in Noida",
    "Sofa & Seating Furniture in Ghaziabad",
  ],
};

const seatingServices = [
  {
    title: "Modern Sofa Design",
    text: "Give your living room a fresh look with modern sofa designs that complement your home interiors. Choose a design and seating arrangement according to your space and comfort preferences.",
  },
  {
    title: "L-Shaped Sofa",
    text: "L-shaped sofas are a practical choice for living rooms and corners. They provide comfortable seating while making good use of available space.",
  },
  {
    title: "3-Seater Sofa",
    text: "A 3-seater sofa is suitable for family living rooms and larger seating areas. We plan its size and design according to your room layout.",
  },
  {
    title: "2-Seater Sofa",
    text: "A 2-seater sofa works well in compact living rooms, bedrooms, apartments, and small sitting areas.",
  },
  {
    title: "Sectional Sofa",
    text: "Sectional sofas offer flexible seating arrangements for larger living spaces. Their layout can be planned according to the room size and seating requirements.",
  },
  {
    title: "Sofa Cum Bed",
    text: "A sofa cum bed can be a useful option when you need both seating and sleeping space, especially in compact homes and guest rooms.",
  },
  {
    title: "Accent Chairs & Lounge Seating",
    text: "Add extra seating and style to your home with accent chairs and lounge seating designed to complement your existing furniture.",
  },
  {
    title: "Office Sofa & Reception Seating",
    text: "Create a welcoming environment with customized sofas and seating furniture for office receptions, waiting areas, and meeting spaces.",
  },
];

const seatingRooms = [
  {
    title: "Living Room Sofa",
    text: "Create a comfortable place for family time and guests with a sofa designed around your living room layout.",
  },
  {
    title: "Bedroom Seating",
    text: "Add a small sofa, lounge chair, or comfortable seating option to your bedroom according to the available space.",
  },
  {
    title: "Balcony & Sitting Area Furniture",
    text: "Make better use of your balcony or small sitting area with suitable seating furniture planned for the available space.",
  },
  {
    title: "Office & Reception Seating",
    text: "Make your workplace more welcoming with practical seating solutions for visitors, employees, and waiting areas.",
  },
];

const smallHomeOptions = [
  "Compact 2-seater sofa designs",
  "Space-saving L-shaped sofas",
  "Small living room sofa designs",
  "Sofa cum bed options",
  "Corner seating arrangements",
  "Custom-sized sofas for apartments",
  "Seating furniture for small offices",
];

const whyChoose = [
  {
    label: "Furniture Made According to Your Space",
    text: "We plan sofa dimensions and seating arrangements according to your room measurements and requirements.",
  },
  {
    label: "Home & Office Visits",
    text: "We visit your location to understand your needs, check the available space, and take measurements.",
  },
  {
    label: "Customized Designs",
    text: "You can discuss your preferred sofa style, seating capacity, layout, and overall appearance.",
  },
  {
    label: "Practical & Comfortable Planning",
    text: "We consider room layout, movement space, seating needs, and everyday use while planning your furniture.",
  },
  {
    label: "Budget-Based Options",
    text: "We discuss your requirements and budget before planning a suitable furniture solution.",
  },
  {
    label: "Direct Furniture Manufacturing",
    text: "We manufacture furniture according to customer requirements rather than offering only ready-made options.",
  },
];

const processSteps = [
  {
    number: "01",
    title: "Understand Your Requirements",
    text: "We discuss the sofa design, seating capacity, preferred style, room layout, and budget.",
  },
  {
    number: "02",
    title: "Home or Office Visit",
    text: "We visit your location to understand the space and take the necessary measurements.",
  },
  {
    number: "03",
    title: "Design & Planning",
    text: "We plan the sofa size, seating arrangement, and overall design according to your requirements.",
  },
  {
    number: "04",
    title: "Furniture Manufacturing",
    text: "After finalizing the requirements, we manufacture your custom sofa or seating furniture.",
  },
  {
    number: "05",
    title: "Installation",
    text: "Once the furniture is ready, we coordinate its installation at your location.",
  },
];

const faqs = [
  {
    question: "Do you manufacture customized sofas?",
    answer:
      "Yes, we manufacture sofas according to your preferred design, room measurements, seating requirements, and budget.",
  },
  {
    question: "Do you provide home visits for sofa measurements?",
    answer:
      "Yes, we visit homes and offices to understand the available space and take measurements for customized furniture.",
  },
  {
    question: "Can I get an L-shaped sofa made according to my room size?",
    answer:
      "Yes, an L-shaped sofa can be planned according to your room dimensions and preferred seating arrangement.",
  },
  {
    question: "Do you make sofas for small living rooms?",
    answer:
      "Yes, we can plan compact sofa designs and space-saving seating arrangements for smaller rooms and apartments.",
  },
  {
    question: "Do you manufacture office sofas?",
    answer:
      "Yes, we manufacture customized seating furniture for office receptions, waiting areas, and other workspaces.",
  },
  {
    question: "Which areas do you serve?",
    answer:
      "We provide custom sofa and seating furniture services in Greater Noida, Noida, Ghaziabad, and nearby areas.",
  },
  {
    question: "Can I choose my preferred sofa design?",
    answer:
      "You can share your preferred design or reference images with us. We will discuss the requirements and plan the furniture accordingly.",
  },
];

const locationServices = [
  {
    title: "Sofa & Seating Furniture in Greater Noida",
    text: "Get customized sofas and seating furniture in Greater Noida, designed according to your living room size, seating needs, and interior style.",
  },
  {
    title: "Sofa & Seating Furniture in Noida",
    text: "We manufacture modern sofas and seating furniture in Noida for homes and apartments, planned around your available space and preferences.",
  },
  {
    title: "Sofa & Seating Furniture in Ghaziabad",
    text: "Upgrade your living space with customized sofa and seating furniture in Ghaziabad, made according to your room layout and comfort needs.",
  },
  {
    title: "Custom Sofa Manufacturer in Greater Noida",
    text: "Looking for a custom sofa manufacturer in Greater Noida? We design and manufacture sofas according to your measurements, design, and budget.",
  },
  {
    title: "Affordable Sofa Design in Noida",
    text: "Get affordable sofa designs in Noida planned according to your room size, seating requirements, and budget.",
  },
  {
    title: "Sofa Maker in Ghaziabad",
    text: "Searching for a sofa maker in Ghaziabad? Get customized sofas, sofa cum beds, and seating furniture made according to your requirements.",
  },
  {
    title: "Modern Sofa Design in Greater Noida",
    text: "Give your living room a fresh and stylish look with modern sofa designs in Greater Noida, planned for your space and interiors.",
  },
  {
    title: "L-Shaped Sofa Design in Noida",
    text: "Make use of corners and open spaces with a customized L-shaped sofa in Noida, designed according to your room dimensions.",
  },
  {
    title: "3-Seater Sofa Design in Ghaziabad",
    text: "Get a comfortable 3-seater sofa in Ghaziabad, planned according to your family seating needs and living room layout.",
  },
  {
    title: "2-Seater Sofa Design in Greater Noida",
    text: "A compact 2-seater sofa is ideal for small living rooms and apartments. We design it according to your available space in Greater Noida.",
  },
  {
    title: "Custom Sofa Set Manufacturer in Noida",
    text: "Get a complete custom sofa set in Noida with matching seating, planned according to your room size and interior style.",
  },
  {
    title: "Sectional Sofa Design in Ghaziabad",
    text: "Upgrade larger living spaces with a customized sectional sofa in Ghaziabad, planned for flexible seating and comfort.",
  },
  {
    title: "Sofa Cum Bed Design in Greater Noida",
    text: "Make the most of compact homes and guest rooms with a customized sofa cum bed in Greater Noida for both seating and sleeping.",
  },
  {
    title: "Office Sofa Manufacturer in Noida",
    text: "We manufacture customized office sofas and seating furniture in Noida for receptions, waiting areas, and meeting spaces.",
  },
  {
    title: "Reception Sofa Design in Ghaziabad",
    text: "Create a welcoming reception area in Ghaziabad with customized sofas and seating planned for your office space.",
  },
  {
    title: "Small Living Room Sofa Design in Greater Noida",
    text: "Get space-saving sofa designs in Greater Noida that keep small living rooms comfortable, functional, and uncluttered.",
  },
  {
    title: "Customized Seating Furniture in Noida",
    text: "We provide customized seating furniture in Noida, including sofas, lounge chairs, and seating planned for your space and needs.",
  },
  {
    title: "Contact Us for Custom Sofa & Seating Furniture",
    text: "Looking for custom sofa and seating furniture in Greater Noida, Noida, or Ghaziabad? Contact us to discuss your requirements and get furniture made for your space.",
  },
];

export default function SofaSeatingFurniturePage() {
  return (
    <main>
      <section className={styles.pageHero}>
        <div className={styles.container}>
          <span className={styles.eyebrow}>Sofa &amp; seating furniture</span>
          <h1>Sofa &amp; Seating Furniture</h1>
          <p>
            Custom sofas and seating furniture designed around your room size,
            interior style, and everyday comfort, made for homes and offices.
          </p>
        </div>
      </section>

      <section className={styles.section}>
        <div className={styles.container}>
          <div className={styles.detailGrid}>
            <div>
              <SectionHeading
                eyebrow="Made for your space"
                title="Custom Sofa & Seating Furniture Designed for Your Home"
                description="Make your living space more comfortable and stylish with customized sofa and seating furniture designed according to your room size, interior style, and daily needs."
              />
              <p className={styles.bodyText}>
                At Royal Wood Work, we manufacture custom sofa and seating
                furniture based on your requirements. Whether you need a modern
                sofa for your living room, an L-shaped sofa for a corner space,
                or comfortable seating for your office, we plan the furniture
                according to your available space and preferences.
              </p>
              <p className={styles.bodyText}>
                We visit your home or office to understand your requirements and
                take measurements before planning your furniture. Our goal is to
                create practical, comfortable, and attractive seating solutions
                for homes and workspaces in Greater Noida, Noida, and Ghaziabad.
              </p>
            </div>

            <div className={styles.photoSingle}>
              <Image
                src="/images/hero.png"
                alt="Customized sofa and seating furniture for a living room"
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
            title="Our Sofa & Seating Furniture Services"
            description="Different sofa styles and seating solutions designed to fit your room, comfort, and requirements."
          />
          <div className={styles.serviceGrid}>
            {seatingServices.map((service) => (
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
            title="Seating Furniture for Every Room"
            description="Comfortable seating planned around the space and purpose of each room."
          />
          <div className={styles.serviceGrid}>
            {seatingRooms.map((room) => (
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
            eyebrow="Small homes"
            title="Space-Saving Sofa Designs for Small Homes"
            description="If your living room or apartment has limited space, choosing the right sofa size and layout can make a big difference. The aim is to make your room comfortable and functional without making it feel overcrowded."
          />
          <p className={styles.bodyText}>
            We can plan seating furniture according to your available space,
            including:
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
            title="Why Choose Us for Custom Sofa & Seating Furniture?"
            description="We focus on furniture that fits your space, your comfort, and the way you live."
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
            title="Our Sofa Manufacturing Process"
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
            title="Affordable Custom Sofa Designs"
            description="A comfortable and attractive sofa does not always need an expensive design. The right size, layout, and design choices can help you plan seating furniture according to your budget."
          />
          <p className={styles.bodyText}>
            Whether you need a simple 2-seater sofa, a family-sized sofa set, an
            L-shaped sofa, or office seating, we can discuss suitable options
            based on your requirements.
          </p>
        </div>
      </section>

      <section className={styles.sectionAlt}>
        <div className={styles.container}>
          <SectionHeading
            eyebrow="FAQs"
            title="Frequently Asked Questions About Sofas"
            description="Answers to the questions we hear most often about custom sofa and seating furniture."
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
            title="Get Custom Sofa & Seating Furniture for Your Space"
            description="Looking for a sofa that fits your room perfectly? Contact Royal Wood Work to discuss your requirements for customized sofa and seating furniture."
          />
          <p className={styles.bodyText}>
            We visit your home or office, take measurements, and plan furniture
            according to your space, comfort, design preferences, and budget.
          </p>
          <div className={styles.centerAction}>
            <Link href="/contact" className={styles.buttonPrimary}>
              Discuss your sofa requirements
            </Link>
          </div>
        </div>
      </section>

      <section className={styles.sectionAlt}>
        <div className={styles.container}>
          <SectionHeading
            eyebrow="Areas we serve"
            title="Sofa & Seating Furniture Services in Greater Noida, Noida & Ghaziabad"
            description="Custom sofa and seating furniture design and manufacturing across Greater Noida, Noida, and Ghaziabad."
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
              Contact us for custom sofa & seating furniture
            </span>
            <h2>Let us plan your seating.</h2>
            <p>
              Share your requirements and we will plan customized sofa and
              seating furniture for your home or office in Greater Noida, Noida,
              or Ghaziabad.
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
