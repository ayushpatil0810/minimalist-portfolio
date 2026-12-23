import Image from "next/image";
import { FireIcon } from "@phosphor-icons/react/dist/ssr";
import type { Project } from "@/config/projects";
import { GitHubMark } from "@/components/github-mark";
import { Monogram } from "@/components/monogram";
import styles from "./project-preview.module.css";

function Miniature({ slug }: Pick<Project, "slug">) {
  switch (slug) {
    case "flux-ai-research-workspace":
      return (
        <span className={styles.deck}>
          <span />
          <span />
          <svg viewBox="0 0 120 78" fill="none">
            <path d="M25 37H48C62 37 58 16 74 16H98M48 37H96M48 37C68 37 57 59 77 59H91"
              stroke="#9bb4de" strokeWidth="2.5" />
            <g strokeWidth="8" strokeLinecap="round">
              <path stroke="#356eea" d="M16 37h24"/>
              <path stroke="#53bf9d" d="M76 16h25"/>
              <path stroke="#f7ae57" d="M76 37h18"/>
              <path stroke="#9480ff" d="M76 59h29"/>
            </g>
          </svg>
        </span>
      );
    case "attendly":
      return (
        <span className={styles.appIcon}>
          <Image src="/projects/attendly/icon.png" width={512} height={512} sizes="104px" alt="" />
        </span>
      );
    case "url-shortener":
      return (
        <svg className={styles.chain} viewBox="0 0 180 110" fill="none">
          <defs>
            <linearGradient id="chrome" x1="0" y1="0" x2="0.2" y2="1">
              <stop stopColor="#737982"/><stop offset=".28" stopColor="#e3e6ec"/>
              <stop offset=".52" stopColor="#8d95a0"/><stop offset=".84" stopColor="#c5c9d1"/>
              <stop offset="1" stopColor="#777c85"/>
            </linearGradient>
          </defs>
          <g transform="rotate(-24 90 55)" strokeWidth="13">
            <rect x="19" y="31" width="84" height="48" rx="24" stroke="url(#chrome)" />
            <rect x="78" y="31" width="84" height="48" rx="24" stroke="#4681ed" />
            <path d="M62 31H79A24 24 0 0 1 103 55" stroke="url(#chrome)" />
          </g>
        </svg>
      );
    case "github-profile-roaster":
      return (
        <span className={styles.receipt}>
          <GitHubMark />
          <span />
          <FireIcon weight="fill" />
        </span>
      );
    default:
      return (
        <span className={styles.page}>
          <Monogram width={32} ink="#222" />
          <Image src="/ayush.png" alt="" width={28} height={28} unoptimized />
          <span />
        </span>
      );
  }
}

/** The parent link supplies the accessible project name. */
export function ProjectPreview({ project }: { project: Project }) {
  return (
    <span className={styles.preview} aria-hidden>
      {project.image ? (
        <>
          {project.images?.[2] && (
            <Image src={project.images[2]} width={480} height={270} sizes="180px" alt="" />
          )}
          <Image src={project.image} width={480} height={270} sizes="200px" alt="" />
        </>
      ) : <Miniature slug={project.slug} />}
    </span>
  );
}
