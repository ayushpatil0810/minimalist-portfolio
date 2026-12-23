"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { categories, type Category, type Project } from "@/config/projects";
import { ProjectRow } from "@/components/project-row";
import styles from "./projects.module.css";

const filters = ["All", ...categories] as const;

export function ProjectsView({ projects }: { projects: Project[] }) {
  const [filter, setFilter] = useState<Category | "All">("All");
  const reduced = useReducedMotion();
  const filtered = projects.filter((project) => filter === "All" || project.categories.includes(filter));

  return (
    <section aria-labelledby="archive" className={styles.archive}>
      <div className={styles.bar}>
        <h1 id="archive">Projects</h1>
        <span id="project-count" className={styles.meta} role="status">
          {filtered.length} {filtered.length === 1 ? "project" : "projects"}
        </span>
      </div>
      <div className={styles.filters} role="group" aria-label="Filter projects by category">
        {filters.map((category) => (
          <button
            key={category}
            type="button"
            aria-pressed={category === filter}
            aria-controls="project-results project-count"
            onClick={() => setFilter(category)}
          >
            {category}
            {category === filter && (
              <motion.span
                layoutId="current-filter"
                transition={reduced ? { duration: 0 } : { type: "spring", stiffness: 510, damping: 40 }}
              />
            )}
          </button>
        ))}
      </div>
      <div id="project-results" className={styles.results}>
        {filtered.map((project) => (
          <motion.div
            key={project.slug}
            layout={reduced ? false : "position"}
            transition={{ duration: 0.2, ease: [0.2, 0.8, 0.2, 1] }}
          >
            <ProjectRow project={project} />
          </motion.div>
        ))}
      </div>
    </section>
  );
}
