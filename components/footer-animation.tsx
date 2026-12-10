"use client";

import { motion, useReducedMotion } from "framer-motion";

export function FooterAnimation({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const reducedMotion = Boolean(useReducedMotion());

  return (
    <motion.footer
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={
        reducedMotion
          ? { duration: 0.15 }
          : { type: "spring", bounce: 0, duration: 0.45 }
      }
      className={className}
    >
      {children}
    </motion.footer>
  );
}
