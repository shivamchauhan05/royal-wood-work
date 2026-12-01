import Image from "next/image";
import Link from "next/link";
import SectionHeading from "@/app/components/SectionHeading";
import styles from "@/app/components/site.module.css";

export const metadata = {
  title: "Custom Furniture Design in Greater Noida, Noida & Ghaziabad",
  description:
    "Professional custom furniture design and manufacturing services in Greater Noida, Noida and Ghaziabad. Customized beds, wardrobes, modular kitchens, TV units, office and storage furniture.",
};

const furnitureServices = [
  {
    title: "Customized Bedroom Furniture",
    text: "Give your bedroom a beautiful and comfortable look with customized beds, bedside tables, dressing tables, and bedroom storage furniture designed according to your space.",
  },
  {
    title: "Modern Wardrobe Design",
    text: "We design and manufacture sliding wardrobes, hinged wardrobes, customized almirahs, and modern storage solutions that combine style and functionality.",
  },
  {
    title: "Modular Kitchen Design",
    text: "Make your kitchen more attractive and organized with customized modular kitchen cabinets, storage units, drawers, and modern kitchen furniture.",
  },
  {
    title: "Custom TV Unit Design",
    text: "Upgrade your living room with modern TV units, wooden TV panels, wall-mounted cabinets, and customized entertainment units.",
  },
  {
    title: "Living Room Furniture",
    text: "We create customized living room furniture, including sofa units, center tables, wall panels, display units, and storage cabinets.",
  },
  {
    title: "Custom Wooden Furniture",
    text: "Get customized wooden beds, tables, cabinets, shelves, and other furniture manufactured according to your preferred design and measurements.",
  },
  {
    title: "Office Furniture Design",
    text: "We manufacture customized office tables, workstations, storage cabinets, computer tables, and other furniture for professional spaces.",
  },
  {
    title: "Customized Storage Solutions",
    text: "Make better use of your available space with customized storage cabinets, wall shelves, drawers, and smart furniture designs.",
  },
];

const whyChoose = [
  {
    label: "Personalized Designs",
    text: "Furniture designed according to your ideas and preferences.",
  },
  {
    label: "Home Measurement",
    text: "Home visits to understand your space and take accurate measurements.",
  },
  {
    label: "Quality Materials",
    text: "Focus on suitable materials and attractive finishes.",
  },
  {
    label: "Modern Designs",
    text: "Contemporary, traditional, and minimal furniture styles.",
  },
  {
    label: "Space Optimization",
    text: "Smart furniture solutions for small and large spaces.",
  },
  {
    label: "Budget-Friendly Options",
    text: "Furniture designs according to your budget.",
  },
  {
    label: "Professional Manufacturing",
    text: "Attention to design, finishing, and fitting.",
  },
];

const processSteps = [
  {
    number: "01",
    title: "Discuss Your Requirements",
    text: "We understand your furniture ideas, preferred style, budget, and expectations.",
  },
  {
    number: "02",
    title: "Home Visit & Measurements",
    text: "Our team visits your home to check the available space and take the required measurements.",
  },
  {
    number: "03",
    title: "Design & Material Selection",
    text: "We help you select suitable furniture designs, materials, colours, and finishes.",
  },
  {
    number: "04",
    title: "Furniture Manufacturing",
    text: "After finalizing the design, we manufacture your furniture according to the approved measurements and specifications.",
  },
  {
    number: "05",
    title: "Furniture Fitting & Installation",
    text: "We arrange furniture fitting and installation at your location to complete your furniture project.",
  },
];

const faqs = [
  {
    question: "Can I get furniture made according to my own design?",
    answer:
      "Yes, we manufacture customized furniture according to your preferred designs, measurements, materials, and requirements.",
  },
  {
    question: "Do you provide home visits for measurements?",
    answer:
      "Yes, our team can visit your home to understand your requirements and take measurements before starting the furniture work.",
  },
  {
    question: "What types of furniture do you manufacture?",
    answer:
      "We manufacture beds, wardrobes, modular kitchens, TV units, office furniture, study tables, wooden cabinets, and other customized furniture.",
  },
  {
    question: "Can I choose the material, colour, and finishing?",
    answer:
      "Yes, you can select your preferred materials, colours, finishes, and furniture designs according to your requirements and budget.",
  },
  {
    question: "Do you make furniture for complete homes?",
    answer:
      "Yes, we provide customized furniture solutions for bedrooms, kitchens, living rooms, offices, and other areas of your home.",
  },
  {
    question: "How can I get a quote for custom furniture?",
    answer:
      "You can contact us and share your furniture requirements, preferred designs, and measurements to discuss your project and pricing.",
  },
];

