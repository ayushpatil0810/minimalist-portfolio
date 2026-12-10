"use client";

import { useTheme } from "next-themes";
import { SunIcon, MoonIcon } from "@phosphor-icons/react";
import { useSyncExternalStore } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { EASE_OUT } from "@/lib/ease";
import { LiquidTooltip } from "@/components/ui/liquid-tooltip";

const emptySubscribe = () => () => {};
const useIsMounted = () =>
  useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );

export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  const mounted = useIsMounted();
  const reducedMotion = Boolean(useReducedMotion());

  if (!mounted) {
    return (
      <button
        type="button"
        className="w-8 h-8 rounded-lg text-muted-foreground flex items-center justify-center"
        aria-label="Toggle theme"
      >
        <div className="w-4 h-4" />
      </button>
    );
  }

  const isDark = resolvedTheme === "dark";

  return (
    <LiquidTooltip
      text={isDark ? "Light mode" : "Dark mode"}
      placement="bottom"
    >
      <button
        type="button"
        onClick={() => setTheme(isDark ? "light" : "dark")}
        className="w-8 h-8 rounded-lg text-muted-foreground [@media(hover:hover)_and_(pointer:fine)]:hover:text-foreground [@media(hover:hover)_and_(pointer:fine)]:hover:bg-foreground/5 dark:[@media(hover:hover)_and_(pointer:fine)]:hover:bg-foreground/10 active:scale-[0.95] transition-[transform,color,background-color] duration-150 ease-[var(--ease-out)] motion-reduce:transition-none flex items-center justify-center relative overflow-hidden cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-900 dark:focus-visible:outline-zinc-100"
        aria-label={isDark ? "Switch to light theme" : "Switch to dark theme"}
      >
        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            key={isDark ? "dark" : "light"}
            initial={
              reducedMotion
                ? { opacity: 0 }
                : {
                    opacity: 0,
                    scale: 0.85,
                    rotate: isDark ? -20 : 20,
                  }
            }
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            exit={
              reducedMotion
                ? { opacity: 0 }
                : {
                    opacity: 0,
                    scale: 0.85,
                    rotate: isDark ? 20 : -20,
                  }
            }
            transition={{
              duration: reducedMotion ? 0.1 : 0.16,
              ease: EASE_OUT,
            }}
            className="flex items-center justify-center"
          >
            {isDark ? <SunIcon size={16} /> : <MoonIcon size={16} />}
          </motion.span>
        </AnimatePresence>
      </button>
    </LiquidTooltip>
  );
}
