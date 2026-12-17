"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import { socials } from "@/config/socials";
import { depthOutlineButtonClasses } from "@/components/ui/depth-outline-button";
import { LiquidTooltip } from "@/components/ui/liquid-tooltip";
import { GitHubMark } from "@/components/github-mark";

const socialBrandIcons: Record<string, ReactNode> = {
  Email: (
    <svg
      viewBox="-0.5 -0.5 25 25"
      fill="currentColor"
      className="w-[16px] h-[16px] shrink-0 overflow-visible"
      aria-hidden="true"
    >
      <path d="M24 5.457v13.909c0 .904-.732 1.636-1.636 1.636h-3.819V11.73L12 16.64l-6.545-4.91v9.273H1.636A1.636 1.636 0 0 1 0 19.366V5.457c0-2.023 2.309-3.178 3.927-1.964L5.455 4.64 12 9.548l6.545-4.91 1.528-1.145C21.69 2.28 24 3.434 24 5.457z" />
    </svg>
  ),
  GitHub: <GitHubMark className="w-[16px] h-[16px]" />,
  LinkedIn: (
    <svg
      viewBox="-0.5 -0.5 25 25"
      fill="currentColor"
      className="w-[16px] h-[16px] shrink-0 overflow-visible"
      aria-hidden="true"
    >
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  ),
  "Twitter / X": (
    <svg
      viewBox="-0.5 -0.5 25 25"
      fill="currentColor"
      className="w-[15px] h-[15px] shrink-0 overflow-visible"
      aria-hidden="true"
    >
      <path d="M14.234 10.162 22.977 0h-2.072l-7.591 8.824L7.251 0H.258l9.168 13.343L.258 24H2.33l8.016-9.318L16.749 24h6.993zm-2.837 3.299-.929-1.329L3.076 1.56h3.182l5.965 8.532.929 1.329 7.754 11.09h-3.182z" />
    </svg>
  ),
};

/** Monochrome social icon buttons with shared DepthOutlineButton surface and LiquidTooltip. */
export function SocialLinks({
  tooltipPlacement = "top",
  children,
}: {
  tooltipPlacement?: "top" | "bottom";
  children?: ReactNode;
}) {
  return (
    <div className="flex flex-wrap items-center gap-2">
      {socials.slice(0, 4).map(({ href, icon: Icon, label }) => (
        <LiquidTooltip key={label} text={label} placement={tooltipPlacement}>
          <Link
            href={href}
            target={href.startsWith("http") ? "_blank" : undefined}
            rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
            aria-label={label}
            className={depthOutlineButtonClasses(
              "sm",
              "size-10 shrink-0 px-0 text-muted-foreground dark:text-muted-foreground active:scale-[0.97]"
            )}
          >
            {socialBrandIcons[label] ?? <Icon size={15} />}
          </Link>
        </LiquidTooltip>
      ))}
      {children}
    </div>
  );
}
