"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ThemeToggle } from "@/components/theme-toggle";
import {
  motion,
  AnimatePresence,
  LayoutGroup,
  useReducedMotion,
} from "framer-motion";
import { ArrowUpRightIcon } from "@phosphor-icons/react";
import { cn } from "@/lib/utils";
import { useState, useEffect } from "react";
import { ProgressiveBlur } from "@/components/ui/progressive-blur";
import { EASE_OUT } from "@/lib/ease";

interface NavLinkItem {
  href: string;
  label: string;
  external?: boolean;
}

const navLinks: NavLinkItem[] = [
  { href: "/", label: "home" },
  { href: "/projects", label: "projects" },
  { href: "/about", label: "about" },
  { href: "https://blog.ayushpatil.in", label: "blog", external: true },
];

export function Nav() {
  const pathname = usePathname();
  const reducedMotion = Boolean(useReducedMotion());
  const [isScrolled, setIsScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [prevPathname, setPrevPathname] = useState(pathname);
  const [pendingHref, setPendingHref] = useState<string | null>(null);

  if (pathname !== prevPathname) {
    setPrevPathname(pathname);
    setPendingHref(null);
    if (isOpen) setIsOpen(false);
  }

  const activePath = pendingHref ?? pathname;

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 16);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsOpen(false);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen]);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 640) setIsOpen(false);
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const showFloatingChrome = isScrolled || isOpen;

  return (
    <header
      className="sticky top-0 z-50 w-full pointer-events-none"
      style={{ viewTransitionName: "site-header" }}
    >
      {/* Top viewport progressive blur & gradient melt */}
      <div
        className={cn(
          "pointer-events-none absolute inset-x-0 top-0 h-24 -z-10 transition-opacity duration-200 ease-[var(--ease-out)]",
          showFloatingChrome ? "opacity-100" : "opacity-0"
        )}
        aria-hidden="true"
      >
        <ProgressiveBlur
          direction="top"
          blurIntensity={1.2}
          blurLayers={8}
          className="absolute inset-0"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/85 via-background/45 to-transparent" />
      </div>

      {/* Invisible backdrop click-to-close on mobile */}
      {isOpen && (
        <div
          className="fixed inset-0 z-30 pointer-events-auto sm:hidden"
          onClick={() => setIsOpen(false)}
          aria-hidden="true"
        />
      )}

      {/* Navbar Container: relative z-40 keeps it above the z-30 mobile backdrop; px-3 + px-3 = px-6 */}
      <div className="relative z-40 max-w-3xl mx-auto px-3 pt-4 pb-2">
        <nav
          aria-label="Primary"
          data-floating={showFloatingChrome ? "true" : "false"}
          className={cn(
            "pointer-events-auto relative isolate h-12 px-3 rounded-2xl border flex items-center justify-between",
            "transition-[background-color,border-color,box-shadow] duration-200 ease-[var(--ease-out)] motion-reduce:transition-none",
            showFloatingChrome
              ? "border-transparent bg-background/82 dark:bg-background/78 backdrop-blur-xl backdrop-saturate-[1.8] shadow-[0_0_0_1px_rgba(0,0,0,0.06),0_4px_16px_-2px_rgba(0,0,0,0.07),inset_0_1px_0_rgba(255,255,255,0.8)] dark:shadow-[0_0_0_1px_rgba(255,255,255,0.1),0_8px_24px_-4px_rgba(0,0,0,0.55),inset_0_1px_0_rgba(255,255,255,0.08)]"
              : "border-transparent bg-transparent shadow-none"
          )}
        >
          {/* Wordmark */}
          <Link
            href="/"
            onClick={() => {
              setPendingHref("/");
              setIsOpen(false);
            }}
            className="text-foreground font-sans text-[0.9375rem] font-semibold tracking-[-0.02em] [@media(hover:hover)_and_(pointer:fine)]:hover:opacity-70 active:scale-[0.98] transition-[opacity,transform] duration-150 ease-[var(--ease-out)] lowercase select-none px-1 py-1 rounded-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-900 dark:focus-visible:outline-zinc-100"
          >
            ayush patil
          </Link>

          {/* Navigation + Controls */}
          <div className="flex items-center gap-1.5">
            {/* Desktop links */}
            <LayoutGroup id="primary-nav">
              <div className="hidden sm:flex items-center gap-0.5">
                {navLinks.map(({ href, label, external }) => {
                  const isActive =
                    !external &&
                    (href === "/"
                      ? activePath === "/"
                      : activePath.startsWith(href));
                  return (
                    <Link
                      key={href}
                      href={href}
                      target={external ? "_blank" : undefined}
                      rel={external ? "noopener noreferrer" : undefined}
                      onClick={() => {
                        if (!external) setPendingHref(href);
                      }}
                      aria-current={isActive ? "page" : undefined}
                      className={cn(
                        "group relative px-3 py-1.5 text-[0.75rem] font-mono lowercase tracking-tight inline-flex items-center gap-1 rounded-lg select-none",
                        "active:scale-[0.97] transition-[color,transform] duration-150 ease-[var(--ease-out)] motion-reduce:transition-none",
                        "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-900 dark:focus-visible:outline-zinc-100",
                        isActive
                          ? "text-foreground font-medium"
                          : "text-muted-foreground [@media(hover:hover)_and_(pointer:fine)]:hover:text-foreground"
                      )}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="nav-active-pill"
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
                      <span className="relative z-10">{label}</span>
                      {external && (
                        <ArrowUpRightIcon
                          size={11}
                          className="relative z-10 opacity-60 transition-[transform,opacity] duration-150 ease-[var(--ease-out)] [@media(hover:hover)_and_(pointer:fine)]:group-hover:opacity-100 [@media(hover:hover)_and_(pointer:fine)]:group-hover:translate-x-0.5 [@media(hover:hover)_and_(pointer:fine)]:group-hover:-translate-y-0.5"
                        />
                      )}
                    </Link>
                  );
                })}
              </div>
            </LayoutGroup>

            <span
              className="hidden sm:block h-4 w-px bg-border/60 mx-1"
              aria-hidden="true"
            />

            <ThemeToggle />

            {/* Mobile Hamburger Toggle */}
            <button
              type="button"
              onClick={() => setIsOpen((prev) => !prev)}
              className="sm:hidden w-8 h-8 rounded-lg text-muted-foreground [@media(hover:hover)_and_(pointer:fine)]:hover:text-foreground [@media(hover:hover)_and_(pointer:fine)]:hover:bg-foreground/5 dark:[@media(hover:hover)_and_(pointer:fine)]:hover:bg-foreground/10 active:scale-[0.95] transition-[transform,color,background-color] duration-150 ease-[var(--ease-out)] flex items-center justify-center cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-900 dark:focus-visible:outline-zinc-100"
              aria-label={isOpen ? "Close menu" : "Open menu"}
              aria-expanded={isOpen}
              aria-controls="mobile-nav-menu"
            >
              <div className="w-3.5 h-[10px] relative flex flex-col justify-between">
                <motion.span
                  animate={isOpen ? { rotate: 45, y: 4.25 } : { rotate: 0, y: 0 }}
                  transition={{ duration: reducedMotion ? 0 : 0.18, ease: EASE_OUT }}
                  className="w-3.5 h-[1.5px] bg-foreground block origin-center rounded-full"
                />
                <motion.span
                  animate={
                    isOpen ? { opacity: 0, scaleX: 0.5 } : { opacity: 1, scaleX: 1 }
                  }
                  transition={{ duration: reducedMotion ? 0 : 0.1 }}
                  className="w-3.5 h-[1.5px] bg-foreground block origin-center rounded-full"
                />
                <motion.span
                  animate={isOpen ? { rotate: -45, y: -4.25 } : { rotate: 0, y: 0 }}
                  transition={{ duration: reducedMotion ? 0 : 0.18, ease: EASE_OUT }}
                  className="w-3.5 h-[1.5px] bg-foreground block origin-center rounded-full"
                />
              </div>
            </button>
          </div>
        </nav>
      </div>

      {/* Mobile navigation dropdown (origin-top, no item stagger) */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            id="mobile-nav-menu"
            initial={
              reducedMotion
                ? { opacity: 0 }
                : { opacity: 0, scale: 0.97, y: -4 }
            }
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={
              reducedMotion
                ? { opacity: 0 }
                : { opacity: 0, scale: 0.97, y: -4 }
            }
            transition={{ duration: reducedMotion ? 0.1 : 0.18, ease: EASE_OUT }}
            className="relative z-40 pointer-events-auto sm:hidden max-w-3xl mx-auto px-3 origin-top"
          >
            <div className="rounded-2xl bg-background/92 dark:bg-background/90 backdrop-blur-xl backdrop-saturate-[1.8] shadow-[0_0_0_1px_rgba(0,0,0,0.06),0_12px_32px_-4px_rgba(0,0,0,0.12),inset_0_1px_0_rgba(255,255,255,0.8)] dark:shadow-[0_0_0_1px_rgba(255,255,255,0.1),0_12px_32px_-4px_rgba(0,0,0,0.65),inset_0_1px_0_rgba(255,255,255,0.08)] p-1.5">
              <div className="flex flex-col gap-0.5">
                {navLinks.map(({ href, label, external }) => {
                  const isActive =
                    !external &&
                    (href === "/" ? pathname === "/" : pathname.startsWith(href));
                  return (
                    <Link
                      key={href}
                      href={href}
                      target={external ? "_blank" : undefined}
                      rel={external ? "noopener noreferrer" : undefined}
                      onClick={() => setIsOpen(false)}
                      aria-current={isActive ? "page" : undefined}
                      className={cn(
                        "flex items-center justify-between py-2 px-3 text-[0.8125rem] lowercase font-mono tracking-tight rounded-xl select-none active:scale-[0.98] transition-[background-color,color,transform] duration-150 ease-[var(--ease-out)]",
                        isActive
                          ? "text-foreground font-medium bg-white shadow-[0_0_0_1px_rgba(0,0,0,0.05),0_1px_2px_rgba(0,0,0,0.04)] dark:bg-zinc-800/90 dark:shadow-[0_0_0_1px_rgba(255,255,255,0.08)]"
                          : "text-muted-foreground hover:text-foreground hover:bg-foreground/5"
                      )}
                    >
                      <span>{label}</span>
                      {external && (
                        <ArrowUpRightIcon size={12} className="opacity-60" />
                      )}
                    </Link>
                  );
                })}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
