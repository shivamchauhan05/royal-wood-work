import Image from "next/image";
import Link from "next/link";
import SectionHeading from "@/app/components/SectionHeading";
import styles from "@/app/components/site.module.css";

export const metadata = {
  title: "Modular Kitchen Design in Greater Noida, Noida & Ghaziabad",
  description:
    "Customized modular kitchen design, manufacturing and installation services in Greater Noida, Noida and Ghaziabad. L-shaped, U-shaped, parallel, straight and island kitchens.",
};

const kitchenLayouts = [
  {
    title: "L-Shaped Modular Kitchen",
    text: "An L-shaped modular kitchen is a great choice for small and medium-sized homes. It provides comfortable cooking space, smart corner storage, and better movement inside the kitchen.",
  },
  {
    title: "U-Shaped Modular Kitchen",
    text: "A U-shaped kitchen is ideal for homeowners who need more storage and countertop space. It provides a convenient cooking area with cabinets on three sides.",
  },
  {
    title: "Parallel Modular Kitchen",
    text: "Looking for a practical kitchen design? A parallel modular kitchen offers two opposite countertops, making cooking, preparation, and storage more organized.",
  },
  {
    title: "Straight Modular Kitchen",
    text: "A straight modular kitchen is perfect for small apartments and compact homes. It uses a single wall for cabinets, appliances, and countertops.",
  },
  {
    title: "Island Modular Kitchen",
    text: "An island modular kitchen gives your home a premium and modern look. It provides additional countertop space and can also be used for food preparation or seating.",
  },
];

const kitchenServices = [
  {
    title: "Modern Kitchen Cabinets",
    text: "Get stylish and customized kitchen cabinets designed according to your kitchen size, storage requirements, and interior preferences.",
  },
  {
    title: "Kitchen Drawer & Storage Design",
    text: "Keep your kitchen organized with customized drawers, pull-out baskets, corner units, and smart storage solutions.",
  },
  {
    title: "Modular Kitchen Accessories",
    text: "Make everyday cooking easier with useful kitchen accessories such as bottle pull-outs, cutlery organizers, corner storage units, and utensil organizers.",
  },
  {
    title: "Customized Kitchen Furniture",
    text: "We design kitchen furniture according to your preferred style, colour, measurements, and requirements.",
  },
  {
    title: "Small Kitchen Design Ideas",
    text: "Make your small kitchen look spacious and organized with smart cabinet arrangements, compact storage units, and space-saving kitchen designs.",
  },
  {
    title: "Modern Kitchen Interior Design",
    text: "Give your kitchen a fresh and attractive appearance with modern cabinet finishes, stylish colours, functional layouts, and beautiful designs.",
  },
];

const whyChoose = [
  {
    label: "Customized Kitchen Designs",
    text: "Designs according to your kitchen space and personal preferences.",
  },
  {
    label: "Smart Storage Solutions",
    text: "Better organization for utensils, groceries, and appliances.",
  },
  {
    label: "Quality Materials",
    text: "Suitable materials and finishes for your kitchen cabinets.",
  },
  {
    label: "Modern Kitchen Styles",
    text: "Stylish designs that complement your home interiors.",
  },
  {
    label: "Space-Saving Designs",
    text: "Practical solutions for both small and large kitchens.",
  },
  {
    label: "Budget-Friendly Options",
    text: "Kitchen designs according to your requirements and budget.",
  },
  {
    label: "Professional Fitting",
    text: "Attention to measurements, cabinet alignment, and finishing.",
  },
];

const processSteps = [
  {
    number: "01",
    title: "Discuss Your Kitchen Requirements",
    text: "We understand your preferred kitchen style, storage needs, budget, and design ideas.",
  },
  {
    number: "02",
    title: "Home Visit & Kitchen Measurements",
    text: "Our team visits your home to check the kitchen area and take accurate measurements.",
  },
  {
    number: "03",
    title: "Choose Your Kitchen Design",
    text: "Select your preferred kitchen layout, cabinet colours, materials, finishes, and accessories.",
  },
  {
    number: "04",
    title: "Custom Kitchen Manufacturing",
    text: "We manufacture kitchen cabinets and other components according to your finalized design and measurements.",
  },
  {
    number: "05",
    title: "Modular Kitchen Fitting & Installation",
    text: "We arrange kitchen cabinet fitting and installation to complete your modular kitchen project.",
  },
];

