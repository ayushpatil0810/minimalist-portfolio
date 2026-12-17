"use client";

import { useEffect, useId, useRef, useState, type ReactNode } from "react";
import { cn } from "@/lib/utils";

export function ScrollRegion({
  children,
  label,
  className,
  viewportClassName,
  scrollBothAxes = false,
  initialTarget,
}: {
  children: ReactNode;
  label: string;
  className?: string;
  viewportClassName?: string;
  scrollBothAxes?: boolean;
  initialTarget?: string;
}) {
  const viewportRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const hintId = useId();
  const [overflows, setOverflows] = useState<boolean | null>(null);

  useEffect(() => {
    const viewport = viewportRef.current;
    const content = contentRef.current;
    if (!viewport || !content) return;

    if (initialTarget) {
      const target = content.querySelector(initialTarget)?.getBoundingClientRect();
      if (target) {
        const bounds = viewport.getBoundingClientRect();
        viewport.scrollTo({
          left: target.left - bounds.left + viewport.scrollLeft - 12,
          top: target.top - bounds.top + viewport.scrollTop - 12,
        });
      }
    }

    const measure = () => setOverflows(
      viewport.scrollWidth > viewport.clientWidth ||
        (scrollBothAxes && viewport.scrollHeight > viewport.clientHeight),
    );
    const observer = new ResizeObserver(measure);
    observer.observe(viewport);
    observer.observe(content);
    measure();
    return () => observer.disconnect();
  }, [initialTarget, scrollBothAxes]);

  const focusable = overflows !== false;

  return (
    <div className={cn("min-w-0 max-w-full", className)}>
      {overflows && (
        <p id={hintId} className="not-prose mb-2 text-xs text-muted-foreground">
          {scrollBothAxes ? "Scroll to explore the diagram." : "Scroll horizontally to see more."}
        </p>
      )}
      <div
        ref={viewportRef}
        role={focusable ? "region" : undefined}
        aria-label={focusable ? label : undefined}
        aria-describedby={overflows ? hintId : undefined}
        tabIndex={focusable ? 0 : undefined}
        className={cn(
          "max-w-full overflow-x-auto overscroll-x-contain rounded-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground",
          scrollBothAxes && "max-h-[min(28rem,65svh)] overflow-y-auto",
          viewportClassName,
        )}
      >
        <div ref={contentRef} className="w-fit min-w-full">
          {children}
        </div>
      </div>
    </div>
  );
}
