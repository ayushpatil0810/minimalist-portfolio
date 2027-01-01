import Link from "next/link";
import Image from "next/image";
import { GlobeSimpleIcon } from "@phosphor-icons/react/dist/ssr";
import { icons, getIconContrastClass } from "@/config/icons";
import type { Project } from "@/config/projects";
import { GitHubMark } from "@/components/github-mark";
import { ProjectPreview } from "@/components/project-preview";
import styles from "./projects.module.css";

export function ProjectName({ project }: { project: Project }) {
  return (
    <>
      {project.name}
      {project.descriptor && (
        <span className={styles.descriptor}>&nbsp;·&nbsp;{project.descriptor}</span>
      )}
    </>
  );
}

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

export function ProjectLinks({ project, variant = "featured" }: {
  project: Project;
  variant?: "featured" | "archive" | "detail";
}) {
  return (
    <div className={variant === "detail" ? "action-group" : styles.links}>
      {project.liveUrl && (
        <a
          className="action-link"
          href={project.liveUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Live — ${project.name}`}
        >
          <GlobeSimpleIcon size={17} aria-hidden /> Live
        </a>
      )}
      {project.githubUrl && (
        <a
          className="action-link"
          href={project.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`GitHub — ${project.name}`}
        >
          <GitHubMark className="size-4" /> GitHub
        </a>
      )}
      {variant === "archive" && (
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
          <h2 id={project.slug}><ProjectName project={project} /></h2>
          <p>{project.description}</p>
        </div>
        <ProjectPreview project={project} />
      </Link>
      <ProjectLinks project={project} variant="archive" />
    </article>
  );
}
