"use client";

import { useTheme } from "next-themes";
import { useId, useSyncExternalStore } from "react";
import styles from "./nav.module.css";

const subscribe = () => () => {};

export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  const ready = useSyncExternalStore(subscribe, () => true, () => false);
  const mask = useId();
  const next = ready && resolvedTheme === "dark" ? "light" : "dark";

  return (
    <button
      type="button"
      className={styles.theme}
      aria-label={`Switch to ${next} theme`}
      onClick={() => setTheme(next)}
    >
      <svg width="26" height="26" viewBox="0 0 32 32" aria-hidden>
        <mask id={mask}>
          <rect width="32" height="32" fill="white" />
          <circle className={styles.eclipse} cx="23" cy="9" r="10" fill="black" />
        </mask>
        <circle className={styles.sun} cx="16" cy="16" r="10.5" mask={`url(#${mask})`} fill="currentColor" />
        <g className={styles.rays} stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
          {Array.from({ length: 12 }, (_, i) => (
            <path key={i} transform={`rotate(${i * 30} 16 16)`} d="M16 2.5V5.5" />
          ))}
        </g>
      </svg>
    </button>
  );
}
