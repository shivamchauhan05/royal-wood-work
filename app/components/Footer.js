import Link from "next/link";
import { contact, navLinks } from "@/app/data/site";
import styles from "./site.module.css";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={`${styles.container} ${styles.footerGrid}`}>
        <div>
          <Link href="/" className={styles.brand}>
            <span className={styles.brandMark}>RW</span>
            <span className={styles.brandText}>
              <strong>Royal Wood Work</strong>
              <small>Made by hand, made to last</small>
            </span>
          </Link>
          <p className={styles.footerAbout}>
            Thoughtfully designed wooden furniture and interiors for homes that
            deserve warm, honest materials.
          </p>
        </div>

        <div className={styles.footerColumn}>
          <h3>Explore</h3>
          {navLinks.map((link) => (
            <Link key={link.href} href={link.href}>
              {link.label}
            </Link>
          ))}
        </div>

        <div className={styles.footerColumn}>
          <h3>Get in touch</h3>
          <a href={contact.phoneHref}>{contact.phone}</a>
          <a href={`mailto:${contact.email}`}>{contact.email}</a>
          <span>{contact.address}</span>
          <span>{contact.hours}</span>
        </div>
      </div>

      <div className={`${styles.container} ${styles.footerBottom}`}>
        <span>© Royal Wood Work. All rights reserved.</span>
        <span>Crafted with care, one piece at a time.</span>
      </div>
    </footer>
  );
}
