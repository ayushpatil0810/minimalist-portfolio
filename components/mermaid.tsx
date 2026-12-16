"use client";

import React, {
  useEffect,
  useRef,
  useState,
  useId,
} from "react";
import { useTheme } from "next-themes";

interface MermaidProps {
  chart?: string;
  children?: React.ReactNode;
}

export function Mermaid({ chart, children }: MermaidProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [svgContent, setSvgContent] = useState<string>("");
  const [error, setError] = useState<string | null>(null);
  const [nearViewport, setNearViewport] = useState(false);
  const renderCount = useRef(0);
  const { resolvedTheme } = useTheme();

  const rawId = useId();
  const diagramId = `mermaid-${rawId.replace(/[^a-zA-Z0-9_-]/g, "")}`;

  // Extract raw chart code from prop or child string
  const rawChart = (chart || (typeof children === "string" ? children : "")).trim();

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry?.isIntersecting) return;
      setNearViewport(true);
      observer.disconnect();
    }, { rootMargin: "200px 0px" });
    observer.observe(container);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!nearViewport || !resolvedTheme || !rawChart) return;

    let isCancelled = false;

    async function renderDiagram() {
      try {
        const mermaid = (await import("mermaid")).default;
        if (isCancelled) return;

        const isDark = resolvedTheme === "dark";

        mermaid.initialize({
          startOnLoad: false,
          securityLevel: "strict",
          theme: isDark ? "dark" : "neutral",
          themeVariables: isDark
            ? {
                darkMode: true,
                background: "transparent",
                primaryColor: "#262626",
                primaryTextColor: "#ededed",
                primaryBorderColor: "#404040",
                lineColor: "#737373",
                secondaryColor: "#1f1f1f",
                tertiaryColor: "#171717",
              }
            : {
                darkMode: false,
                background: "transparent",
                primaryColor: "#f4f4f5",
                primaryTextColor: "#18181b",
                primaryBorderColor: "#e4e4e7",
                lineColor: "#a1a1aa",
                secondaryColor: "#fafafa",
                tertiaryColor: "#ffffff",
              },
          fontFamily: "var(--font-jetbrains-mono), monospace",
        });

        // Unique ID per render to avoid Mermaid internal cache collisions
        const renderId = `${diagramId}-${++renderCount.current}`;
        const { svg } = await mermaid.render(renderId, rawChart);

        if (!isCancelled) {
          setError(null);
          setSvgContent(svg);
        }
      } catch (err: unknown) {
        if (!isCancelled) {
          console.error("Mermaid rendering failed:", err);
          setError(err instanceof Error ? err.message : "Failed to render Mermaid diagram");
        }
      }
    }

    renderDiagram();

    return () => {
      isCancelled = true;
    };
  }, [nearViewport, rawChart, resolvedTheme, diagramId]);

  return (
    <div ref={containerRef} className="my-6 min-h-40 p-4 sm:p-6 rounded-2xl bg-white shadow-[0_0_0_1px_rgba(0,0,0,0.06),0_2px_4px_rgba(0,0,0,0.03),0_8px_20px_-4px_rgba(0,0,0,0.06),inset_0_1px_0_rgba(255,255,255,0.9)] dark:bg-zinc-900/90 dark:shadow-[0_0_0_1px_rgba(255,255,255,0.09),0_2px_6px_rgba(0,0,0,0.4),0_12px_28px_-6px_rgba(0,0,0,0.5),inset_0_1px_0_rgba(255,255,255,0.07)] overflow-x-auto flex justify-center items-center">
      {error ? (
        <div className="min-w-0 w-full">
          <p className="text-sm text-destructive">The diagram could not load.</p>
          <pre className="max-w-full overflow-x-auto text-xs">{rawChart}</pre>
        </div>
      ) : svgContent ? (
        <div
          className="min-w-0 w-full flex justify-center [&>svg]:max-w-full [&>svg]:h-auto"
          dangerouslySetInnerHTML={{ __html: svgContent }}
        />
      ) : (
        <div className="w-full text-center text-sm text-muted-foreground">
          <p className={nearViewport ? undefined : "sr-only"} role="status">Loading diagram…</p>
          <noscript><pre className="max-w-full overflow-x-auto text-left text-xs">{rawChart}</pre></noscript>
        </div>
      )}
    </div>
  );
}
