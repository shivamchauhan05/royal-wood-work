"use client";

import { useState } from "react";
import Link from "next/link";
import { additionalServices, navLinks, services } from "@/app/data/site";
import styles from "./site.module.css";

export default function Header() {
  const [open, setOpen] = useState(false);
  const closeMenu = () => setOpen(false);

  return (
    <header className={styles.header}>
      <div className={`${styles.container} ${styles.headerInner}`}>
        <Link
          href="/"
          className={styles.brand}
          aria-label="Royal Wood Work home"
          onClick={closeMenu}
        >
          <span className={styles.brandMark} aria-hidden="true">
            <svg viewBox="0 0 32 32" fill="none">
              <path
                d="M6 26V6h9a6 6 0 0 1 0 12h-2l9 8"
                stroke="currentColor"
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M23 6v20"
                stroke="currentColor"
                strokeWidth="2.4"
                strokeLinecap="round"
              />
            </svg>
          </span>
          <span className={styles.brandText}>
            <strong>Royal Wood Work</strong>
            <small>Handcrafted since day one</small>
          </span>
        </Link>

        <nav className={styles.nav} aria-label="Main navigation">
          {navLinks.map((link) =>
            link.dropdown ? (
              <div key={link.href} className={styles.navItem}>
                <Link href={link.href} className={styles.navLink}>
                  {link.label}
                  <span className={styles.caret} aria-hidden="true">
                    ▾
                  </span>
                </Link>
                <div className={styles.dropdown}>
                  <div className={styles.dropdownGrid}>
                    {services.map((service) => (
                      <Link
                        key={service.slug}
                        href={service.href ?? `/services#${service.slug}`}
                        className={styles.dropdownLink}
                      >
                        {service.title}
                      </Link>
                    ))}
                  </div>
                  <div className={styles.dropdownExtra}>
                    <span className={styles.dropdownHeading}>
                      Additional services
                    </span>
                    <ul className={styles.dropdownPills}>
                      {additionalServices.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ) : (
              <Link key={link.href} href={link.href} className={styles.navLink}>
                {link.label}
              </Link>
            )
          )}
        </nav>

        <Link href="/contact" className={styles.buttonSmall} onClick={closeMenu}>
          Get a quote
        </Link>

        <button
          type="button"
          className={styles.menuToggle}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="mobile-navigation"
          onClick={() => setOpen((value) => !value)}
        >
          <span
            className={`${styles.menuIcon} ${open ? styles.menuIconOpen : ""}`}
            aria-hidden="true"
          >
            <span />
            <span />
            <span />
          </span>
        </button>
      </div>

      <div
        id="mobile-navigation"
        className={`${styles.mobileMenu} ${open ? styles.mobileMenuOpen : ""}`}
      >
        <nav className={styles.mobileNav} aria-label="Mobile navigation">
          {navLinks.map((link) =>
            link.dropdown ? (
              <details key={link.href} className={styles.mobileDetails}>
                <summary className={styles.mobileLink}>
                  {link.label}
                  <span className={styles.mobileCaret} aria-hidden="true">
                    ▾
                  </span>
                </summary>
                <div className={styles.mobileSub}>
                  <Link
                    href={link.href}
                    className={styles.mobileSubLink}
                    onClick={closeMenu}
                  >
                    All services
                  </Link>
                  {services.map((service) => (
                    <Link
                      key={service.slug}
                      href={service.href ?? `/services#${service.slug}`}
                      className={styles.mobileSubLink}
                      onClick={closeMenu}
                    >
                      {service.title}
                    </Link>
                  ))}
                </div>
              </details>
            ) : (
              <Link
                key={link.href}
                href={link.href}
                className={styles.mobileLink}
                onClick={closeMenu}
              >
                {link.label}
              </Link>
            )
          )}
          <Link href="/contact" className={styles.mobileCta} onClick={closeMenu}>
            Get a quote
          </Link>
        </nav>
      </div>
    </header>
  );
}
