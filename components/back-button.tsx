"use client";

import { useRouter } from "next/navigation";
import { ArrowLeftIcon } from "@phosphor-icons/react";
import { depthOutlineButtonClasses } from "@/components/ui/depth-outline-button";

export function BackButton() {
  const router = useRouter();

  return (
    <button
      type="button"
      onClick={() => router.back()}
      className={depthOutlineButtonClasses(
        "sm",
        "w-fit gap-1.5 font-mono lowercase font-normal text-muted-foreground dark:text-muted-foreground active:scale-[0.97]",
      )}
    >
      <ArrowLeftIcon size={13} />
      <span>go back</span>
    </button>
  );
}
