"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRightIcon } from "@phosphor-icons/react";
import { GitHubActivity } from "@/components/ui/github-activity";
import { DepthOutlineButton } from "@/components/ui/depth-outline-button";

const USERNAME = "ayushpatil0810";

export function GithubActivity() {
  const reducedMotion = Boolean(useReducedMotion());

  return (
    <motion.section
      initial={reducedMotion ? false : { opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={
        reducedMotion
          ? { duration: 0.2 }
          : { type: "spring", bounce: 0, duration: 0.5 }
      }
      className="mb-24"
    >
      <div className="flex items-center justify-between gap-4 mb-6">
        <h2 className="text-[0.72rem] uppercase tracking-[0.2em] text-muted-foreground font-mono">
          GitHub Activity
        </h2>

        <DepthOutlineButton
          asChild
          size="sm"
          className="group font-mono lowercase font-normal text-muted-foreground dark:text-muted-foreground"
        >
          <a
            href={`https://github.com/${USERNAME}`}
            target="_blank"
            rel="noopener noreferrer"
          >
            <svg
              viewBox="-0.5 -0.5 25 25"
              fill="currentColor"
              className="w-[13px] h-[13px] mr-1.5 shrink-0 overflow-visible"
              aria-hidden="true"
            >
              <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
            </svg>
            <span>@{USERNAME}</span>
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
