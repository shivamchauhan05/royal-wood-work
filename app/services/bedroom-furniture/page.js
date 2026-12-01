import Image from "next/image";
import Link from "next/link";
import SectionHeading from "@/app/components/SectionHeading";
import styles from "@/app/components/site.module.css";

export const metadata = {
  title: "Bedroom Furniture in Greater Noida, Noida & Ghaziabad",
  description:
    "Looking for custom bedroom furniture in Greater Noida, Noida or Ghaziabad? Get customized beds, wardrobes, dressing tables and complete bedroom furniture solutions.",
};

const bedroomDesigns = [
  {
    title: "Modern Bedroom Furniture Design",
    text: "Give your bedroom a fresh and stylish look with modern bedroom furniture. We design functional and attractive furniture that complements your room interiors.",
  },
  {
    title: "Custom Bed Design",
    text: "Get a bed designed according to your bedroom size and comfort requirements. Choose from modern, simple, wooden, and storage bed designs.",
  },
  {
    title: "Wooden Bed Design",
    text: "Add a warm and elegant touch to your bedroom with customized wooden bed designs made according to your preferred style and space.",
  },
  {
    title: "Wardrobe Design for Bedroom",
    text: "Make your bedroom more organized with customized wardrobes. We create sliding wardrobes, hinged wardrobes, modular wardrobes, and space-saving storage solutions.",
  },
  {
    title: "Bedside Table Design",
    text: "Complete your bedroom setup with stylish bedside tables. Get customized side tables with drawers and storage space according to your requirements.",
  },
  {
    title: "Dressing Table Design",
    text: "Create a beautiful and practical dressing area with customized dressing tables, mirrors, drawers, and storage cabinets.",
  },
  {
    title: "Bedroom Storage Furniture",
    text: "Make better use of your bedroom space with smart storage furniture, including cabinets, drawers, storage beds, and wall-mounted units.",
  },
  {
    title: "Complete Bedroom Furniture Set",
    text: "Get a coordinated bedroom furniture setup with a custom bed, wardrobe, bedside tables, dressing unit, and other furniture designed to match your interiors.",
  },
];

const spaceSavingIdeas = [
  "Storage beds with drawers",
  "Floor-to-ceiling wardrobes",
  "Sliding door wardrobes",
  "Compact bedside tables",
  "Wall-mounted storage cabinets",
  "Multi-purpose bedroom furniture",
  "Customized dressing units",
];

const whyChoose = [
  {
    label: "Customized Furniture",
    text: "Furniture designed according to your bedroom size and requirements.",
  },
  {
    label: "Home Measurement",
    text: "We visit your home to understand the space and take accurate measurements.",
  },
  {
    label: "Modern Designs",
    text: "Stylish furniture designs to match different bedroom interiors.",
  },
  {
    label: "Smart Storage",
    text: "Practical storage solutions for better space utilization.",
  },
  {
    label: "Made to Fit",
    text: "Furniture planned according to your available space.",
  },
  {
    label: "Complete Bedroom Solutions",
    text: "From beds and wardrobes to dressing tables and storage units.",
  },
];

const processSteps = [
  {
    number: "01",
    title: "Understand Your Requirements",
    text: "We discuss your furniture needs, preferred designs, storage requirements, and budget.",
  },
  {
    number: "02",
    title: "Home Visit & Measurement",
    text: "Our team visits your home to check the bedroom space and take measurements.",
  },
  {
    number: "03",
    title: "Design & Planning",
    text: "We plan the furniture layout according to your bedroom size, style, and requirements.",
  },
  {
    number: "04",
    title: "Furniture Manufacturing",
    text: "After finalizing the design and details, we manufacture your customized bedroom furniture.",
  },
  {
    number: "05",
    title: "Installation",
    text: "The furniture is installed according to the finalized plan and measurements.",
  },
];

