"use client";

import { useEffect } from "react";
import Link from "next/link";
import { DepthOutlineButton } from "@/components/ui/depth-outline-button";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="flex-1 bg-background text-foreground">
      <main id="main-content" tabIndex={-1} className="recovery-layout">
        {/* Large Error Text */}
        <div aria-hidden="true" className="pointer-events-none mb-4 select-none">
          <span
            className="text-[clamp(3.5rem,min(18vw,15svh),10rem)] font-bold leading-none tracking-tighter text-muted-foreground/70"
            style={{ fontFamily: "var(--font-syne)" }}
          >
            Error
          </span>
        </div>

        {/* Message */}
        <div className="mb-6 flex max-w-md flex-col gap-3">
          <h1 className="text-2xl font-semibold tracking-tight">
            Something went wrong
          </h1>
          <p className="text-muted-foreground text-[0.9rem] leading-relaxed">
            This page couldn&apos;t load. Try again or return to the homepage.
          </p>
        </div>

        {/* Action options */}
        <div className="flex items-center gap-3 flex-wrap">
          <DepthOutlineButton
            size="md"
            variant="primary"
            className="px-5 font-medium active:scale-[0.97]"
            onClick={() => reset()}
          >
            Try again
          </DepthOutlineButton>
          <DepthOutlineButton
            asChild
            size="md"
            className="px-5 font-medium active:scale-[0.97]"
          >
            <Link href="/">Go home</Link>
          </DepthOutlineButton>
        </div>
      </main>
    </div>
  );
}
