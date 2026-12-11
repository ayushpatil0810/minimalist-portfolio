"use client";

import { useState } from "react";
import { type Project } from "@/config/projects";
import { FeaturedCard } from "@/components/featured-card";
import {
  AnimatePresence,
  LayoutGroup,
  motion,
  useReducedMotion,
} from "framer-motion";
import { cn } from "@/lib/utils";
import { EASE_OUT } from "@/lib/ease";

const CATEGORIES = ["All", "AI & ML", "Full Stack", "Backend"] as const;

function matchesCategory(project: Project, category: string): boolean {
  if (category === "All") return true;
  const cat = (project.category ?? "").toLowerCase();
  if (category === "AI & ML") {
    return cat.includes("ai") || cat.includes("rag");
  }
  if (category === "Full Stack") {
    return cat.includes("full stack") || cat.includes("frontend");
  }
  if (category === "Backend") {
    return cat.includes("backend");
  }
  return true;
}

export function ProjectsView({ projects }: { projects: Project[] }) {
  const reducedMotion = Boolean(useReducedMotion());
  const [activeCategory, setActiveCategory] = useState<string>("All");

  const filtered = projects.filter((p) => matchesCategory(p, activeCategory));

  return (
    <div className="w-full mb-20">
      {/* Tactile segmented filter bar matching navbar pill tokens */}
      <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
        <LayoutGroup id="project-filters">
          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="inline-flex items-center gap-0.5 p-1 rounded-xl bg-neutral-100/80 shadow-[inset_0_1px_2px_rgba(0,0,0,0.06),0_0_0_1px_rgba(0,0,0,0.05)] dark:bg-zinc-900/80 dark:shadow-[inset_0_1px_2px_rgba(0,0,0,0.45),0_0_0_1px_rgba(255,255,255,0.07)] overflow-x-auto max-w-full"
          >
            {CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(category)}
                  className={cn(
                    "relative px-3.5 py-1.5 text-[0.75rem] font-mono lowercase tracking-tight rounded-lg cursor-pointer select-none whitespace-nowrap",
                    "active:scale-[0.97] transition-[color,transform] duration-150 ease-[var(--ease-out)] motion-reduce:transition-none",
                    "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-900 dark:focus-visible:outline-zinc-100",
                    isActive
                      ? "text-foreground font-medium"
                      : "text-muted-foreground [@media(hover:hover)_and_(pointer:fine)]:hover:text-foreground",
                  )}
                >
                  {isActive && (
                    <motion.span
                      layoutId="active-project-pill"
                      transition={
                        reducedMotion
                          ? { duration: 0 }
                          : {
                              type: "spring",
                              stiffness: 420,
                              damping: 32,
                            }
                      }
                      className="absolute inset-0 z-0 rounded-lg bg-white shadow-[0_0_0_1px_rgba(0,0,0,0.06),0_1px_2px_rgba(0,0,0,0.05),inset_0_1px_0_rgba(255,255,255,0.9)] dark:bg-zinc-800/90 dark:shadow-[0_0_0_1px_rgba(255,255,255,0.1),0_1px_3px_rgba(0,0,0,0.45),inset_0_1px_0_rgba(255,255,255,0.1)]"
                      aria-hidden="true"
                    />
                  )}
                  <span className="relative z-10">{category}</span>
                </button>
              );
            })}
          </div>
        </LayoutGroup>

        <span className="text-xs font-mono tabular-nums text-muted-foreground/80">
          {filtered.length} {filtered.length === 1 ? "project" : "projects"}
        </span>
      </div>

      {/* Grid of projects */}
      <motion.div
        layout={!reducedMotion}
        className="grid grid-cols-1 md:grid-cols-2 gap-5"
      >
        <AnimatePresence mode="popLayout">
          {filtered.map((project, index) => (
            <motion.div
              key={project.slug}
              layout={!reducedMotion}
              initial={reducedMotion ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={
                reducedMotion
                  ? { opacity: 0 }
                  : { opacity: 0, scale: 0.98 }
              }
              transition={
                reducedMotion
                  ? { duration: 0.12 }
                  : {
                      duration: 0.22,
                      ease: EASE_OUT,
                    }
              }
              className="h-full"
            >
              <FeaturedCard
                project={project}
                index={index}
                disableEnterAnimation
              />
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
