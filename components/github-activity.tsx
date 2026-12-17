"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRightIcon } from "@phosphor-icons/react";
import { GitHubActivity } from "@/components/ui/github-activity";
import { DepthOutlineButton } from "@/components/ui/depth-outline-button";
import { GitHubMark } from "@/components/github-mark";

const USERNAME = "ayushpatil0810";

export function GithubActivity() {
  const reducedMotion = Boolean(useReducedMotion());

  return (
    <motion.section
      initial={reducedMotion ? false : { y: 5 }}
      whileInView={{ y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={
        reducedMotion
          ? { duration: 0.2 }
          : { type: "spring", bounce: 0, duration: 0.5 }
      }
      className="mb-24"
    >
      <div className="mb-6 flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
        <h2 className="text-[0.72rem] uppercase tracking-[0.2em] text-muted-foreground font-mono">
          GitHub Activity
        </h2>

        <DepthOutlineButton
          asChild
          size="sm"
          className="group h-auto min-h-9 min-w-0 max-w-full py-1.5 font-mono lowercase font-normal text-muted-foreground dark:text-muted-foreground"
        >
          <a
            href={`https://github.com/${USERNAME}`}
            target="_blank"
            rel="noopener noreferrer"
          >
            <GitHubMark className="mr-1.5 size-[13px] shrink-0" />
            <span className="min-w-0 wrap-anywhere">@{USERNAME}</span>
            <span className="w-0 group-hover:w-3 opacity-0 group-hover:opacity-100 overflow-hidden transition-all duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] inline-flex items-center group-hover:ml-1">
              <ArrowUpRightIcon
                size={11}
                className="shrink-0 -translate-x-1 group-hover:translate-x-0 transition-transform duration-200 ease-[cubic-bezier(0.22,1,0.36,1)]"
              />
            </span>
          </a>
        </DepthOutlineButton>
      </div>

      <GitHubActivity
        username={USERNAME}
        showMonths
        cellSize={12}
        className="w-full"
        style={{ width: "100%" }}
      />
    </motion.section>
  );
}
