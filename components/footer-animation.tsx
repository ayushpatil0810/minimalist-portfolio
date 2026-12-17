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
      initial={reducedMotion ? false : { y: 4 }}
      whileInView={{ y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: reducedMotion ? 0 : 0.25 }}
      className={className}
    >
      {children}
    </motion.footer>
  );
}
