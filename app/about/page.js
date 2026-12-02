import Image from "next/image";
import Link from "next/link";
import SectionHeading from "@/app/components/SectionHeading";
import styles from "@/app/components/site.module.css";

export const metadata = {
  title: "About Us",
  description:
    "Learn about our customized furniture design and manufacturing services in Greater Noida, Noida and Ghaziabad. We create furniture for homes and offices.",
};

const services = [
  {
    title: "Modular Kitchen Design",
    text: "We manufacture customized modular kitchens according to your kitchen layout, storage requirements, and design preferences.",
  },
  {
    title: "Wardrobe Design",
    text: "Get customized sliding wardrobes, hinged wardrobes, modular wardrobes, and bedroom storage solutions.",
  },
  {
    title: "Bedroom Furniture",
    text: "We create customized beds, bedside tables, dressing tables, and complete bedroom furniture setups.",
  },
  {
    title: "Living Room Furniture",
    text: "We manufacture modern TV units, wooden TV panels, storage cabinets, wall units, and other living room furniture.",
  },
  {
    title: "Office Furniture",
    text: "Get customized office tables, workstations, reception desks, conference tables, and storage cabinets for your workplace.",
  },
  {
    title: "Custom Wooden Furniture",
    text: "We manufacture different types of wooden furniture according to your space, design ideas, and requirements.",
  },
];

const approach = [
  {
    title: "Customized Furniture for Every Space",
    text: "We believe furniture should be designed around your space rather than forcing your space to fit ready-made furniture.",
  },
  {
    title: "Home & Office Visits",
    text: "Our team visits your home or office to understand your requirements, check the available space, and take measurements.",
  },
  {
    title: "Furniture Made to Order",
    text: "We manufacture furniture according to the finalized design, measurements, and customer requirements.",
  },
  {
    title: "Modern & Functional Designs",
    text: "Our focus is on creating furniture that looks attractive and offers practical functionality and storage.",
  },
  {
    title: "Budget-Based Planning",
    text: "We discuss your requirements and budget to help plan suitable furniture solutions.",
  },
  {
    title: "Complete Furniture Solutions",
    text: "From a single wardrobe to a complete home or office furniture setup, we help you plan customized furniture for different spaces.",
  },
];

const processSteps = [
  {
    number: "01",
    title: "Understand Your Ideas",
    text: "We discuss your furniture requirements, preferred designs, space, and budget.",
  },
  {
    number: "02",
    title: "Home or Office Visit",
    text: "Our team visits your location to understand the available space and take measurements.",
  },
  {
    number: "03",
    title: "Design & Planning",
    text: "We plan your furniture according to your measurements, interior style, and storage requirements.",
  },
  {
    number: "04",
    title: "Manufacturing",
    text: "Once the design and details are finalized, we manufacture your customized furniture.",
  },
  {
    number: "05",
    title: "Installation",
    text: "Your furniture is installed according to the finalized plan and measurements.",
  },
];

const locations = [
  {
    title: "Furniture Manufacturer in Greater Noida",
    text: "Looking for customized furniture in Greater Noida? Get modular kitchens, wardrobes, bedroom furniture, living room furniture, and office furniture made according to your requirements.",
  },
  {
    title: "Furniture Manufacturer in Noida",
    text: "We provide customized furniture manufacturing services in Noida for homes, apartments, and offices.",
  },
  {
    title: "Furniture Manufacturer in Ghaziabad",
    text: "Get customized furniture solutions in Ghaziabad for kitchens, bedrooms, living rooms, and workplaces.",
  },
];

