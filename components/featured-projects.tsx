import Link from "next/link";
import { projectsData } from "@/config/projects";
import { ProjectPreview } from "@/components/project-preview";
import { ProjectLinks, ProjectName } from "@/components/project-row";
import styles from "./home.module.css";

export function FeaturedProjects() {
  return (
    <section aria-labelledby="selected-projects" className={styles.work}>
      <div className="section-heading">
        <h2 id="selected-projects">Selected work</h2>
        <Link href="/projects" className="section-link">
          All projects
        </Link>
      </div>

      {projectsData.filter((project) => project.featured).map((project) => (
        <article key={project.slug} className={styles.project}>
          <div>
            <h3>
              <Link href={`/projects/${project.slug}`}>
                <ProjectName project={project} />
              </Link>
            </h3>
            <p>{project.description}</p>
            <ProjectLinks project={project} />
          </div>

          <ProjectPreview
            project={project}
            className={styles.preview}
            sizes="(max-width: 496px) 85vw, 260px"
          />
        </article>
      ))}
    </section>
  );
}