const faqs = [
  {
    question: "Which modular kitchen design is best for a small home?",
    answer:
      "L-shaped and straight modular kitchen designs are popular choices for small homes because they make efficient use of available space.",
  },
  {
    question: "How much does a modular kitchen cost?",
    answer:
      "The cost of a modular kitchen depends on its size, layout, materials, cabinet finishes, accessories, and design requirements. Contact us to discuss your kitchen project and get a quotation.",
  },
  {
    question: "Can I customize my modular kitchen design?",
    answer:
      "Yes, you can choose your preferred kitchen layout, cabinet colours, materials, finishes, storage arrangements, and accessories.",
  },
  {
    question: "Which material is best for modular kitchen cabinets?",
    answer:
      "The suitable material depends on your budget, usage, moisture exposure, and design preferences. We can help you select an appropriate option for your kitchen.",
  },
  {
    question: "Do you make modular kitchens according to kitchen size?",
    answer:
      "Yes, we design and manufacture modular kitchens according to the available space and measurements of your kitchen.",
  },
  {
    question: "Can I choose my own kitchen cabinet colours?",
    answer:
      "Yes, you can select colours and finishes according to your kitchen interiors and personal preferences.",
  },
  {
    question: "Do you provide modular kitchen installation?",
    answer:
      "Yes, we arrange fitting and installation of customized modular kitchen cabinets and units according to your project requirements.",
  },
  {
    question: "Can you design a modular kitchen for a newly constructed home?",
    answer:
      "Yes, we provide customized modular kitchen solutions for new homes, apartments, villas, and independent houses.",
  },
];

const locationServices = [
  {
    title: "Best Modular Kitchen in Greater Noida",
    text: "Looking for the best modular kitchen in Greater Noida? We provide customized kitchen designs for apartments, villas, and independent houses. Whether you want a simple modular kitchen, modern kitchen cabinets, or a stylish L-shaped kitchen, we create solutions according to your home space and requirements.",
  },
  {
    title: "Modular Kitchen in Noida",
    text: "Searching for a beautiful modular kitchen in Noida? We offer customized kitchen designing and manufacturing services for homeowners who want modern, functional, and attractive kitchens. From kitchen cabinets and drawers to smart storage solutions, we design everything according to your preferences.",
  },
  {
    title: "Modular Kitchen in Ghaziabad",
    text: "Want to upgrade your kitchen in Ghaziabad? We provide modern modular kitchen solutions for homes of different sizes. Whether you need a compact kitchen, a spacious U-shaped kitchen, or a customized kitchen interior, we help you create a functional cooking space.",
  },
  {
    title: "Modular Kitchen Manufacturer in Greater Noida",
    text: "Looking for a reliable modular kitchen manufacturer in Greater Noida? We manufacture customized kitchen cabinets, drawers, storage units, and complete modular kitchen furniture according to your kitchen measurements and design preferences.",
  },
  {
    title: "Affordable Modular Kitchen in Noida",
    text: "Looking for an affordable modular kitchen in Noida? We provide customized kitchen designs according to your available space, preferred materials, storage requirements, and budget.",
  },
  {
    title: "Modular Kitchen Maker in Ghaziabad",
    text: "Searching for a modular kitchen maker in Ghaziabad? We provide customized kitchen making services with modern cabinet designs, functional layouts, attractive finishes, and smart storage solutions.",
  },
  {
    title: "L-Shaped Modular Kitchen Design in Greater Noida",
    text: "Get a modern L-shaped modular kitchen in Greater Noida with smart corner storage, stylish cabinets, and functional countertops designed according to your kitchen space.",
  },
  {
    title: "U-Shaped Modular Kitchen Design in Noida",
    text: "We provide customized U-shaped modular kitchen designs in Noida for homeowners who need more storage, comfortable working areas, and modern kitchen cabinets.",
  },
  {
    title: "Small Modular Kitchen Design in Ghaziabad",
    text: "Looking for small modular kitchen design ideas in Ghaziabad? We create space-saving kitchen designs with smart cabinets, compact storage units, and practical layouts for smaller homes.",
  },
  {
    title: "Modern Kitchen Cabinets in Greater Noida",
    text: "Upgrade your kitchen with modern kitchen cabinets in Greater Noida. We manufacture customized overhead cabinets, base cabinets, drawers, and storage units according to your kitchen requirements.",
  },
  {
    title: "Kitchen Interior Design in Noida",
    text: "Give your cooking space a fresh and stylish appearance with customized kitchen interior design in Noida. Choose modern cabinet colours, attractive finishes, smart storage, and functional kitchen layouts.",
  },
  {
    title: "Modular Kitchen Installation in Ghaziabad",
    text: "We arrange modular kitchen installation in Ghaziabad for customized kitchen cabinets and units, with attention to proper fitting, measurements, and finishing.",
  },
];

