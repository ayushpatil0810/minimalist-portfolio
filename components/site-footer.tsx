import Link from "next/link";
import { FooterAnimation } from "@/components/footer-animation";
import { SocialLinks } from "@/components/social-links";

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <FooterAnimation className="mx-auto w-full max-w-3xl px-6 pb-16 md:pb-24">
      <div className="mt-14 flex flex-col items-start justify-between gap-6 border-t border-border/50 pt-8 sm:flex-row sm:items-center">
        {/* Left: brand + copyright */}
        <div className="flex flex-col gap-1">
          <Link
            href="/"
            className="w-fit text-foreground font-sans text-[0.9375rem] font-semibold tracking-[-0.02em] lowercase [@media(hover:hover)_and_(pointer:fine)]:hover:opacity-70 transition-opacity duration-150 ease-[var(--ease-out)] rounded-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-900 dark:focus-visible:outline-zinc-100"
          >
            ayush patil
          </Link>
          <span className="text-[0.72rem] font-mono text-muted-foreground tracking-tight">
            © {year} Ayush Patil
          </span>
        </div>

        {/* Right: monochrome DepthOutline social buttons with LiquidTooltip */}
        <SocialLinks tooltipPlacement="top" />
      </div>
    </FooterAnimation>
  );
}
