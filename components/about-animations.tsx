"use client";

import { motion, useReducedMotion } from "framer-motion";

export function FadeUp({
  children,
  delay = 0,
  className = "",
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  const reducedMotion = Boolean(useReducedMotion());

  return (
    <motion.div
      initial={reducedMotion ? false : { y: 5 }}
      whileInView={{ y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={
        reducedMotion
          ? { duration: 0.2 }
          : { type: "spring", bounce: 0, duration: 0.45, delay }
      }
      className={className}
    >
      {children}
    </motion.div>
  );
}