const faqs = [
  {
    question: "Do you make customized bedroom furniture?",
    answer:
      "Yes, we manufacture customized bedroom furniture according to your room size, design preferences, and storage requirements.",
  },
  {
    question: "Do you provide home measurement services?",
    answer:
      "Yes, we visit your home to understand your requirements and take measurements before planning the furniture.",
  },
  {
    question: "What types of bedroom furniture do you make?",
    answer:
      "We make beds, wardrobes, bedside tables, dressing tables, storage cabinets, and complete bedroom furniture setups.",
  },
  {
    question: "Can you make bedroom furniture for small rooms?",
    answer:
      "Yes, we design space-saving bedroom furniture to make better use of available space.",
  },
  {
    question: "Do you make modern and wooden bedroom furniture?",
    answer:
      "Yes, we create different styles of bedroom furniture, including modern, contemporary, and wooden designs.",
  },
  {
    question:
      "Do you provide bedroom furniture in Greater Noida, Noida, and Ghaziabad?",
    answer:
      "Yes, we provide customized bedroom furniture manufacturing services in Greater Noida, Noida, Ghaziabad, and nearby areas.",
  },
];

const locationServices = [
  {
    title: "Bedroom Furniture in Greater Noida",
    text: "Looking for customized bedroom furniture in Greater Noida? We design and manufacture beds, wardrobes, dressing tables, and complete bedroom furniture according to your home interiors.",
  },
  {
    title: "Bedroom Furniture in Noida",
    text: "Get modern and customized bedroom furniture in Noida. We create stylish and practical furniture solutions according to your bedroom space and requirements.",
  },
  {
    title: "Bedroom Furniture in Ghaziabad",
    text: "Planning to upgrade your bedroom? Get customized bedroom furniture in Ghaziabad, designed to match your style, comfort, and storage needs.",
  },
  {
    title: "Custom Bedroom Furniture Manufacturer in Greater Noida",
    text: "Get made-to-order bedroom furniture manufactured according to your room measurements and design preferences.",
  },
  {
    title: "Affordable Bedroom Furniture in Noida",
    text: "Explore customized bedroom furniture solutions in Noida that match your design preferences and budget.",
  },
  {
    title: "Bedroom Furniture Maker in Ghaziabad",
    text: "Looking for a bedroom furniture maker in Ghaziabad? Get beds, wardrobes, side tables, and dressing units made according to your requirements.",
  },
  {
    title: "Modern Bedroom Furniture Design in Greater Noida",
    text: "Give your bedroom a stylish appearance with modern bedroom furniture designs made for your space.",
  },
  {
    title: "Wooden Bedroom Furniture in Noida",
    text: "Get customized wooden bedroom furniture, including beds, wardrobes, bedside tables, and storage cabinets.",
  },
  {
    title: "Custom Bed Design in Ghaziabad",
    text: "Get a customized bed designed according to your bedroom size, preferred style, and comfort requirements.",
  },
  {
    title: "Bedroom Wardrobe Design in Greater Noida",
    text: "Make your bedroom more organized with customized sliding, hinged, and modular wardrobe designs.",
  },
  {
    title: "Dressing Table Design in Noida",
    text: "Upgrade your bedroom with a customized dressing table designed with practical storage and a stylish look.",
  },
  {
    title: "Space-Saving Bedroom Furniture in Ghaziabad",
    text: "Make the most of your bedroom space with smart and functional furniture designs.",
  },
  {
    title: "Complete Bedroom Furniture Set in Greater Noida",
    text: "Get a complete bedroom furniture setup, including a bed, wardrobe, dressing table, and bedside tables.",
  },
  {
    title: "Contact Us for Custom Bedroom Furniture",
    text: "Looking for customized bedroom furniture in Greater Noida, Noida, or Ghaziabad? Contact us to discuss your requirements and get furniture made for your home.",
  },
];