export default function AboutPage() {
  return (
    <main>
      <section className={styles.pageHero}>
        <div className={styles.container}>
          <span className={styles.eyebrow}>About us</span>
          <h1>About Us</h1>
          <p>
            Your trusted partner for custom furniture design and manufacturing
            in Greater Noida, Noida, and Ghaziabad.
          </p>
        </div>
      </section>

      <section className={styles.section}>
        <div className={styles.container}>
          <div className={styles.detailGrid}>
            <div>
              <SectionHeading
                eyebrow="Welcome"
                title="Your Trusted Partner for Custom Furniture Design & Manufacturing"
                description="Welcome to Royal Wood Work, your destination for customized furniture design and manufacturing. We believe that every home and office deserves furniture that perfectly matches its space, style, comfort, and everyday requirements."
              />
              <p className={styles.bodyText}>
                We specialize in manufacturing customized furniture for
                residential and commercial spaces. From modern modular kitchens
                and stylish wardrobes to bedroom furniture, living room
                furniture, and office furniture, we create furniture according
                to your ideas and requirements.
              </p>
              <p className={styles.bodyText}>
                Our approach is simple: understand your needs, visit your space,
                take accurate measurements, and manufacture furniture that fits
                your interiors. We proudly provide customized furniture
                manufacturing services in Greater Noida, Noida, Ghaziabad, and
                nearby areas.
              </p>
            </div>

            <div className={styles.photoSingle}>
              <Image
                src="/images/hero.png"
                alt="Custom furniture and interior woodwork by Royal Wood Work"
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
          <div className={styles.detailGrid}>
            <div>
              <SectionHeading
                eyebrow="Who we are"
                title="Who We Are"
                description="At Royal Wood Work, we focus on creating customized furniture rather than simply selling ready-made products."
              />
              <p className={styles.bodyText}>
                We understand that every customer has different preferences,
                room sizes, storage requirements, and budgets. That is why we
                plan and manufacture furniture according to individual needs.
              </p>
              <p className={styles.bodyText}>
                Whether you are designing a new home, upgrading your bedroom,
                renovating your kitchen, or setting up an office, we help you
                get furniture made according to your available space and
                preferred design. Our goal is to make furniture planning and
                manufacturing simple, convenient, and reliable for our
                customers.
              </p>
            </div>
            <div>
              <div className={`${styles.photoSingle} ${styles.ownerPhoto}`}>
                <Image
                  src="/images/kadir-image.jpeg"
                  alt="Kadir, owner of Royal Wood Work"
                  fill
                  unoptimized
                  sizes="(max-width: 760px) 100vw, 45vw"
                />
              </div>
              <p className={styles.ownerCaption}>
                <strong>Kadir</strong>
                <span>Owner, Royal Wood Work</span>
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className={styles.section}>
        <div className={styles.container}>
          <SectionHeading
            eyebrow="Our services"
            title="Our Furniture Manufacturing Services"
            description="We provide customized furniture solutions for different areas of your home and workplace."
          />
          <div className={styles.serviceGrid}>
            {services.map((service) => (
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
            eyebrow="Our approach"
            title="What Makes Our Approach Different?"
            description="A simple, practical way of making furniture that fits your space and your life."
          />
          <div className={styles.serviceGrid}>
            {approach.map((item) => (
              <article key={item.title} className={styles.serviceCard}>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.section}>
        <div className={styles.container}>
          <div className={styles.detailGrid}>
            <div className={styles.sectionHeading}>
              <span className={styles.eyebrow}>Our mission</span>
              <h2>Our Mission</h2>
              <p>
                Our mission is to make customized furniture accessible and
                convenient for homeowners and businesses. We aim to create
                furniture that combines practical functionality, attractive
                designs, and suitable space utilization while understanding
                every customer&apos;s individual requirements.
              </p>
            </div>
            <div className={styles.sectionHeading}>
              <span className={styles.eyebrow}>Our vision</span>
              <h2>Our Vision</h2>
              <p>
                Our vision is to become a trusted name in customized furniture
                design and manufacturing across Greater Noida, Noida,
                Ghaziabad, and nearby areas by focusing on customer
                requirements, thoughtful designs, and dependable service.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className={styles.sectionAlt}>
        <div className={styles.container}>
          <SectionHeading
            eyebrow="How we work"
            title="How We Work"
            description="We follow a simple and organized process to create furniture according to your requirements."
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
            eyebrow="Areas we serve"
            title="Our Service Locations"
            description="We provide customized furniture manufacturing services in the following areas."
          />
          <div className={styles.serviceGrid}>
            {locations.map((location) => (
              <article key={location.title} className={styles.serviceCard}>
                <h3>{location.title}</h3>
                <p>{location.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.sectionAlt}>
        <div className={styles.container}>
          <SectionHeading
            eyebrow="Let us build it"
            title="Let's Create Furniture That Feels Like Yours"
            description="Your home and workplace reflect your personality and lifestyle. The right furniture can make these spaces more comfortable, organized, and beautiful."
          />
          <p className={styles.bodyText}>
            At Royal Wood Work, we are here to turn your furniture ideas into
            customized solutions made according to your space and requirements.
            Whether you need a modular kitchen, a modern wardrobe, bedroom
            furniture, a stylish TV unit, or complete office furniture, let us
            plan something that suits your needs.
          </p>
          <p className={styles.bodyText}>
            Contact us today and take the first step towards customized
            furniture for your home or office.
          </p>
          <div className={styles.centerAction}>
            <Link href="/contact" className={styles.buttonPrimary}>
              Start your project
            </Link>
          </div>
        </div>
      </section>

      <section className={styles.container}>
        <div className={styles.ctaBanner}>
          <div>
            <span className={styles.eyebrow}>Furniture that feels like yours</span>
            <h2>Let us create it together.</h2>
            <p>
              Contact us today and take the first step towards customized
              furniture for your home or office.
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
