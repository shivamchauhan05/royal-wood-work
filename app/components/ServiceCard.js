import Link from "next/link";
import styles from "./site.module.css";

const icons = {
  sofa: (
    <>
      <path d="M4 12v6h16v-6" />
      <path d="M4 12a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v3H4v-3Z" />
      <path d="M6 18v2M18 18v2" />
    </>
  ),
  kitchen: (
    <>
      <rect x="4" y="3" width="16" height="18" rx="1" />
      <path d="M4 9h16M12 9v12M8 6h.01M8 12v3M16 12v3" />
    </>
  ),
  door: (
    <>
      <rect x="6" y="3" width="12" height="18" rx="1" />
      <path d="M15 12h.01" />
      <path d="M9 7h6M9 17h6" />
    </>
  ),
  panel: (
    <>
      <rect x="3" y="4" width="18" height="16" rx="1" />
      <path d="M9 4v16M15 4v16M3 12h18" />
    </>
  ),
  polish: (
    <>
      <path d="M5 15c2-4 5-6 7-6s5 2 7 6" />
      <path d="M4 19h16M12 9V5M9 6l3-2 3 2" />
    </>
  ),
  decor: (
    <>
      <path d="M4 11h16v3a6 6 0 0 1-6 6h-4a6 6 0 0 1-6-6v-3Z" />
      <path d="M7 11V7a5 5 0 0 1 10 0v4" />
    </>
  ),
  wardrobe: (
    <>
      <rect x="4" y="3" width="16" height="18" rx="1" />
      <path d="M12 3v18M7 8h.01M17 8h.01" />
    </>
  ),
  bed: (
    <>
      <path d="M3 19v-7a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v7" />
      <path d="M3 15h18M3 19h18" />
      <path d="M7 10V7a1 1 0 0 1 1-1h3a1 1 0 0 1 1 1v3" />
    </>
  ),
  desk: (
    <>
      <path d="M3 8h18M4 8v11M20 8v11M4 14h16" />
      <path d="M9 8v6" />
    </>
  ),
  tv: (
    <>
      <rect x="3" y="4" width="18" height="12" rx="1" />
      <path d="M8 20h8M12 16v4" />
    </>
  ),
  install: (
    <>
      <path d="M14.5 6.5a4 4 0 0 0-5.6 5.6L4 17v3h3l4.9-4.9a4 4 0 0 0 5.6-5.6l-2.5 2.5-2-2 2.5-2.5Z" />
    </>
  ),
};

export default function ServiceCard({ service }) {
  return (
    <article id={service.slug} className={styles.serviceCard}>
      <span className={styles.serviceIcon} aria-hidden="true">
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          {icons[service.icon]}
        </svg>
      </span>
      <h3>{service.title}</h3>
      <p>{service.summary}</p>
      <ul className={styles.cardList}>
        {service.points.map((point) => (
          <li key={point}>{point}</li>
        ))}
      </ul>
      {service.href ? (
        <Link href={service.href} className={styles.cardLink}>
          Learn more <span aria-hidden="true">→</span>
        </Link>
      ) : null}
    </article>
  );
}
