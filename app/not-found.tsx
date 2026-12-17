import Link from "next/link";
import { depthOutlineButtonClasses } from "@/lib/button-classes";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "404: Page Not Found",
  description: "The page you're looking for doesn't exist.",
};

export default function NotFound() {
  return (
    <div className="flex-1 bg-background text-foreground">
      <main id="main-content" tabIndex={-1} className="recovery-layout">
        {/* Large 404 */}
        <div aria-hidden="true" className="pointer-events-none mb-4 select-none">
          <span
            className="text-[clamp(3.5rem,min(18vw,15svh),10rem)] font-bold leading-none tracking-tighter text-muted-foreground/70"
            style={{ fontFamily: "var(--font-syne)" }}
          >
            404
          </span>
        </div>

        {/* Message */}
        <div className="mb-6 flex max-w-md flex-col gap-3">
          <h1 className="text-2xl font-semibold tracking-tight">
            Page not found
          </h1>
          <p className="text-muted-foreground text-[0.9rem] leading-relaxed">
            This route doesn&apos;t exist. It might have been moved, deleted, or
            you may have mistyped the URL.
          </p>
        </div>

        {/* Navigation options */}
        <div className="flex items-center gap-3 flex-wrap">
          <Link
            href="/"
            className={depthOutlineButtonClasses(
              "md",
              "px-5 font-medium active:scale-[0.97]",
              "primary",
            )}
          >
            Go home
          </Link>
          <Link
            href="/projects"
            className={depthOutlineButtonClasses(
              "md",
              "px-5 font-medium active:scale-[0.97]",
            )}
          >
            View projects
          </Link>
        </div>

      </main>
    </div>
  );
}
