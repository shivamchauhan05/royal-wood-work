import Image from "next/image";
import Link from "next/link";
import SectionHeading from "@/app/components/SectionHeading";
import styles from "@/app/components/site.module.css";

export const metadata = {
  title: "Wardrobe Design in Greater Noida, Noida & Ghaziabad",
  description:
    "Customized wardrobe design and manufacturing services in Greater Noida, Noida and Ghaziabad. Sliding, hinged, walk-in, built-in, wooden and modular wardrobes.",
};

const modernWardrobes = [
  {
    title: "Sliding Wardrobe Design",
    text: "Sliding wardrobes are a great choice for modern bedrooms. Their sliding doors save space and provide a clean, stylish appearance. They are especially useful for bedrooms where opening traditional wardrobe doors may be difficult.",
  },
  {
    title: "Hinged Wardrobe Design",
    text: "Hinged wardrobes are a classic and practical storage option. They provide easy access to the entire wardrobe and can be customized with shelves, drawers, hanging sections, and storage compartments.",
  },
  {
    title: "Walk-In Wardrobe Design",
    text: "A walk-in wardrobe offers a dedicated storage area for clothes, shoes, accessories, and other personal belongings. It is a great option for spacious bedrooms and luxury home interiors.",
  },
  {
    title: "Built-In Wardrobe Design",
    text: "Built-in wardrobes are designed according to the available wall space. They create a seamless appearance and help maximize storage without taking up unnecessary room.",
  },
  {
    title: "Wooden Wardrobe Design",
    text: "Wooden wardrobes add a warm and elegant look to your bedroom. We manufacture customized wooden wardrobes in different designs, colours, finishes, and sizes.",
  },
  {
    title: "Floor-to-Ceiling Wardrobe Design",
    text: "Make the best use of vertical space with floor-to-ceiling wardrobes. These designs provide additional storage for clothes, luggage, blankets, and other household items.",
  },
  {
    title: "Corner Wardrobe Design",
    text: "Corner wardrobes are useful for bedrooms where space needs to be utilized efficiently. They help transform unused corners into practical storage areas.",
  },
  {
    title: "Mirror Wardrobe Design",
    text: "Mirror wardrobes combine storage and functionality while making your bedroom look more spacious and attractive. They are a popular choice for modern bedroom interiors.",
  },
];

const wardrobeServices = [
  {
    title: "Custom Bedroom Wardrobe",
    text: "Get a bedroom wardrobe designed according to your room size, clothing storage needs, and preferred interior style.",
  },
  {
    title: "Wardrobe with Drawers and Shelves",
    text: "Organize your clothes and accessories with customized drawers, shelves, hanging sections, and separate storage compartments.",
  },
  {
    title: "Modular Wardrobe Design",
    text: "Modular wardrobes offer flexible storage arrangements with different compartments, drawers, shelves, and hanging spaces.",
  },
  {
    title: "Wardrobe with Dressing Unit",
    text: "Combine your wardrobe with a customized dressing table to create a practical and stylish bedroom setup.",
  },
  {
    title: "Space-Saving Wardrobe Design",
    text: "Make your bedroom more organized with smart wardrobe designs that provide maximum storage without occupying unnecessary space.",
  },
  {
    title: "Kids' Bedroom Wardrobe Design",
    text: "We create customized wardrobes for children's bedrooms with practical shelves, drawers, and storage compartments.",
  },
  {
    title: "Luxury Wardrobe Interior Design",
    text: "Give your bedroom a premium appearance with stylish wardrobe finishes, modern layouts, attractive handles, and customized storage arrangements.",
  },
];

const whyChoose = [
  {
    label: "Customized Designs",
    text: "Wardrobes designed according to your bedroom size and requirements.",
  },
  {
    label: "Smart Storage",
    text: "Proper space for clothes, shoes, accessories, and other belongings.",
  },
  {
    label: "Quality Materials",
    text: "Selection of suitable materials and attractive finishes.",
  },
  {
    label: "Modern Styles",
    text: "Contemporary, traditional, and luxury wardrobe designs.",
  },
  {
    label: "Space Optimization",
    text: "Smart storage solutions for small and large bedrooms.",
  },
  {
    label: "Multiple Options",
    text: "Sliding, hinged, built-in, wooden, and modular wardrobes.",
  },
  {
    label: "Professional Manufacturing",
    text: "Attention to measurements, fitting, and finishing.",
  },
  {
    label: "Budget-Friendly Designs",
    text: "Wardrobe solutions according to your preferences and budget.",
  },
];

