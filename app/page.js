import Link from "next/link";
import { processSteps, projects, services, testimonials } from "@/app/data/site";
import SectionHeading from "./components/SectionHeading";
import ServiceCard from "./components/ServiceCard";
import ProjectCard from "./components/ProjectCard";
import styles from "./components/site.module.css";

export default function Home() {
  return (
    <main>
      <section className={styles.hero}>
        <div className={styles.heroBackground} aria-hidden="true" />
        <div className={styles.heroOverlay} aria-hidden="true" />
        <div className={`${styles.container} ${styles.heroContent}`}>
          <span className={styles.heroEyebrow}>Handcrafted wooden furniture</span>
          <h1 className={styles.heroTitle}>
            Wood that feels <em>like home.</em>
          </h1>
          <p className={styles.heroLead}>
            Furniture, kitchens and interiors made by hand, measured for your
            space and built to stay beautiful for years.
          </p>
          <div className={styles.heroActions}>
            <Link href="/gallery" className={styles.buttonPrimary}>
              See our work
            </Link>
            <Link href="/contact" className={styles.buttonSecondary}>
              Get a quote
            </Link>
          </div>
          <div className={styles.heroNote}>
            <span className={styles.stars} aria-hidden="true">
              ★★★★★
            </span>
            Trusted by families for thoughtful, lasting woodwork
          </div>
        </div>
      </section>

      <div className={styles.promiseStrip}>
        <div className={`${styles.container} ${styles.promiseGrid}`}>
          <span>Solid, seasoned timber</span>
          <span>Custom sizes and finishes</span>
          <span>Careful hand finishing</span>
          <span>Delivered and fitted</span>
        </div>
      </div>

      <section className={styles.section}>
        <div className={styles.container}>
          <SectionHeading
            eyebrow="What we make"
            title="Furniture with a purpose"
            description="From one special piece to a complete room, we build woodwork that fits the way you live."
          />
          <div className={styles.serviceGrid}>
            {services.slice(0, 3).map((service) => (
              <ServiceCard key={service.title} service={service} />
            ))}
          </div>
          <div className={styles.centerAction}>
            <Link href="/services" className={styles.textLink}>
              View all services <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </section>

      <section className={styles.sectionAlt}>
        <div className={styles.container}>
          <SectionHeading
            eyebrow="Selected work"
            title="Recent projects"
            description="A small look at the pieces we have recently made for happy homes."
          />
          <div className={styles.projectGrid}>
            {projects.slice(0, 3).map((project) => (
              <ProjectCard key={project.title} project={project} />
            ))}
          </div>
          <div className={styles.centerAction}>
            <Link href="/gallery" className={styles.textLink}>
              Browse the gallery <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </section>

      <section className={styles.section}>
        <div className={styles.container}>
          <SectionHeading
            eyebrow="Why Royal Wood Work"
            title="Good wood, honest work"
            description="A simple promise: beautiful materials, careful making and service that feels personal."
          />
          <div className={styles.reasonGrid}>
            <div className={styles.reason}>
              <span className={styles.reasonNumber}>01</span>
              <h3>Built for your home</h3>
              <p>
                We measure your space and design around it, so every piece feels
                like it belongs.
              </p>
            </div>
            <div className={styles.reason}>
              <span className={styles.reasonNumber}>02</span>
              <h3>Quality you can feel</h3>
              <p>
                Well-seasoned timber, strong joints and finishes chosen to age
                gracefully.
              </p>
            </div>
            <div className={styles.reason}>
              <span className={styles.reasonNumber}>03</span>
              <h3>Clear from start to finish</h3>
              <p>
                Honest quotations, regular updates and careful installation at
                your doorstep.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className={styles.sectionAlt}>
        <div className={styles.container}>
          <SectionHeading
            eyebrow="How we work"
            title="From idea to installation"
            description="Four simple steps, with you in the loop throughout. No surprises, no hidden costs."
          />
          <div className={styles.processGrid}>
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
            eyebrow="Kind words"
            title="Homes we have worked in"
            description="A few notes from families who trusted us with their spaces."
          />
          <div className={styles.testimonialGrid}>
            {testimonials.map((item) => (
              <figure key={item.name} className={styles.testimonial}>
                <span className={styles.stars} aria-hidden="true">
                  ★★★★★
                </span>
                <blockquote className={styles.testimonialText}>
                  &ldquo;{item.quote}&rdquo;
                </blockquote>
                <figcaption className={styles.testimonialPerson}>
                  <strong>{item.name}</strong>
                  <span>{item.meta}</span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.container}>
        <div className={styles.ctaBanner}>
          <div>
            <span className={styles.eyebrow}>Have something in mind?</span>
            <h2>Let&apos;s make it in wood.</h2>
            <p>Tell us your idea and we will help you shape it.</p>
          </div>
          <Link href="/contact" className={styles.buttonLight}>
            Start a project
          </Link>
        </div>
      </section>
    </main>
  );
}
