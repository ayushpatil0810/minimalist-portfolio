import type { MDXComponents } from "mdx/types";
import Link from "next/link";
import Image from "next/image";
import React from "react";
import { Mermaid } from "@/components/mermaid";
import { ScrollRegion } from "@/components/scroll-region";

export function useMDXComponents(components: MDXComponents): MDXComponents {
  return {
    h2: (props) => (
      <h2
        tabIndex={-1}
        className="scroll-mt-24 rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-foreground"
        {...props}
      />
    ),
    TableScroll: ({ children, label }: { children: React.ReactNode; label: string }) => (
      <ScrollRegion label={label} className="my-6 [&_table]:my-0 [&_table]:min-w-[32rem]">
        {children}
      </ScrollRegion>
    ),
    // Custom links: use Next Link for relative, external with noopener
    a: ({ href, children, ...props }) => {
      const isInternal = href && !href.startsWith("//") && (href.startsWith("/") || href.startsWith("#"));
      if (isInternal) {
        return (
          <Link
            href={href}
            className="text-foreground underline underline-offset-4 decoration-border hover:decoration-foreground transition-colors font-medium"
            {...props}
          >
            {children}
          </Link>
        );
      }
      return (
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className="text-foreground underline underline-offset-4 decoration-border hover:decoration-foreground transition-colors font-medium"
          {...props}
        >
          {children}
        </a>
      );
    },
    // Custom images using Next Image where appropriate
    img: (props) => (
      <span className="block my-6 overflow-hidden rounded-2xl bg-white shadow-[0_0_0_1px_rgba(0,0,0,0.06),0_2px_4px_rgba(0,0,0,0.03),0_8px_20px_-4px_rgba(0,0,0,0.06),inset_0_1px_0_rgba(255,255,255,0.9)] dark:bg-zinc-900/90 dark:shadow-[0_0_0_1px_rgba(255,255,255,0.09),0_2px_6px_rgba(0,0,0,0.4),0_12px_28px_-6px_rgba(0,0,0,0.5),inset_0_1px_0_rgba(255,255,255,0.07)]">
        <Image
          sizes="(max-width: 768px) 100vw, 800px"
          width={1200}
          height={675}
          className="w-full h-auto object-cover"
          alt={props.alt || ""}
          src={props.src || ""}
        />
        {props.alt && (
          <span className="block py-2 px-3 text-center text-xs text-muted-foreground font-mono">
            {props.alt}
          </span>
        )}
      </span>
    ),
    // Blockquote
    blockquote: ({ children, ...props }) => (
      <blockquote
        className="my-6 border-l-2 border-foreground/40 pl-4 py-1 italic text-foreground/80 font-normal [&>p]:m-0"
        {...props}
      >
        {children}
      </blockquote>
    ),
    // Code block container - intercept mermaid code blocks
    pre: ({ children, ...props }) => {
      let language: string | undefined;
      if (React.isValidElement(children)) {
        const childProps = children.props as { className?: string; children?: React.ReactNode };
        language = childProps.className?.match(/\blanguage-([\w+-]+)/)?.[1];
        if (language === "mermaid") {
          const chartCode = typeof childProps.children === "string" ? childProps.children : "";
          return <Mermaid chart={chartCode} />;
        }
      }

      return (
        <ScrollRegion
          label={language ? `${language} code example` : "Code example"}
          className="my-5"
          viewportClassName="rounded-2xl bg-neutral-50/95 dark:bg-zinc-900/90 shadow-[0_0_0_1px_rgba(0,0,0,0.06),inset_0_1px_2px_rgba(0,0,0,0.03)] dark:shadow-[0_0_0_1px_rgba(255,255,255,0.09),inset_0_1px_2px_rgba(0,0,0,0.35)]"
        >
          <pre
            className="m-0 min-w-full w-max overflow-visible rounded-none bg-transparent p-4 font-mono text-[0.82rem] leading-relaxed text-foreground/90"
            {...props}
          >
            {children}
          </pre>
        </ScrollRegion>
      );
    },
    code: ({ children, ...props }) => {
      return (
        <code
          className="px-1.5 py-0.5 rounded-md bg-muted/40 border border-border/50 font-mono text-[0.82rem] text-foreground wrap-anywhere"
          {...props}
        >
          {children}
        </code>
      );
    },
    // Allow direct <Mermaid chart="..." /> in MDX
    Mermaid,
    ...components,
  };
}
