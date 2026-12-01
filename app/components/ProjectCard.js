import Image from "next/image";
import styles from "./site.module.css";

export default function ProjectCard({ project }) {
  return (
    <article className={styles.projectCard}>
      <div className={styles.projectArt}>
        {project.image ? (
          <Image
            src={project.image}
            alt={project.title}
            fill
            unoptimized
            sizes="(max-width: 760px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className={styles.projectPhoto}
          />
        ) : (
          <>
            <span className={`${styles.projectArtFill} ${styles[project.art]}`} />
            <span className={styles.artGrain} />
            <span className={styles.artShape} />
          </>
        )}
      </div>
      <div className={styles.projectInfo}>
        <span className={styles.projectCategory}>{project.category}</span>
        <h3>{project.title}</h3>
      </div>
    </article>
  );
}
