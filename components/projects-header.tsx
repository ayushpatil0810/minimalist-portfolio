"use client";

import { motion, useReducedMotion } from "framer-motion";

export function ProjectsHeader() {
  const reducedMotion = Boolean(useReducedMotion());

  return (
    <motion.div
      initial={reducedMotion ? false : { opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={
        reducedMotion
          ? { duration: 0.2 }
          : { type: "spring", bounce: 0, duration: 0.45 }
      }
      className="mb-10"
    >
      <h1 className="text-[2rem] md:text-[2.4rem] font-semibold tracking-[-0.03em] leading-[1.1] text-foreground mb-3">
        Projects
      </h1>
      <p className="text-muted-foreground text-[0.95rem] leading-relaxed max-w-xl">
        Things I&apos;ve built, side projects, and experiments.
      </p>
    </motion.div>
  );
}
