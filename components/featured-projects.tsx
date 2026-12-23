import Link from "next/link";
import Image from "next/image";
import { projectsData } from "@/config/projects";
import { GitHubMark } from "@/components/github-mark";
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
                {project.name}
              </Link>
            </h3>
            <p>{project.description}</p>
            <div className={styles.destinations}>
              {project.liveUrl && (
                <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" aria-label={`Live site for ${project.name}`}>
                  Live site
                </a>
              )}
              {project.githubUrl && (
                <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" aria-label={`Source for ${project.name} on GitHub`}>
                  <GitHubMark /> Source
                </a>
              )}
            </div>
          </div>

          {project.image && (
            <div className={styles.preview} aria-hidden>
              {project.images?.[2] && (
                <Image src={project.images[2]} width={480} height={270} sizes="220px" alt="" />
              )}
              <Image src={project.image} width={480} height={270} sizes="(max-width: 600px) 80vw, 260px" alt="" />
            </div>
          )}
        </article>
      ))}
    </section>
  );
}
