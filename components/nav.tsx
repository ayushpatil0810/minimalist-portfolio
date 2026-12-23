"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, useReducedMotion } from "framer-motion";
import { Monogram } from "@/components/monogram";
import { ThemeToggle } from "@/components/theme-toggle";
import styles from "./nav.module.css";

const links = [
  { href: "/", label: "Home" },
  { href: "/projects", label: "Projects" },
  { href: "/about", label: "About" },
  { href: "https://blog.ayushpatil.in", label: "Blog" },
];

export function Nav() {
  const path = usePathname();
  const reduce = useReducedMotion();
  const section = path === "/movies" ? "/about" : path;

  return (
    <header className={styles.header} style={{ viewTransitionName: "site-header" }}>
      <nav aria-label="Primary" className={styles.nav}>
        <Link href="/" aria-label="Ayush Patil home" className={styles.mark}>
          <Monogram />
        </Link>

        <div className={styles.tabs}>
          {links.map(({ href, label }) => {
            const external = href.startsWith("https:");
            const active = section === href || section.startsWith(href + "/");
            return (
              <Link
                key={href}
                href={href}
                target={external ? "_blank" : undefined}
                rel={external ? "noopener noreferrer" : undefined}
                aria-current={path === href ? "page" : active ? "location" : undefined}
              >
                {active && (
                  <motion.span
                    aria-hidden
                    layoutId="active-section"
                    className={styles.indicator}
                    transition={reduce ? { duration: 0 } : { type: "spring", stiffness: 540, damping: 40 }}
                  />
                )}
                {label}
              </Link>
            );
          })}
        </div>

        <ThemeToggle />
      </nav>
    </header>
  );
}