const locationHighlights = [
  {
    title: "Custom Furniture Design in Greater Noida",
    paragraphs: [
      "Looking for the best Custom Furniture Design in Greater Noida? We provide customized furniture designing and manufacturing services for apartments, villas, independent houses, and residential properties. From modern wardrobes and customized beds to modular kitchens and TV units, we create furniture according to your space, design preferences, and requirements.",
    ],
  },
  {
    title: "Custom Furniture Design in Noida",
    paragraphs: [
      "Searching for Customized Furniture in Noida? We offer personalized home furniture solutions, including bedroom furniture, modular kitchen cabinets, wooden furniture, modern TV units, and customized storage solutions. Get furniture designed according to your home interiors, available space, and preferred style.",
    ],
  },
  {
    title: "Custom Furniture Design in Ghaziabad",
    paragraphs: [
      "Need professional Custom Furniture Making Services in Ghaziabad? We provide customized furniture solutions for homeowners looking for stylish, functional, and space-efficient furniture. Whether you need customized wardrobes, beds, modular kitchens, living room furniture, or complete home furniture, we manufacture furniture according to your requirements.",
    ],
  },
  {
    title: "Custom Furniture Manufacturer in Greater Noida",
    paragraphs: [
      "Looking for a reliable custom furniture manufacturer in Greater Noida? We provide customized furniture manufacturing services for apartments, villas, independent houses, and residential properties.",
      "We manufacture stylish and functional furniture according to your preferred design, material, measurements, and requirements.",
    ],
  },
  {
    title: "Customized Furniture in Noida",
    paragraphs: [
      "We offer customized furniture in Noida for customers who want unique and modern furniture for their homes. Whether you need bedroom furniture, modular kitchen cabinets, wardrobes, TV units, or living room furniture, we create personalized solutions for your space.",
    ],
  },
  {
    title: "Custom Furniture Maker in Ghaziabad",
    paragraphs: [
      "Searching for an experienced custom furniture maker in Ghaziabad? We provide customized furniture making services for different areas of your home. Our focus is on attractive designs, proper finishing, quality materials, and functional furniture solutions.",
    ],
  },
];

const locationServices = [
  {
    title: "Customized Bedroom Furniture Design",
    text: "We design and manufacture customized beds, bedside tables, dressing tables, and complete bedroom furniture according to your requirements.",
  },
  {
    title: "Modern Wardrobe Design in Greater Noida",
    text: "Get modern sliding wardrobes, hinged wardrobes, customized almirahs, and smart storage solutions designed according to your bedroom space.",
  },
  {
    title: "Modular Kitchen Design in Noida",
    text: "We provide customized modular kitchen cabinets and modern kitchen furniture designed according to your kitchen layout and preferences.",
  },
  {
    title: "Custom TV Unit Design in Ghaziabad",
    text: "Upgrade your living room with modern TV units, wooden TV panels, entertainment cabinets, and customized wall-mounted designs.",
  },
  {
    title: "Custom Wooden Furniture in Greater Noida",
    text: "We manufacture customized wooden furniture, including beds, tables, cabinets, shelves, and other furniture according to your preferred style.",
  },
  {
    title: "Living Room Furniture Design in Noida",
    text: "Make your living room more attractive with customized sofa units, center tables, wall panels, and stylish storage furniture.",
  },
  {
    title: "Office Furniture Manufacturer in Ghaziabad",
    text: "We provide customized office furniture, workstations, office tables, storage cabinets, and other furniture according to your workspace requirements.",
  },
  {
    title: "Customized Storage Furniture Design",
    text: "Make the best use of your available space with customized storage cabinets, shelves, drawers, and smart furniture solutions.",
  },
];

