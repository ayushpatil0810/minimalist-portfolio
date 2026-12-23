import Link from "next/link";
import Image from "next/image";
import { icons, getIconContrastClass } from "@/config/icons";
import type { Project } from "@/config/projects";
import { GitHubMark } from "@/components/github-mark";
import { ProjectPreview } from "@/components/project-preview";
import styles from "./projects.module.css";

export function Technologies({ project, compact = false }: { project: Project; compact?: boolean }) {
  return (
    <ul className={compact ? styles.icons : styles.technologies}>
      {project.tech.map((tech) => (
        <li key={tech} title={compact ? tech : undefined}>
          {icons[tech] && (
            <Image
              src={icons[tech]}
              alt={compact ? tech : ""}
              width={16}
              height={16}
              className={`size-4 object-contain ${getIconContrastClass(tech)}`}
              unoptimized
            />
          )}
          {(!compact || !icons[tech]) && tech}
        </li>
      ))}
    </ul>
  );
}

export function ProjectLinks({ project, showIcons = false }: { project: Project; showIcons?: boolean }) {
  return (
    <div className={styles.links}>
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
      {showIcons && (
        <Link
          className={styles.techLink}
          href={`/projects/${project.slug}#tech-stack`}
          aria-label={`${project.name} is built with ${project.tech.join(", ")}`}
        >
          <Technologies project={project} compact />
        </Link>
      )}
    </div>
  );
}

export function ProjectRow({ project }: { project: Project }) {
  return (
    <article className={styles.row}>
      <Link href={`/projects/${project.slug}`} data-preview className={styles.rowLink} aria-labelledby={project.slug}>
        <div>
          <h2 id={project.slug}>{project.name}</h2>
          <p>{project.description}</p>
        </div>
        <ProjectPreview project={project} />
      </Link>
      <ProjectLinks project={project} showIcons />
    </article>
  );
}
