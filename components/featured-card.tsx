"use client";

import Link from "next/link";
import Image from "next/image";
import type { Project } from "@/config/projects";
import { icons, getIconContrastClass } from "@/config/icons";
import { ArrowUpRightIcon } from "@phosphor-icons/react";
import { motion, useReducedMotion } from "framer-motion";
import { LiquidTooltip } from "@/components/ui/liquid-tooltip";
import { GitHubMark } from "@/components/github-mark";

const cardActionClasses =
  "inline-flex size-10 shrink-0 items-center justify-center rounded-lg text-muted-foreground hover:bg-foreground/5 hover:text-foreground focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-foreground transition-colors motion-reduce:transition-none";

export function FeaturedCard({
  project,
  index,
  heading: Heading = "h3",
  disableEnterAnimation = false,
}: {
  project: Project;
  index: number;
  heading?: "h2" | "h3";
  disableEnterAnimation?: boolean;
}) {
  const reducedMotion = Boolean(useReducedMotion());

  const visibleIcons = project.tech
    .filter((tech) => Boolean(icons[tech]))
    .slice(0, 6);
  const remainingTechCount = project.tech.length - visibleIcons.length;

  return (
    <motion.article
      {...(disableEnterAnimation
        ? {}
        : {
            initial: { y: reducedMotion ? 0 : 5 },
            whileInView: { y: 0 },
            viewport: { once: true, margin: "-60px" },
            transition: reducedMotion
              ? { duration: 0.2 }
              : { type: "spring", bounce: 0, duration: 0.5, delay: index * 0.08 },
          })}
      whileHover={reducedMotion ? {} : { scale: 1.008 }}
      whileTap={reducedMotion ? {} : { scale: 0.99 }}
      className="h-full"
    >
      <div className="group relative flex flex-col overflow-hidden h-full rounded-2xl bg-white shadow-[0_0_0_1px_rgba(0,0,0,0.06),0_2px_4px_rgba(0,0,0,0.03),0_8px_20px_-4px_rgba(0,0,0,0.06),inset_0_1px_0_rgba(255,255,255,0.9)] dark:bg-zinc-900/90 dark:shadow-[0_0_0_1px_rgba(255,255,255,0.09),0_2px_6px_rgba(0,0,0,0.4),0_12px_28px_-6px_rgba(0,0,0,0.5),inset_0_1px_0_rgba(255,255,255,0.07)] hover:shadow-[0_0_0_1px_rgba(0,0,0,0.09),0_4px_12px_rgba(0,0,0,0.05),0_14px_30px_-6px_rgba(0,0,0,0.09),inset_0_1px_0_rgba(255,255,255,0.95)] dark:hover:shadow-[0_0_0_1px_rgba(255,255,255,0.14),0_6px_16px_rgba(0,0,0,0.5),0_18px_36px_-6px_rgba(0,0,0,0.6),inset_0_1px_0_rgba(255,255,255,0.1)] transition-shadow duration-300">
        {project.image && (
          <div className="p-1.5 pb-0">
            <div
              className="block w-full aspect-[16/9] overflow-hidden rounded-[10px] border border-black/[0.06] dark:border-white/[0.08] bg-muted/30"
              style={{ viewTransitionName: `project-image-${project.slug}` }}
            >
              <Image
                src={project.image}
                alt={`${project.name} screenshot`}
                width={800}
                height={450}
                className="w-full h-full object-cover"
                sizes="(max-width: 767px) calc(100vw - 72px), 340px"
              />
            </div>
          </div>
        )}

        <div className="flex flex-1 flex-col gap-2 px-4 pt-3 pb-4">
          {/* Title + Action icons row */}
          <div className="flex items-center justify-between gap-3">
            <Heading className="min-w-0 wrap-anywhere text-[1.0625rem] leading-tight font-semibold tracking-tight text-foreground">
              <Link
                href={`/projects/${project.slug}`}
                className="rounded-md after:absolute after:inset-0 after:z-10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground"
              >
                {project.name}
              </Link>
            </Heading>

            {(project.githubUrl || project.liveUrl) && (
              <div className="flex items-center gap-1 shrink-0 relative z-20">
                {project.githubUrl && (
                  <LiquidTooltip text="GitHub" placement="top">
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      data-external="true"
                      className={cardActionClasses}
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
                      className={cardActionClasses}
                      aria-label={`View live site for ${project.name}`}
                    >
                      <ArrowUpRightIcon size={14} aria-hidden />
                    </a>
                  </LiquidTooltip>
                )}
              </div>
            )}
          </div>

          {/* Description */}
          <p className="text-[0.84rem] leading-relaxed text-muted-foreground">
            {project.description}
          </p>

          {project.tech.length > 0 && (
            <a
              href={`/projects/${project.slug}#tech-stack`}
              aria-label={`View technologies for ${project.name}`}
              className="relative z-20 mt-auto flex min-h-10 w-fit max-w-full flex-wrap items-center gap-x-2 gap-y-1 rounded-md py-1 text-muted-foreground hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground"
            >
              <span className="flex flex-wrap items-center gap-2" aria-hidden="true">
                {visibleIcons.map((tech) => (
                  <Image
                    key={tech}
                    src={icons[tech]!}
                    alt=""
                    width={16}
                    height={16}
                    className={`w-4 h-4 shrink-0 object-contain ${getIconContrastClass(tech)}`}
                    unoptimized
                  />
                ))}
              </span>
              {remainingTechCount > 0 && (
                <span className="text-[0.6875rem] font-mono leading-none text-muted-foreground" aria-hidden="true">
                  +{remainingTechCount}
                </span>
              )}
            </a>
          )}
        </div>
      </div>
    </motion.article>
  );
}