export default function CustomFurnitureDesignPage() {
  return (
    <main>
      <section className={styles.pageHero}>
        <div className={styles.container}>
          <span className={styles.eyebrow}>Custom furniture design</span>
          <h1>Custom Furniture Design</h1>
          <p>
            Transform your home with beautiful custom furniture designed and
            manufactured according to your lifestyle, available space, and
            personal preferences.
          </p>
        </div>
      </section>

      <section className={styles.section}>
        <div className={styles.container}>
          <div className={styles.detailGrid}>
            <div>
              <SectionHeading
                eyebrow="Made for your home"
                title="Transform Your Home with Beautiful Custom Furniture"
                description="Furniture plays an important role in making your home comfortable, stylish, and functional. Every home has different space requirements and interior preferences, which is why customized furniture is a great choice."
              />
              <p className={styles.bodyText}>
                We provide professional custom furniture design and
                manufacturing services to create furniture according to your
                lifestyle, available space, and personal preferences. Whether
                you want a modern bedroom setup, stylish wardrobe, modular
                kitchen, elegant TV unit, or complete home furniture, we create
                personalized furniture solutions according to your requirements.
              </p>
              <p className={styles.bodyText}>
                Our team understands your ideas, visits your home for
                measurements, helps you select suitable designs and materials,
                and manufactures furniture according to your preferred style and
                budget.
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
                  alt="Customized wooden almirah and storage unit"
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
            title="Our Custom Furniture Design Services"
            description="We offer a wide range of customized furniture solutions for residential and commercial spaces."
          />
          <div className={styles.serviceGrid}>
            {furnitureServices.map((service) => (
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
            eyebrow="Why choose us"
            title="Why Choose Our Custom Furniture Services?"
            description="Choosing customized furniture gives you the freedom to design furniture according to your exact requirements."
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
            title="Our Furniture Designing & Manufacturing Process"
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
            eyebrow="For every home"
            title="Customized Furniture for Every Home"
            description="Every home deserves furniture that matches its personality and interior design."
          />
          <p className={styles.bodyText}>
            Our customized furniture solutions help you create a beautiful
            living environment while making the best use of your available
            space. From a single customized wardrobe to complete home furniture,
            we focus on creating furniture that combines comfort, functionality,
            attractive designs, and quality workmanship.
          </p>
        </div>
      </section>

      <section className={styles.sectionAlt}>
        <div className={styles.container}>
          <SectionHeading
            eyebrow="FAQs"
            title="Frequently Asked Questions About Custom Furniture"
            description="Answers to the questions we hear most often about custom furniture."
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
            title="Get Custom Furniture Designed for Your Home"
            description="Looking for furniture that perfectly matches your home interiors and lifestyle? Contact us today to discuss your requirements."
          />
          <p className={styles.bodyText}>
            From modern furniture designs to practical storage solutions, we
            help turn your ideas into beautiful customized furniture. Get in
            touch with our team and start planning your dream furniture today!
          </p>
          <div className={styles.centerAction}>
            <Link href="/contact" className={styles.buttonPrimary}>
              Talk to us about your furniture
            </Link>
          </div>
        </div>
      </section>

      <section className={styles.sectionAlt}>
        <div className={styles.container}>
          <SectionHeading
            eyebrow="Areas we serve"
            title="Our Custom Furniture Services in Different Locations"
            description="Custom furniture design and manufacturing across Greater Noida, Noida, and Ghaziabad."
          />
          <div className={styles.serviceGrid}>
            {locationHighlights.map((location) => (
              <article key={location.title} className={styles.serviceCard}>
                <h2>{location.title}</h2>
                {location.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.section}>
        <div className={styles.container}>
          <SectionHeading
            eyebrow="More services"
            title="Our Custom Furniture Making Services"
            description="Location-specific furniture services for your home."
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
              Contact us for custom furniture design
            </span>
            <h2>Bring your furniture ideas to life.</h2>
            <p>
              Contact us today for custom furniture designing and manufacturing
              services in Greater Noida, Noida, and Ghaziabad.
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
