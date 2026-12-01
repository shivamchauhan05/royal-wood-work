import Link from "next/link";
import GalleryGrid from "../components/GalleryGrid";
import styles from "../components/site.module.css";

export const metadata = {
  title: "Gallery",
  description:
    "A selection of handcrafted furniture, kitchens, doors and interiors by Royal Wood Work.",
};

export default function GalleryPage() {
  return (
    <main>
      <section className={styles.pageHero}>
        <div className={styles.container}>
          <span className={styles.eyebrow}>Our gallery</span>
          <h1>Work we are proud of</h1>
          <p>
            Every piece is made for a different home and a different story. Here
            are a few of our favourites.
          </p>
        </div>
      </section>

      <section className={styles.section}>
        <div className={styles.container}>
          <GalleryGrid />
          <p className={styles.galleryNote}>
            Looking for something you do not see here? Almost everything we make
            can be customised.
          </p>
          <div className={styles.centerAction}>
            <Link href="/contact" className={styles.textLink}>
              Ask for a custom piece <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </section>

      <section className={styles.container}>
        <div className={styles.ctaBanner}>
          <div>
            <span className={styles.eyebrow}>Your home next</span>
            <h2>Let us build something together.</h2>
            <p>Bring your measurements, your ideas or just a photograph.</p>
          </div>
          <Link href="/contact" className={styles.buttonLight}>
            Get in touch
          </Link>
        </div>
      </section>
    </main>
  );
}
