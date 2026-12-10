"use client";

import { useSyncExternalStore } from "react";
import { ArrowUpIcon } from "@phosphor-icons/react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { depthOutlineButtonClasses } from "@/components/ui/depth-outline-button";
import { LiquidTooltip } from "@/components/ui/liquid-tooltip";
import { EASE_OUT } from "@/lib/ease";

const subscribeScroll = (onStoreChange: () => void) => {
  window.addEventListener("scroll", onStoreChange, { passive: true });
  return () => window.removeEventListener("scroll", onStoreChange);
};

const getScrollVisible = () => window.scrollY > 300;
const getServerSnapshot = () => false;

export function GoToTop() {
  const isVisible = useSyncExternalStore(
    subscribeScroll,
    getScrollVisible,
    getServerSnapshot
  );
  const reducedMotion = Boolean(useReducedMotion());

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: reducedMotion ? "auto" : "smooth",
    });
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          className="fixed bottom-6 right-6 sm:bottom-8 sm:right-8 z-50"
          initial={
            reducedMotion
              ? { opacity: 0 }
              : { opacity: 0, y: 10, scale: 0.94 }
          }
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={
            reducedMotion
              ? { opacity: 0 }
              : { opacity: 0, y: 8, scale: 0.94 }
          }
          transition={{
            duration: reducedMotion ? 0.12 : 0.2,
            ease: EASE_OUT,
          }}
        >
          <LiquidTooltip text="Back to top" placement="left">
            <button
              type="button"
              onClick={scrollToTop}
              className={depthOutlineButtonClasses(
                "md",
                "group w-10 px-0 active:scale-[0.97]"
              )}
              aria-label="Back to top"
            >
              <ArrowUpIcon
                size={16}
                className="transition-transform duration-150 ease-[var(--ease-out)] [@media(hover:hover)_and_(pointer:fine)]:group-hover:-translate-y-0.5 motion-reduce:transition-none"
              />
            </button>
          </LiquidTooltip>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