const processSteps = [
  {
    number: "01",
    title: "Understand Your Requirements",
    text: "We discuss your preferred wardrobe style, storage needs, bedroom layout, and budget.",
  },
  {
    number: "02",
    title: "Home Visit & Measurements",
    text: "Our team visits your home to understand the available space and take accurate measurements.",
  },
  {
    number: "03",
    title: "Wardrobe Design Selection",
    text: "We help you select suitable wardrobe designs, materials, colours, finishes, handles, and storage arrangements.",
  },
  {
    number: "04",
    title: "Custom Wardrobe Manufacturing",
    text: "After finalizing the design, we manufacture your wardrobe according to the approved measurements and specifications.",
  },
  {
    number: "05",
    title: "Wardrobe Fitting & Installation",
    text: "We arrange wardrobe fitting and installation at your home to complete your bedroom furniture project.",
  },
];

const faqs = [
  {
    question: "Which wardrobe design is best for a small bedroom?",
    answer:
      "Sliding wardrobes, built-in wardrobes, and floor-to-ceiling wardrobes are popular options for small bedrooms because they help utilize available space efficiently.",
  },
  {
    question: "Which is better, a sliding wardrobe or a hinged wardrobe?",
    answer:
      "Sliding wardrobes are useful for rooms with limited space, while hinged wardrobes provide easy access to the full storage area. The right choice depends on your bedroom layout and preferences.",
  },
  {
    question: "Can I customize my wardrobe according to my bedroom size?",
    answer:
      "Yes, we manufacture customized wardrobes according to your bedroom measurements, available space, and storage requirements.",
  },
  {
    question: "What materials are used for making wardrobes?",
    answer:
      "Wardrobes can be made using different materials such as plywood, MDF, and other suitable boards with different laminates and finishes. Material selection depends on your budget and requirements.",
  },
  {
    question: "Can I choose the colour and design of my wardrobe?",
    answer:
      "Yes, you can select your preferred colours, finishes, handles, door styles, and internal storage arrangements.",
  },
  {
    question: "Do you make wardrobes with dressing tables?",
    answer:
      "Yes, we can create customized wardrobe designs with attached or separate dressing units according to your bedroom space.",
  },
  {
    question: "Do you provide wardrobe manufacturing and installation?",
    answer:
      "Yes, we provide customized wardrobe manufacturing and arrange fitting and installation according to your project requirements.",
  },
  {
    question: "How can I get a quotation for a customized wardrobe?",
    answer:
      "You can contact us and share your bedroom measurements, preferred wardrobe design, and storage requirements to discuss your project and pricing.",
  },
];

