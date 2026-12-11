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
      <main className="max-w-3xl mx-auto px-6 pt-24 pb-24 flex flex-col items-start">
        {/* Large Error Text */}
        <div className="mb-8 select-none">
          <span
            className="text-[6rem] md:text-[8rem] font-bold leading-none tracking-tighter text-border"
            style={{ fontFamily: "var(--font-syne)" }}
          >
            Error
          </span>
        </div>

        {/* Message */}
        <div className="flex flex-col gap-3 mb-10 max-w-md">
          <h1 className="text-2xl font-semibold tracking-tight">
            Something went wrong
          </h1>
          <p className="text-muted-foreground text-[0.9rem] leading-relaxed">
            An unexpected error occurred. We have logged this issue and will
            look into it.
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
