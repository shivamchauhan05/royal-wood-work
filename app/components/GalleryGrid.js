"use client";

import { useState } from "react";
import { projectCategories, projects } from "@/app/data/site";
import ProjectCard from "./ProjectCard";
import styles from "./site.module.css";

export default function GalleryGrid() {
  const [active, setActive] = useState("All");
  const visible =
    active === "All"
      ? projects
      : projects.filter((project) => project.category === active);

  return (
    <div>
      <div className={styles.filters} aria-label="Filter projects">
        {projectCategories.map((category) => (
          <button
            key={category}
            type="button"
            className={`${styles.filterButton} ${
              active === category ? styles.filterActive : ""
            }`}
            onClick={() => setActive(category)}
          >
            {category}
          </button>
        ))}
      </div>

      <div className={styles.projectGrid}>
        {visible.map((project) => (
          <ProjectCard key={project.title} project={project} />
        ))}
      </div>
    </div>
  );
}