const locationServices = [
  {
    title: "Best Wardrobe Design in Greater Noida",
    text: "Looking for the best wardrobe design in Greater Noida? We provide customized wardrobe designing and manufacturing services for apartments, villas, and independent houses. From modern sliding wardrobes to wooden bedroom wardrobes and smart storage solutions, we create designs according to your bedroom size, interior style, and requirements.",
  },
  {
    title: "Wardrobe Design in Noida",
    text: "Searching for modern wardrobe design in Noida? We offer customized bedroom wardrobe solutions, including sliding wardrobes, hinged wardrobes, built-in wardrobes, wooden wardrobes, and wardrobes with dressing units. Get a wardrobe designed according to your available space, storage needs, and preferred style.",
  },
  {
    title: "Wardrobe Design in Ghaziabad",
    text: "Want to upgrade your bedroom with a beautiful wardrobe in Ghaziabad? We provide customized wardrobe making services for homeowners looking for modern, functional, and space-saving storage solutions. Whether you need a small bedroom wardrobe, a luxury wardrobe, or a complete bedroom storage setup, we manufacture wardrobes according to your requirements.",
  },
  {
    title: "Custom Wardrobe Manufacturer in Greater Noida",
    text: "Looking for a reliable custom wardrobe manufacturer in Greater Noida? We manufacture customized bedroom wardrobes, sliding wardrobes, wooden wardrobes, and modular storage units according to your bedroom measurements and design preferences.",
  },
  {
    title: "Affordable Wardrobe Design in Noida",
    text: "Looking for an affordable wardrobe design in Noida? We provide customized wardrobe solutions according to your budget, preferred materials, bedroom size, and storage requirements.",
  },
  {
    title: "Wardrobe Maker in Ghaziabad",
    text: "Searching for an experienced wardrobe maker in Ghaziabad? We provide customized wardrobe making services with modern designs, functional storage compartments, attractive finishes, and proper fitting.",
  },
  {
    title: "Sliding Wardrobe Design in Greater Noida",
    text: "Get a modern sliding wardrobe design in Greater Noida with stylish doors, smart storage compartments, and space-saving features that make your bedroom more organized.",
  },
  {
    title: "Wooden Wardrobe Design in Noida",
    text: "We manufacture customized wooden wardrobe designs in Noida with attractive finishes, practical storage arrangements, and styles that complement your bedroom interiors.",
  },
  {
    title: "Modern Bedroom Wardrobe Design in Ghaziabad",
    text: "Upgrade your bedroom with modern wardrobe designs in Ghaziabad. Choose from sliding doors, hinged doors, built-in wardrobes, and customized storage options.",
  },
  {
    title: "Wardrobe for Small Bedroom in Greater Noida",
    text: "Looking for a wardrobe for a small bedroom in Greater Noida? We create space-saving wardrobe designs with smart shelves, drawers, and compact storage arrangements.",
  },
  {
    title: "Modular Wardrobe Design in Noida",
    text: "We offer modular wardrobe designs in Noida with customized compartments, shelves, hanging sections, drawers, and storage solutions according to your requirements.",
  },
  {
    title: "Luxury Wardrobe Design in Ghaziabad",
    text: "Give your bedroom a premium look with luxury wardrobe designs in Ghaziabad. We create customized wardrobes with modern finishes, stylish doors, and functional storage layouts.",
  },
];

