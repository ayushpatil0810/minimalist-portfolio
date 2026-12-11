"use client";

import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { projectsData } from "@/config/projects";
import { icons, getIconContrastClass } from "@/config/icons";
import { ArrowUpRightIcon } from "@phosphor-icons/react";
import { motion, useReducedMotion } from "framer-motion";
import { LiquidTooltip } from "@/components/ui/liquid-tooltip";
import { GitHubMark } from "@/components/github-mark";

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
        {/* Inset preview screenshot or initials placeholder */}
        <div className="p-1.5 pb-0 relative z-10">
          {project.image ? (
            <Link
              href={`/projects/${project.slug}`}
              className="block w-full aspect-[16/9] overflow-hidden rounded-[10px] border border-black/[0.06] dark:border-white/[0.08] bg-muted/30"
              style={{ viewTransitionName: `project-image-${project.slug}` }}
              tabIndex={-1}
            >
              <Image
                src={project.image}
                alt={`${project.name} screenshot`}
                width={800}
                height={450}
                className="w-full h-full object-cover"
                priority={index === 0}
              />
            </Link>
          ) : (
            <Link
              href={`/projects/${project.slug}`}
              className="flex w-full aspect-[16/9] items-center justify-center overflow-hidden rounded-[10px] border border-black/[0.06] dark:border-white/[0.08] bg-muted/20"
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
        </div>

        <div className="px-4 pt-3 pb-4 flex flex-col gap-2 flex-1 relative">
          {/* Title + Action icons row */}
          <div className="flex items-center justify-between gap-3">
            <h3 className="text-[1.0625rem] font-semibold tracking-tight text-foreground truncate">
              <Link
                href={`/projects/${project.slug}`}
                className="focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-900 dark:focus-visible:outline-zinc-100 rounded-md"
              >
                <span className="absolute inset-0 z-0" aria-hidden="true" />
                <span className="relative z-10">{project.name}</span>
              </Link>
            </h3>

            {(project.githubUrl || project.liveUrl) && (
              <div className="flex items-center gap-1 shrink-0 relative z-20">
                {project.githubUrl && (
                  <LiquidTooltip text="GitHub" placement="top">
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      data-external="true"
                      onClick={(e) => e.stopPropagation()}
                      className="inline-flex items-center justify-center w-6 h-6 rounded-md text-muted-foreground/65 hover:text-foreground transition-colors"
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
                      className="inline-flex items-center justify-center w-6 h-6 rounded-md text-muted-foreground/65 hover:text-foreground transition-colors"
                      aria-label={`View live site for ${project.name}`}
                    >
                      <ArrowUpRightIcon size={14} />
                    </a>
                  </LiquidTooltip>
                )}
              </div>
            )}
          </div>

          {/* Description */}
          <p className="text-[0.84rem] text-muted-foreground leading-relaxed line-clamp-2 pointer-events-none">
            {project.description}
          </p>

          {/* Bottom row: bare tech icons */}
          <div className="flex flex-wrap items-center gap-2.5 mt-auto pt-2 relative z-20">
            {visibleIcons.map((tech) => (
              <LiquidTooltip key={tech} text={tech} placement="top">
                <span
                  aria-label={tech}
                  className="inline-flex items-center justify-center w-4 h-4"
                >
                  <Image
                    src={icons[tech]!}
                    alt={tech}
                    width={16}
                    height={16}
                    className={`w-4 h-4 shrink-0 object-contain ${getIconContrastClass(tech)}`}
                    unoptimized
                  />
                </span>
              </LiquidTooltip>
            ))}
            {remainingTech.length > 0 && (
              <LiquidTooltip
                text={remainingTech.join(", ")}
                placement="top"
              >
                <span className="inline-flex items-center text-[0.6875rem] font-mono leading-none text-muted-foreground/75">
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
