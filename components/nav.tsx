"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ThemeToggle } from "@/components/theme-toggle";
import {
  motion,
  LayoutGroup,
  useReducedMotion,
} from "framer-motion";
import { ArrowUpRightIcon } from "@phosphor-icons/react";
import { cn } from "@/lib/utils";
import { useCallback, useState, useEffect, useRef } from "react";
import { ProgressiveBlur } from "@/components/ui/progressive-blur";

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
  const previousPathname = useRef(pathname);
  const headerRef = useRef<HTMLElement>(null);
  const wordmarkRef = useRef<HTMLAnchorElement>(null);
  const menuTriggerRef = useRef<HTMLElement>(null);
  const menuRef = useRef<HTMLDetailsElement>(null);

  const closeMenu = useCallback(() => {
    if (menuRef.current?.open) menuRef.current.open = false;
  }, []);

  const closeMenuWithFocus = useCallback(() => {
    closeMenu();
    menuTriggerRef.current?.focus({ preventScroll: true });
  }, [closeMenu]);

  useEffect(() => {
    if (previousPathname.current === pathname) return;
    previousPathname.current = pathname;
    closeMenu();
  }, [closeMenu, pathname]);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 16);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && menuRef.current?.open) closeMenuWithFocus();
    };
    const handleOutsidePointer = (e: PointerEvent) => {
      if (
        menuRef.current?.open &&
        e.target instanceof Node &&
        !menuRef.current.contains(e.target)
      ) {
        closeMenu();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    document.addEventListener("pointerdown", handleOutsidePointer);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("pointerdown", handleOutsidePointer);
    };
  }, [closeMenu, closeMenuWithFocus]);

  useEffect(() => {
    const trigger = menuTriggerRef.current;
    if (!trigger) return;
    const observer = new ResizeObserver(() => {
      if (!menuRef.current?.open || trigger.getClientRects().length) return;
      if (headerRef.current?.contains(document.activeElement) || document.activeElement === document.body) {
        wordmarkRef.current?.focus({ preventScroll: true });
      }
      closeMenu();
    });
    observer.observe(trigger);
    return () => observer.disconnect();
  }, [closeMenu]);

  const showFloatingChrome = isScrolled || isOpen;

  return (
    <header
      ref={headerRef}
      onBlur={(event) => {
        if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) {
          closeMenu();
        }
      }}
      className="sticky top-0 z-50 w-full pointer-events-none @container"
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

      {/* Navbar container: px-3 + px-3 aligns the wordmark with the page column. */}
      <div className="relative z-40 max-w-3xl mx-auto px-3 pt-4 pb-2">
        <nav
          aria-label="Primary"
          data-floating={showFloatingChrome ? "true" : "false"}
          className={cn(
            "pointer-events-auto relative isolate min-h-12 px-3 rounded-2xl border flex items-center justify-between gap-2",
            "transition-[background-color,border-color,box-shadow] duration-200 ease-[var(--ease-out)] motion-reduce:transition-none",
            showFloatingChrome
              ? "border-transparent bg-background/82 dark:bg-background/78 backdrop-blur-xl backdrop-saturate-[1.8] shadow-[0_0_0_1px_rgba(0,0,0,0.06),0_4px_16px_-2px_rgba(0,0,0,0.07),inset_0_1px_0_rgba(255,255,255,0.8)] dark:shadow-[0_0_0_1px_rgba(255,255,255,0.1),0_8px_24px_-4px_rgba(0,0,0,0.55),inset_0_1px_0_rgba(255,255,255,0.08)]"
              : "border-transparent bg-transparent shadow-none"
          )}
        >
          {/* Wordmark */}
          <Link
            ref={wordmarkRef}
            href="/"
            onClick={closeMenu}
            className="min-w-0 wrap-anywhere text-foreground font-sans text-[0.9375rem] font-semibold tracking-[-0.02em] [@media(hover:hover)_and_(pointer:fine)]:hover:opacity-70 active:scale-[0.98] transition-[opacity,transform] duration-150 ease-[var(--ease-out)] lowercase select-none px-1 py-1 rounded-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-900 dark:focus-visible:outline-zinc-100"
          >
            ayush patil
          </Link>

          {/* Navigation + Controls */}
          <div className="flex shrink-0 items-center gap-1.5">
            {/* Desktop links */}
            <LayoutGroup id="primary-nav">
              <div className="hidden @min-[40rem]:flex items-center gap-0.5">
                {navLinks.map(({ href, label, external }) => {
                  const isActive =
                    !external &&
                    (pathname === href || pathname.startsWith(href + "/"));
                  return (
                    <Link
                      key={href}
                      href={href}
                      target={external ? "_blank" : undefined}
                      rel={external ? "noopener noreferrer" : undefined}
                      aria-current={!external && pathname === href ? "page" : undefined}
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
              className="hidden @min-[40rem]:block h-4 w-px bg-border/60 mx-1"
              aria-hidden="true"
            />

            <ThemeToggle />

            <details
              ref={menuRef}
              className="group/mobile @min-[40rem]:hidden"
              onToggle={event => setIsOpen(event.currentTarget.open)}
              suppressHydrationWarning
            >
              <summary
                ref={menuTriggerRef}
                aria-controls="mobile-nav-menu"
                className="grid size-10 cursor-pointer list-none place-items-center rounded-lg text-foreground transition-colors hover:bg-foreground/5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground motion-reduce:transition-none [&::-webkit-details-marker]:hidden"
              >
                <span className="sr-only group-open/mobile:hidden">Open menu</span>
                <span className="sr-only hidden group-open/mobile:inline">Close menu</span>
                <span aria-hidden="true" className="flex h-[10px] w-3.5 flex-col justify-between">
                  <span className="h-[1.5px] w-full rounded-full bg-current transition-[rotate,translate] duration-150 group-open/mobile:translate-y-[4.25px] group-open/mobile:rotate-45 motion-reduce:transition-none" />
                  <span className="h-[1.5px] w-full rounded-full bg-current transition-opacity duration-150 group-open/mobile:opacity-0 motion-reduce:transition-none" />
                  <span className="h-[1.5px] w-full rounded-full bg-current transition-[rotate,translate] duration-150 group-open/mobile:-translate-y-[4.25px] group-open/mobile:-rotate-45 motion-reduce:transition-none" />
                </span>
              </summary>
              <nav
                id="mobile-nav-menu"
                aria-label="Mobile primary"
                className="absolute inset-x-0 top-full z-40 mt-2 max-h-[65dvh] overflow-y-auto rounded-2xl bg-background/98 p-1.5 shadow-[0_0_0_1px_rgba(0,0,0,0.06),0_12px_32px_-4px_rgba(0,0,0,0.12),inset_0_1px_0_rgba(255,255,255,0.8)] backdrop-blur-xl motion-safe:group-open/mobile:animate-[mobile-nav-in_160ms_var(--ease-out)_both] dark:bg-background/97 dark:shadow-[0_0_0_1px_rgba(255,255,255,0.1),0_12px_32px_-4px_rgba(0,0,0,0.65),inset_0_1px_0_rgba(255,255,255,0.08)]"
              >
                <div className="flex flex-col gap-0.5">
                  {navLinks.map(({ href, label, external }) => {
                    const isActive =
                      !external &&
                      (pathname === href || pathname.startsWith(href + "/"));
                    return (
                      <Link
                        key={href}
                        href={href}
                        target={external ? "_blank" : undefined}
                        rel={external ? "noopener noreferrer" : undefined}
                        onClick={closeMenuWithFocus}
                        aria-current={!external && pathname === href ? "page" : undefined}
                        className={cn(
                          "flex min-h-10 items-center justify-between rounded-xl px-3 py-2 font-mono text-[0.8125rem] tracking-tight lowercase transition-colors focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-foreground motion-reduce:transition-none",
                          isActive
                            ? "bg-white font-medium text-foreground shadow-[0_0_0_1px_rgba(0,0,0,0.05),0_1px_2px_rgba(0,0,0,0.04)] dark:bg-zinc-800/90 dark:shadow-[0_0_0_1px_rgba(255,255,255,0.08)]"
                            : "text-muted-foreground hover:bg-foreground/5 hover:text-foreground"
                        )}
                      >
                        <span>{label}</span>
                        {external && (
                          <ArrowUpRightIcon size={12} className="opacity-60" aria-hidden />
                        )}
                      </Link>
                    );
                  })}
                </div>
              </nav>
            </details>
          </div>
        </nav>
      </div>
    </header>
  );
}
