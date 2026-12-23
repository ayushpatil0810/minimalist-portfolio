"use client";

import React, {
  useEffect,
  useRef,
  useState,
  useId,
} from "react";
import { useTheme } from "next-themes";
import { ScrollRegion } from "@/components/scroll-region";

interface MermaidProps {
  chart?: string;
  children?: React.ReactNode;
}

export function Mermaid({ chart, children }: MermaidProps) {
  const containerRef = useRef<HTMLElement>(null);
  const [diagram, setDiagram] = useState<{ svg: string; minWidth: number }>();
  const [error, setError] = useState<string | null>(null);
  const [nearViewport, setNearViewport] = useState(false);
  const renderCount = useRef(0);
  const { resolvedTheme } = useTheme();

  const rawId = useId();
  const diagramId = `mermaid-${rawId.replace(/[^a-zA-Z0-9_-]/g, "")}`;

  // Extract raw chart code from prop or child string
  const rawChart = (chart || (typeof children === "string" ? children : "")).trim();
  const title = rawChart.match(/^\s*accTitle:\s*(.+)$/m)?.[1]?.trim() ?? "Architecture diagram";
  const description = rawChart.match(/^\s*accDescr:\s*(.+)$/m)?.[1]?.trim();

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
          theme: "base",
          themeCSS: ".node rect { filter: none !important; }",
          flowchart: { nodeSpacing: 20, rankSpacing: 32, padding: 9, curve: "basis" },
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
          fontFamily: "var(--font-portfolio-sans), sans-serif",
        });

        // Unique ID per render to avoid Mermaid internal cache collisions
        const renderId = `${diagramId}-${++renderCount.current}`;
        const { svg } = await mermaid.render(renderId, rawChart);

        if (!isCancelled) {
          // Mermaid serializes HTML labels inside foreignObject elements.
          const svgElement = new DOMParser().parseFromString(svg, "text/html").querySelector("svg");
          const width = Number(svgElement?.getAttribute("viewBox")?.trim().split(/[\s,]+/)[2]);
          if (!Number.isFinite(width) || width <= 0) throw new Error("Missing diagram viewBox");

          setError(null);
          // Keep Mermaid's default 16px labels above 12px when the drawing scales down.
          setDiagram({ svg, minWidth: Math.ceil(width * 0.8) });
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
    <figure ref={containerRef} className="not-prose my-7 min-w-0 rounded-xl border border-border bg-card p-4 sm:p-5">
      <figcaption className="mb-3 text-sm leading-relaxed text-muted-foreground">
        <p className="font-medium text-foreground">{title}</p>
        {description && <p className="mt-1">{description}</p>}
      </figcaption>
      {error ? (
        <p className="text-sm text-destructive" role="status">The diagram could not load.</p>
      ) : diagram ? (
        <ScrollRegion label={title} scrollBothAxes initialTarget=".node">
          <div
            className="[&>svg]:mx-auto [&>svg]:h-auto [&>svg]:w-full"
            style={{ minWidth: diagram.minWidth }}
            dangerouslySetInnerHTML={{ __html: diagram.svg }}
          />
        </ScrollRegion>
      ) : (
        nearViewport && (
          <p className="grid min-h-28 place-items-center text-sm text-muted-foreground" role="status">
            Loading diagram…
          </p>
        )
      )}
    </figure>
  );
}
