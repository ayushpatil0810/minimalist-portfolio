"use client";

// Based on the fixed prefix and color sweep in beUI's Dia Text Animation.
import { useLayoutEffect, useRef, useState, useSyncExternalStore } from "react";
import { useInView } from "framer-motion";
import { EASE_IN_OUT, EASE_OUT } from "@/lib/ease";

const REDUCED_MOTION = "(prefers-reduced-motion: reduce)";
const SWEEP_MS = 1100;
const HOLD_MS = 1400;
const SWEEP_EASING = `cubic-bezier(${EASE_IN_OUT.join(", ")})`;
const ENTER_EASING = `cubic-bezier(${EASE_OUT.join(", ")})`;

function subscribeToPlayback(onChange: () => void) {
  const motion = window.matchMedia(REDUCED_MOTION);
  motion.addEventListener("change", onChange);
  document.addEventListener("visibilitychange", onChange);
  return () => {
    motion.removeEventListener("change", onChange);
    document.removeEventListener("visibilitychange", onChange);
  };
}

function canAnimate() {
  return !document.hidden && !window.matchMedia(REDUCED_MOTION).matches;
}

export function ChromaticTextReveal({
  prefix,
  words,
}: {
  prefix: string;
  words: readonly [string, ...string[]];
}) {
  const containerRef = useRef<HTMLSpanElement>(null);
  const wordRef = useRef<HTMLSpanElement>(null);
  const lastAnimatedWord = useRef<HTMLSpanElement>(null);
  const [step, setStep] = useState(0);
  const inView = useInView(containerRef, { amount: 0.4 });
  const playbackAllowed = useSyncExternalStore(subscribeToPlayback, canAnimate, () => false);
  const playing = inView && playbackAllowed && words.length > 1;

  useLayoutEffect(() => {
    if (!playing) return;

    const word = wordRef.current;
    const animations: Animation[] = [];
    if (word && word !== lastAnimatedWord.current) {
      lastAnimatedWord.current = word;
      animations.push(
        word.animate(
          [{ backgroundPosition: "82% 0" }, { backgroundPosition: "18% 0" }],
          { duration: SWEEP_MS, easing: SWEEP_EASING },
        ),
      );

      // Leave the first phrase readable on arrival. Every swap uses beUI's entrance.
      if (step > 0) {
        animations.push(
          word.animate([{ opacity: 0.56 }, { opacity: 1 }], {
            duration: 280,
            easing: ENTER_EASING,
          }),
          word.animate(
            [{ filter: "blur(6px)", top: "5px" }, { filter: "blur(0px)", top: "0px" }],
            { duration: 360, easing: ENTER_EASING },
          ),
        );
      }
    }

    const nextWord = window.setTimeout(
      () => setStep(current => current + 1),
      (animations.length ? SWEEP_MS : 0) + HOLD_MS,
    );

    return () => {
      window.clearTimeout(nextWord);
      animations.forEach(animation => animation.cancel());
    };
  }, [playing, step]);

  return (
    <span ref={containerRef} aria-hidden="true" className="inline-grid max-w-full">
      {/* Reserve the tallest sentence at this width so the copy and links below stay put. */}
      {words.map(word => (
        <span key={word} className="invisible select-none col-start-1 row-start-1">
          {prefix} {word}
        </span>
      ))}
      <span className="col-start-1 row-start-1">
        {prefix}{" "}
        <span ref={wordRef} key={step} className="chromatic-reveal relative top-0" data-entering={step > 0 || undefined}>
          {words[step % words.length]}
        </span>
      </span>
    </span>
  );
}