export default function ModularKitchenPage() {
  return (
    <main>
      <section className={styles.pageHero}>
        <div className={styles.container}>
          <span className={styles.eyebrow}>Modular kitchen</span>
          <h1>Modular Kitchen Design</h1>
          <p>
            Customized modular kitchen design, manufacturing and installation
            that makes everyday cooking easier and keeps everything organized.
          </p>
        </div>
      </section>

      <section className={styles.section}>
        <div className={styles.container}>
          <div className={styles.detailGrid}>
            <div>
              <SectionHeading
                eyebrow="Beautiful and practical"
                title="Make Your Dream Kitchen Beautiful with Modern Modular Kitchen Designs"
                description="We provide customized modular kitchen design and manufacturing services to help you create a kitchen that matches your lifestyle, available space, and personal preferences."
              />
              <p className={styles.bodyText}>
                A well-designed kitchen makes everyday cooking easier and keeps
                everything organized. Whether you want a modern modular kitchen
                for a new home or want to upgrade your existing kitchen, we
                create designs according to your needs and budget.
              </p>
              <p className={styles.bodyText}>
                From stylish kitchen cabinets and smart storage solutions to
                modern countertops and attractive finishes, we focus on making
                your kitchen both beautiful and practical.
              </p>
              <p className={styles.bodyText}>
                Our team visits your home, takes accurate measurements,
                understands your requirements, and helps you choose the right
                kitchen design, materials, colours, and finishes.
              </p>
            </div>

            <div className={styles.photoSingle}>
              <Image
                src="/images/kitchen-image.jpeg"
                alt="Modern customized modular kitchen with cabinets and countertops"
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
            eyebrow="Kitchen layouts"
            title="Modern Modular Kitchen Designs for Every Home"
            description="Every home has a different kitchen layout and space requirement. We offer customized kitchen designs to make the best use of your available space."
          />
          <div className={styles.serviceGrid}>
            {kitchenLayouts.map((layout) => (
              <article key={layout.title} className={styles.serviceCard}>
                <h3>{layout.title}</h3>
                <p>{layout.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.section}>
        <div className={styles.container}>
          <SectionHeading
            eyebrow="Our services"
            title="Our Modular Kitchen Making Services"
            description="Cabinets, storage, accessories and interiors, all designed to fit your kitchen."
          />
          <div className={styles.serviceGrid}>
            {kitchenServices.map((service) => (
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
            eyebrow="Why choose us"
            title="Why Choose Our Modular Kitchen Design Services?"
            description="Choosing the right modular kitchen can make a big difference in your daily routine. We focus on creating kitchens that are attractive, comfortable, and practical."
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
            title="Our Modular Kitchen Designing & Installation Process"
            description="Five clear steps from the first discussion to the final installation."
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
            title="Affordable Modular Kitchen Designs for Your Home"
            description="Looking for an affordable modular kitchen without compromising on style and functionality? We help you plan a kitchen according to your available space and budget."
          />
          <p className={styles.bodyText}>
            Whether you prefer a simple modular kitchen, a modern kitchen with
            smart storage, or a premium-looking kitchen interior, we offer
            customized solutions according to your preferences.
          </p>
          <p className={styles.bodyText}>
            Our goal is to create a kitchen where everything has its proper
            place and everyday cooking becomes more comfortable.
          </p>
        </div>
      </section>

      <section className={styles.section}>
        <div className={styles.container}>
          <SectionHeading
            eyebrow="FAQs"
            title="Frequently Asked Questions About Modular Kitchens"
            description="Helpful answers about kitchen layouts, materials, colours, cost and installation."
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
            title="Get Your Dream Modular Kitchen Designed Today!"
            description="Ready to give your kitchen a beautiful new look? Let us help you create a modern, functional, and customized kitchen that makes everyday cooking easier."
          />
          <p className={styles.bodyText}>
            Contact us today to discuss your kitchen requirements, preferred
            designs, and budget. We provide customized modular kitchen design
            and manufacturing services to help turn your dream kitchen into
            reality.
          </p>
          <div className={styles.centerAction}>
            <Link href="/contact" className={styles.buttonPrimary}>
              Talk to us about your kitchen
            </Link>
          </div>
        </div>
      </section>

      <section className={styles.section}>
        <div className={styles.container}>
          <SectionHeading
            eyebrow="Areas we serve"
            title="Modular Kitchen Design Services in Different Locations"
            description="Customized modular kitchen design, manufacturing and installation across Greater Noida, Noida, and Ghaziabad."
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
              Contact us for your dream modular kitchen
            </span>
            <h2>Let us build your dream kitchen.</h2>
            <p>
              Planning a new kitchen or upgrading your existing one? Contact us
              today for customized modular kitchen design and manufacturing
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