export default function BedroomFurniturePage() {
  return (
    <main>
      <section className={styles.pageHero}>
        <div className={styles.container}>
          <span className={styles.eyebrow}>Bedroom furniture</span>
          <h1>Bedroom Furniture</h1>
          <p>
            Custom bedroom furniture designed and manufactured according to your
            space, needs, and personal preferences in Greater Noida, Noida, and
            Ghaziabad.
          </p>
        </div>
      </section>

      <section className={styles.section}>
        <div className={styles.container}>
          <div className={styles.detailGrid}>
            <div>
              <SectionHeading
                eyebrow="Comfort meets style"
                title="Make Your Bedroom Beautiful & Comfortable with Custom Bedroom Furniture"
                description="Your bedroom should be a place where comfort meets style. At Royal Wood Work, we design and manufacture customized bedroom furniture according to your space, needs, and personal preferences."
              />
              <p className={styles.bodyText}>
                Whether you want a modern bedroom setup, elegant wooden
                furniture, or smart storage solutions, we create furniture that
                makes your bedroom more beautiful and functional.
              </p>
              <p className={styles.bodyText}>
                We provide customized bedroom furniture solutions in Greater
                Noida, Noida, and Ghaziabad. Our team visits your home to
                understand your requirements, take measurements, and plan
                furniture that perfectly fits your bedroom.
              </p>
            </div>

            <div className={styles.photoGrid}>
              <div className={styles.photoFrame}>
                <Image
                  src="/images/bed-images.jpeg"
                  alt="Custom wooden bed made for a bedroom"
                  fill
                  unoptimized
                  sizes="(max-width: 760px) 50vw, 25vw"
                />
              </div>
              <div className={`${styles.photoFrame} ${styles.photoFrameTall}`}>
                <Image
                  src="/images/almirha.jpeg"
                  alt="Customized bedroom wardrobe and storage unit"
                  fill
                  unoptimized
                  sizes="(max-width: 760px) 50vw, 25vw"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className={styles.sectionAlt}>
        <div className={styles.container}>
          <SectionHeading
            eyebrow="Our services"
            title="Custom Bedroom Furniture Design for Every Home"
            description="Every bedroom has different space requirements and design preferences. We create customized furniture to match your bedroom interiors and lifestyle."
          />
          <div className={styles.serviceGrid}>
            {bedroomDesigns.map((design) => (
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
            eyebrow="Small bedrooms"
            title="Space-Saving Bedroom Furniture Ideas for Small Rooms"
            description="Have a small bedroom? The right furniture design can help you make the most of your available space. We create customized furniture solutions that provide storage without making your bedroom feel crowded."
          />
          <p className={styles.bodyText}>Our space-saving bedroom furniture options include:</p>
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
            title="Why Choose Us for Custom Bedroom Furniture?"
            description="Choosing the right furniture maker is important for creating a comfortable and well-organized bedroom."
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
            title="Our Bedroom Furniture Making Process"
            description="We follow a simple process to make customized bedroom furniture according to your requirements."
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
            title="Affordable Bedroom Furniture Designs for Every Budget"
            description="Looking for beautiful bedroom furniture within your budget? We create customized bedroom furniture according to your design preferences, space requirements, and budget."
          />
          <p className={styles.bodyText}>
            Whether you need a simple wooden bed, a modern wardrobe, a stylish
            dressing table, or a complete bedroom furniture setup, we help you
            plan furniture that suits your home.
          </p>
        </div>
      </section>

      <section className={styles.section}>
        <div className={styles.container}>
          <SectionHeading
            eyebrow="FAQs"
            title="Frequently Asked Questions"
            description="Answers to common questions about custom bedroom furniture."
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
            title="Get Customized Bedroom Furniture for Your Home"
            description="Ready to give your bedroom a beautiful new look? Contact us for customized bedroom furniture designed according to your space, comfort, and lifestyle."
          />
          <p className={styles.bodyText}>
            From modern beds and wardrobes to dressing tables and complete
            bedroom furniture solutions, we help turn your ideas into functional
            furniture for your home. Contact us today to discuss your bedroom
            furniture requirements.
          </p>
          <div className={styles.centerAction}>
            <Link href="/contact" className={styles.buttonPrimary}>
              Talk to us about your bedroom
            </Link>
          </div>
        </div>
      </section>

      <section className={styles.section}>
        <div className={styles.container}>
          <SectionHeading
            eyebrow="Areas we serve"
            title="Bedroom Furniture Services in Greater Noida, Noida & Ghaziabad"
            description="Custom bedroom furniture design and manufacturing across Greater Noida, Noida, and Ghaziabad."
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
              Contact us for custom bedroom furniture
            </span>
            <h2>Make your bedroom beautiful and comfortable.</h2>
            <p>
              Looking for customized bedroom furniture in Greater Noida, Noida,
              or Ghaziabad? Contact us to discuss your requirements and get
              furniture made for your home.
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
