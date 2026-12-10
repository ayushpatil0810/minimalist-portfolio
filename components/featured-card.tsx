"use client";

import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { projectsData } from "@/config/projects";
import { icons } from "@/config/icons";
import { ArrowUpRightIcon } from "@phosphor-icons/react";
import { motion, useReducedMotion } from "framer-motion";
import { depthOutlineButtonClasses } from "@/components/ui/depth-outline-button";
import { LiquidTooltip } from "@/components/ui/liquid-tooltip";

const DARK_INVERT_ICONS = new Set([
  "Express.js",
  "Flask",
  "GitHub",
  "Shadcn",
  "Shadcn UI",
]);
const LIGHT_INVERT_ICONS = new Set(["Vercel", "OpenAI SDK"]);

function GitHubMark() {
  return (
    <svg
      viewBox="-0.5 -0.5 25 25"
      fill="currentColor"
      className="w-[14px] h-[14px] shrink-0 overflow-visible"
      aria-hidden="true"
    >
      <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
    </svg>
  );
}

export function FeaturedCard({
  project,
  index,
  disableEnterAnimation = false,
}: {
  project: (typeof projectsData)[0];
  index: number;
  disableEnterAnimation?: boolean;
}) {
  const router = useRouter();
  const reducedMotion = Boolean(useReducedMotion());

  const visibleIcons = project.tech
    .filter((tech) => Boolean(icons[tech]))
    .slice(0, 6);
  const remainingTech = project.tech.filter(
    (tech) => !visibleIcons.includes(tech)
  );

  const handleCardClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const target = e.target as HTMLElement;
    if (
      target.closest("a[data-external]") ||
      target.closest("button") ||
      target.closest("a")
    ) {
      return;
    }
    if (e.metaKey || e.ctrlKey) {
      window.open(`/projects/${project.slug}`, "_blank");
    } else {
      router.push(`/projects/${project.slug}`);
    }
  };

  const handleAuxClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.button === 1) {
      const target = e.target as HTMLElement;
      if (
        target.closest("a[data-external]") ||
        target.closest("button") ||
        target.closest("a")
      ) {
        return;
      }
      window.open(`/projects/${project.slug}`, "_blank");
    }
  };

  return (
    <motion.div
      {...(disableEnterAnimation
        ? {}
        : {
            initial: { opacity: 0, y: reducedMotion ? 0 : 20 },
            whileInView: { opacity: 1, y: 0 },
            viewport: { once: true, margin: "-60px" },
            transition: reducedMotion
              ? { duration: 0.2 }
              : { type: "spring", bounce: 0, duration: 0.5, delay: index * 0.08 },
          })}
      whileHover={reducedMotion ? {} : { scale: 1.008 }}
      whileTap={reducedMotion ? {} : { scale: 0.99 }}
      onClick={handleCardClick}
      onAuxClick={handleAuxClick}
      className="h-full cursor-pointer select-none"
      style={{ willChange: "transform" }}
    >
      <div className="group relative flex flex-col overflow-hidden h-full rounded-2xl bg-white shadow-[0_0_0_1px_rgba(0,0,0,0.06),0_2px_4px_rgba(0,0,0,0.03),0_8px_20px_-4px_rgba(0,0,0,0.06),inset_0_1px_0_rgba(255,255,255,0.9)] dark:bg-zinc-900/90 dark:shadow-[0_0_0_1px_rgba(255,255,255,0.09),0_2px_6px_rgba(0,0,0,0.4),0_12px_28px_-6px_rgba(0,0,0,0.5),inset_0_1px_0_rgba(255,255,255,0.07)] hover:shadow-[0_0_0_1px_rgba(0,0,0,0.09),0_4px_12px_rgba(0,0,0,0.05),0_14px_30px_-6px_rgba(0,0,0,0.09),inset_0_1px_0_rgba(255,255,255,0.95)] dark:hover:shadow-[0_0_0_1px_rgba(255,255,255,0.14),0_6px_16px_rgba(0,0,0,0.5),0_18px_36px_-6px_rgba(0,0,0,0.6),inset_0_1px_0_rgba(255,255,255,0.1)] transition-shadow duration-300">
        {/* Preview screenshot or initials placeholder */}
        {project.image ? (
          <Link
            href={`/projects/${project.slug}`}
            className="w-full aspect-[16/9] overflow-hidden bg-muted/30 border-b border-black/[0.06] dark:border-white/[0.08] block relative z-10"
            style={{ viewTransitionName: `project-image-${project.slug}` }}
            tabIndex={-1}
          >
            <div className="w-full h-full overflow-hidden">
              <Image
                src={project.image}
                alt={`${project.name} screenshot`}
                width={800}
                height={450}
                className="w-full h-full object-cover"
                priority={index === 0}
              />
            </div>
          </Link>
        ) : (
          <Link
            href={`/projects/${project.slug}`}
            className="w-full aspect-[16/9] overflow-hidden bg-muted/20 border-b border-black/[0.06] dark:border-white/[0.08] flex items-center justify-center relative z-10"
            tabIndex={-1}
          >
            <span className="text-4xl font-semibold tracking-tighter text-border select-none">
              {project.name
                .split(" ")
                .map((w) => w[0])
                .join("")
                .toUpperCase()
                .slice(0, 3)}
            </span>
          </Link>
        )}

        <div className="p-5 flex flex-col gap-3 flex-1 relative">
          {/* Header */}
          <div className="flex items-start justify-between gap-3">
            <div className="flex flex-col gap-0.5 min-w-0">
              <h3 className="text-[1.0625rem] font-semibold tracking-tight text-foreground">
                <Link
                  href={`/projects/${project.slug}`}
                  className="focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-900 dark:focus-visible:outline-zinc-100 rounded-md"
                >
                  <span className="absolute inset-0 z-0" aria-hidden="true" />
                  <span className="relative z-10">{project.name}</span>
                </Link>
              </h3>
              {project.category && (
                <span className="text-[0.6875rem] font-mono text-muted-foreground/80 tracking-tight truncate">
                  {project.category}
                </span>
              )}
            </div>

            <div className="flex items-center gap-1.5 shrink-0 relative z-20">
              {project.githubUrl && (
                <LiquidTooltip text="GitHub" placement="top">
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-external="true"
                    onClick={(e) => e.stopPropagation()}
                    className={depthOutlineButtonClasses(
                      "sm",
                      "w-8 h-8 px-0 text-muted-foreground dark:text-muted-foreground active:scale-[0.95]"
                    )}
                    aria-label={`View ${project.name} on GitHub`}
                  >
                    <GitHubMark />
                  </a>
                </LiquidTooltip>
              )}
              {project.liveUrl && (
                <LiquidTooltip text="Live demo" placement="top">
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-external="true"
                    onClick={(e) => e.stopPropagation()}
                    className={depthOutlineButtonClasses(
                      "sm",
                      "w-8 h-8 px-0 text-muted-foreground dark:text-muted-foreground active:scale-[0.95]"
                    )}
                    aria-label={`View live site for ${project.name}`}
                  >
                    <ArrowUpRightIcon size={14} />
                  </a>
                </LiquidTooltip>
              )}
            </div>
          </div>

          {/* Description */}
          <p className="text-[0.84rem] text-muted-foreground leading-relaxed pointer-events-none">
            {project.description}
          </p>

          {/* Icon-only tech chips with LiquidTooltip */}
          <div className="flex flex-wrap items-center gap-1.5 mt-auto pt-1 relative z-20">
            {visibleIcons.map((tech) => {
              const contrastClass = DARK_INVERT_ICONS.has(tech)
                ? "dark:invert"
                : LIGHT_INVERT_ICONS.has(tech)
                  ? "invert dark:invert-0"
                  : "";
              return (
                <LiquidTooltip key={tech} text={tech} placement="top">
                  <span
                    aria-label={tech}
                    className="inline-flex items-center justify-center w-7 h-7 rounded-md bg-neutral-50/90 shadow-[0_0_0_1px_rgba(0,0,0,0.06),0_1px_2px_rgba(0,0,0,0.04),inset_0_1px_0_rgba(255,255,255,0.9)] dark:bg-zinc-800/80 dark:shadow-[0_0_0_1px_rgba(255,255,255,0.09),0_1px_2px_rgba(0,0,0,0.35),inset_0_1px_0_rgba(255,255,255,0.06)]"
                  >
                    <Image
                      src={icons[tech]!}
                      alt={tech}
                      width={14}
                      height={14}
                      className={`w-3.5 h-3.5 shrink-0 object-contain ${contrastClass}`}
                      unoptimized
                    />
                  </span>
                </LiquidTooltip>
              );
            })}
            {remainingTech.length > 0 && (
              <LiquidTooltip
                text={remainingTech.join(", ")}
                placement="top"
              >
                <span className="inline-flex items-center justify-center h-7 px-2 rounded-md text-[0.675rem] font-mono leading-none text-muted-foreground bg-neutral-50/70 shadow-[0_0_0_1px_rgba(0,0,0,0.05),inset_0_1px_0_rgba(255,255,255,0.8)] dark:bg-zinc-800/50 dark:shadow-[0_0_0_1px_rgba(255,255,255,0.07)]">
                  +{remainingTech.length}
                </span>
              </LiquidTooltip>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