export default function WardrobeDesignPage() {
  return (
    <main>
      <section className={styles.pageHero}>
        <div className={styles.container}>
          <span className={styles.eyebrow}>Wardrobe design</span>
          <h1>Wardrobe Design</h1>
          <p>
            Customized wardrobe design and manufacturing to make your bedroom
            more organized, spacious, and attractive.
          </p>
        </div>
      </section>

      <section className={styles.section}>
        <div className={styles.container}>
          <div className={styles.detailGrid}>
            <div>
              <SectionHeading
                eyebrow="Made to measure"
                title="Transform Your Bedroom with Beautiful & Modern Wardrobe Designs"
                description="A well-designed wardrobe makes your bedroom more organized, spacious, and attractive. A wardrobe is not just a place to store clothes; it is an important part of your bedroom interior."
              />
              <p className={styles.bodyText}>
                We provide customized wardrobe design and manufacturing services
                to create stylish, functional, and space-saving wardrobes
                according to your needs. Whether you are looking for a modern
                sliding wardrobe, a stylish wooden wardrobe, a built-in
                wardrobe, or a full-height wardrobe with smart storage, we
                create designs according to your bedroom size, interior style,
                and budget.
              </p>
              <p className={styles.bodyText}>
                Our team understands your requirements, visits your home for
                accurate measurements, helps you select suitable materials,
                colours, and finishes, and manufactures wardrobes according to
                your preferred design.
              </p>
            </div>

            <div className={styles.photoSingle}>
              <Image
                src="/images/almirha.jpeg"
                alt="Customized wooden wardrobe and almirah for a bedroom"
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
            eyebrow="Wardrobe styles"
            title="Modern Wardrobe Designs for Every Bedroom"
            description="Every bedroom has different storage requirements and available space. We offer a variety of modern wardrobe designs to make your bedroom look beautiful and organized."
          />
          <div className={styles.serviceGrid}>
            {modernWardrobes.map((wardrobe) => (
              <article key={wardrobe.title} className={styles.serviceCard}>
                <h3>{wardrobe.title}</h3>
                <p>{wardrobe.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.section}>
        <div className={styles.container}>
          <SectionHeading
            eyebrow="Our services"
            title="Our Customized Wardrobe Making Services"
            description="We provide customized wardrobe solutions according to your storage needs, bedroom layout, and personal preferences."
          />
          <div className={styles.serviceGrid}>
            {wardrobeServices.map((service) => (
              <article key={service.title} className={styles.serviceCard}>
                <h3>{service.title}</h3>
                <p>{service.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.sectionAlt}>
        <div className={styles.container}>
          <SectionHeading
            eyebrow="Small bedrooms"
            title="Best Wardrobe Designs for Small Bedrooms"
            description="If your bedroom has limited space, choosing the right wardrobe design can make a big difference."
          />
          <p className={styles.bodyText}>
            Sliding wardrobes, built-in wardrobes, corner wardrobes, and
            floor-to-ceiling wardrobes are useful options for smaller rooms. We
            focus on designing wardrobes that provide sufficient storage while
            keeping your bedroom comfortable and organized.
          </p>
          <p className={styles.bodyText}>
            Our space-saving wardrobe solutions help you utilize every available
            corner and wall area effectively.
          </p>
        </div>
      </section>

      <section className={styles.section}>
        <div className={styles.container}>
          <SectionHeading
            eyebrow="Why choose us"
            title="Why Choose Our Wardrobe Design Services?"
            description="Choosing the right wardrobe can improve your bedroom appearance and make everyday storage easier."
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
            title="Our Wardrobe Designing & Manufacturing Process"
            description="Five simple steps from the first discussion to the final installation."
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
            title="Affordable Wardrobe Designs for Your Home"
            description="Looking for an affordable wardrobe design without compromising on style and functionality? We offer customized wardrobe solutions according to your bedroom space, storage requirements, material choices, and budget."
          />
          <p className={styles.bodyText}>
            Whether you need a simple wardrobe for everyday use or a modern
            luxury wardrobe for your bedroom, we help you choose a design that
            matches your home interiors.
          </p>
          <p className={styles.bodyText}>
            Our goal is to create beautiful and practical wardrobes that keep
            your belongings organized and make your bedroom look more
            attractive.
          </p>
        </div>
      </section>

      <section className={styles.sectionAlt}>
        <div className={styles.container}>
          <SectionHeading
            eyebrow="FAQs"
            title="Frequently Asked Questions About Wardrobe Design"
            description="Helpful answers about wardrobe styles, materials, colours, and installation."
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
            title="Get Your Dream Wardrobe Designed Today!"
            description="Looking for a stylish, spacious, and customized wardrobe for your bedroom? Contact us today to discuss your requirements."
          />
          <p className={styles.bodyText}>
            Whether you need a modern sliding wardrobe, a wooden wardrobe, or a
            complete bedroom storage solution, we help you create a design that
            perfectly matches your space and lifestyle. Get in touch with our
            team and make your bedroom more organized with beautiful customized
            wardrobe designs.
          </p>
          <div className={styles.centerAction}>
            <Link href="/contact" className={styles.buttonPrimary}>
              Talk to us about your wardrobe
            </Link>
          </div>
        </div>
      </section>

      <section className={styles.sectionAlt}>
        <div className={styles.container}>
          <SectionHeading
            eyebrow="Areas we serve"
            title="Wardrobe Design Services in Different Locations"
            description="Custom wardrobe design and manufacturing across Greater Noida, Noida, and Ghaziabad."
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
              Contact us for custom wardrobe design
            </span>
            <h2>Bring your bedroom ideas to life.</h2>
            <p>
              Share your wardrobe requirements with us and let us help you create
              a beautiful, functional, and well-organized bedroom in Greater
              Noida, Noida, and Ghaziabad.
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
