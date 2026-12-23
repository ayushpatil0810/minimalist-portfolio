"use client";

import { useRouter } from "next/navigation";
import { depthOutlineButtonClasses } from "@/components/ui/depth-outline-button";

export function BackButton() {
  const router = useRouter();

  return (
    <button
      type="button"
      onClick={() => router.back()}
      className={depthOutlineButtonClasses(
        "sm",
        "w-fit font-mono lowercase font-normal text-muted-foreground dark:text-muted-foreground active:scale-[0.97]",
      )}
    >
      go back
    </button>
  );
}
