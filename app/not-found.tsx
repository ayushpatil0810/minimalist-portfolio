import Link from "next/link";
import { Nav } from "@/components/nav";
import { DepthOutlineButton } from "@/components/ui/depth-outline-button";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "404: Page Not Found",
  description: "The page you're looking for doesn't exist.",
};

export default function NotFound() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Nav />
      <main className="max-w-4xl mx-auto px-6 pt-24 pb-24 flex flex-col items-start">
        {/* Large 404 */}
        <div className="mb-8 select-none">
          <span
            className="text-[8rem] md:text-[12rem] font-bold leading-none tracking-tighter text-border"
            style={{ fontFamily: "var(--font-syne)" }}
          >
            404
          </span>
        </div>

        {/* Message */}
        <div className="flex flex-col gap-3 mb-10 max-w-md">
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
          <DepthOutlineButton asChild size="md" variant="primary" className="rounded-full px-5 font-medium">
            <Link href="/">Go home</Link>
          </DepthOutlineButton>
          <DepthOutlineButton asChild size="md" className="rounded-full px-5 font-medium">
            <Link href="/projects">View projects</Link>
          </DepthOutlineButton>
        </div>

        {/* Subtle footer note */}
        <p className="mt-16 text-[0.7rem] font-mono text-muted-foreground tracking-widest uppercase">
          Error 404 · ayushpatil.in
        </p>
      </main>
    </div>
  );
}
