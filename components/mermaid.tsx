"use client";

import React, {
  useEffect,
  useRef,
  useState,
  useId,
  useSyncExternalStore,
} from "react";
import { useTheme } from "next-themes";

const emptySubscribe = () => () => {};

interface MermaidProps {
  chart?: string;
  children?: React.ReactNode;
}

export function Mermaid({ chart, children }: MermaidProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [svgContent, setSvgContent] = useState<string>("");
  const [error, setError] = useState<string | null>(null);
  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false,
  );
  const { resolvedTheme } = useTheme();

  const rawId = useId();
  const diagramId = `mermaid-${rawId.replace(/[^a-zA-Z0-9_-]/g, "")}`;

  // Extract raw chart code from prop or child string
  const rawChart = (chart || (typeof children === "string" ? children : "")).trim();

  useEffect(() => {
    if (!mounted || !rawChart) return;

    let isCancelled = false;

    async function renderDiagram() {
      try {
        setError(null);
        const mermaid = (await import("mermaid")).default;

        const isDark = resolvedTheme === "dark";

        mermaid.initialize({
          startOnLoad: false,
          securityLevel: "loose",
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
        const renderId = `${diagramId}-${Date.now()}`;
        const { svg } = await mermaid.render(renderId, rawChart);

        if (!isCancelled) {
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
  }, [mounted, rawChart, resolvedTheme, diagramId]);

  if (!mounted) {
    return (
      <div className="my-6 p-6 rounded-2xl bg-white dark:bg-zinc-900/90 shadow-[0_0_0_1px_rgba(0,0,0,0.06),0_2px_4px_rgba(0,0,0,0.03)] dark:shadow-[0_0_0_1px_rgba(255,255,255,0.09),0_2px_6px_rgba(0,0,0,0.4)] animate-pulse h-40 flex items-center justify-center text-xs text-muted-foreground font-mono">
        Loading diagram...
      </div>
    );
  }

  if (error) {
    return (
      <div className="my-6 p-4 rounded-2xl border border-destructive/40 bg-destructive/10 text-destructive text-xs font-mono">
        <p className="font-semibold mb-1">Mermaid Syntax Error:</p>
        <p className="opacity-90">{error}</p>
        <pre className="mt-2 p-2 rounded-lg bg-background/50 overflow-x-auto text-[0.75rem]">
          {rawChart}
        </pre>
      </div>
    );
  }

  return (
    <div className="my-6 p-4 sm:p-6 rounded-2xl bg-white shadow-[0_0_0_1px_rgba(0,0,0,0.06),0_2px_4px_rgba(0,0,0,0.03),0_8px_20px_-4px_rgba(0,0,0,0.06),inset_0_1px_0_rgba(255,255,255,0.9)] dark:bg-zinc-900/90 dark:shadow-[0_0_0_1px_rgba(255,255,255,0.09),0_2px_6px_rgba(0,0,0,0.4),0_12px_28px_-6px_rgba(0,0,0,0.5),inset_0_1px_0_rgba(255,255,255,0.07)] overflow-x-auto flex justify-center items-center">
      <div
        ref={containerRef}
        className="w-full flex justify-center [&>svg]:max-w-full [&>svg]:h-auto"
        dangerouslySetInnerHTML={{ __html: svgContent }}
      />
    </div>
  );
}
