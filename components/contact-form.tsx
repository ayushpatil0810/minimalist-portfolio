"use client";

import { useState, useRef, useEffect, type FormEvent } from "react";
import {
  CheckIcon,
  CopyIcon,
  EnvelopeSimpleIcon,
  PaperPlaneTiltIcon,
} from "@phosphor-icons/react";
import { motion, useReducedMotion } from "framer-motion";
import toast from "react-hot-toast";
import { cn } from "@/lib/utils";
import { depthOutlineButtonClasses } from "@/components/ui/depth-outline-button";
import { LiquidTooltip } from "@/components/ui/liquid-tooltip";
import { EASE_OUT } from "@/lib/ease";

type Web3FormsResponse = {
  success?: boolean;
  message?: string;
};

const EMAIL_ADDRESS = "ayushppatil2006@gmail.com";

const FIELD_CLASSES =
  "w-full rounded-xl px-3.5 py-2.5 text-[0.875rem] text-foreground placeholder:text-muted-foreground/70 bg-neutral-50/90 dark:bg-zinc-950/60 border border-black/[0.08] dark:border-white/[0.09] shadow-[inset_0_1px_2px_rgba(0,0,0,0.04)] dark:shadow-[inset_0_1px_2px_rgba(0,0,0,0.35)] outline-none focus:bg-white dark:focus:bg-zinc-900 focus:border-foreground/40 focus:ring-2 focus:ring-foreground/10 transition-[background-color,border-color,box-shadow] duration-150 ease-[var(--ease-out)]";

export function ContactForm() {
  const reducedMotion = Boolean(useReducedMotion());
  const [loading, setLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [copied, setCopied] = useState(false);
  const [errorField, setErrorField] = useState<string | null>(null);
  const copyTimerRef = useRef<number | null>(null);
  const successTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current !== null) window.clearTimeout(copyTimerRef.current);
      if (successTimerRef.current !== null) window.clearTimeout(successTimerRef.current);
    };
  }, []);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL_ADDRESS);
      setCopied(true);
      toast.success("Email copied to clipboard");
      if (copyTimerRef.current !== null) window.clearTimeout(copyTimerRef.current);
      copyTimerRef.current = window.setTimeout(() => setCopied(false), 2000);
    } catch {
      toast.error("Couldn't copy email");
    }
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;

    if (loading) return;

    const accessKey = process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY;

    if (!accessKey) {
      toast.error("Contact service key is missing. Please contact via email.");
      return;
    }

    const formData = new FormData(e.currentTarget);
    const name = formData.get("name")?.toString().trim();
    const email = formData.get("email")?.toString().trim();
    const message = formData.get("message")?.toString().trim();

    if (!name) {
      setErrorField("name");
      toast.error("Please enter your name");
      return;
    }
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setErrorField("email");
      toast.error("Please enter a valid email address");
      return;
    }
    if (!message) {
      setErrorField("message");
      toast.error("Please enter a message");
      return;
    }

    setLoading(true);

    formData.append("access_key", accessKey);
    formData.append("subject", "New Contact from Portfolio");
    formData.append("from_name", "Portfolio Contact");

    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData,
      });

      let data: Web3FormsResponse = {};
      try {
        data = await res.json();
      } catch {}

      if (res.ok && data.success === true) {
        setIsSuccess(true);
        toast.success("Message sent successfully.");
        form.reset();
        if (successTimerRef.current !== null) {
          window.clearTimeout(successTimerRef.current);
        }
        successTimerRef.current = window.setTimeout(() => setIsSuccess(false), 3000);
      } else {
        toast.error(data.message || "Something went wrong. Please try again.");
      }
    } catch {
      toast.error("Network error. Please try again.");
    }

    setLoading(false);
  };

  const shakeAnimation = (field: string) =>
    errorField === field && !reducedMotion
      ? { x: [0, -6, 6, -4, 4, -2, 2, 0] }
      : { x: 0 };

  return (
    <motion.section
      initial={{ opacity: 0, y: reducedMotion ? 0 : 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={
        reducedMotion
          ? { duration: 0.2 }
          : { type: "spring", bounce: 0, duration: 0.5 }
      }
      className="mb-20"
    >
      <div className="flex items-center justify-between gap-4 mb-6">
        <h2 className="text-[0.72rem] uppercase tracking-[0.2em] text-muted-foreground font-mono">
          Get in Touch
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-[0.9fr_1.1fr] gap-8 md:gap-10 items-start">
        {/* Left: editorial copy + tactile email actions */}
        <div className="flex flex-col gap-4">
          <h3 className="text-xl sm:text-2xl font-semibold tracking-tight text-foreground">
            Let&apos;s build something.
          </h3>

          <p className="text-[0.9rem] leading-relaxed text-muted-foreground">
            Have a project in mind, a question about my work, or just want to
            chat? Drop a message here or reach out directly by email.
          </p>

          <div className="flex flex-wrap items-center gap-2 pt-1">
            <a
              href={`mailto:${EMAIL_ADDRESS}`}
              className={depthOutlineButtonClasses(
                "sm",
                "px-3.5 font-mono text-[0.74rem] font-normal text-foreground/85 dark:text-zinc-200 active:scale-[0.97]"
              )}
            >
              <EnvelopeSimpleIcon
                size={15}
                weight="duotone"
                className="shrink-0 text-muted-foreground"
              />
              <span>{EMAIL_ADDRESS}</span>
            </a>

            <LiquidTooltip
              text={copied ? "Copied" : "Copy email"}
              placement="top"
            >
              <button
                type="button"
                onClick={handleCopyEmail}
                aria-label="Copy email address"
                className={depthOutlineButtonClasses(
                  "sm",
                  "w-9 px-0 text-muted-foreground dark:text-muted-foreground active:scale-[0.95]"
                )}
              >
                {copied ? (
                  <CheckIcon
                    size={14}
                    weight="bold"
                    className="text-emerald-600 dark:text-emerald-400"
                  />
                ) : (
                  <CopyIcon size={14} />
                )}
              </button>
            </LiquidTooltip>
          </div>
        </div>

        {/* Right: raised tactile card with recessed inputs */}
        <form
          onSubmit={handleSubmit}
          className="rounded-2xl p-5 sm:p-6 space-y-4 bg-white shadow-[0_0_0_1px_rgba(0,0,0,0.06),0_2px_4px_rgba(0,0,0,0.03),0_8px_20px_-4px_rgba(0,0,0,0.06),inset_0_1px_0_rgba(255,255,255,0.9)] dark:bg-zinc-900/90 dark:shadow-[0_0_0_1px_rgba(255,255,255,0.09),0_2px_6px_rgba(0,0,0,0.4),0_12px_28px_-6px_rgba(0,0,0,0.5),inset_0_1px_0_rgba(255,255,255,0.07)]"
        >
          {/* Honeypot */}
          <input type="checkbox" name="botcheck" style={{ display: "none" }} />

          <motion.div
            animate={shakeAnimation("name")}
            transition={{ duration: 0.25, ease: EASE_OUT }}
            onAnimationComplete={() => {
              if (errorField === "name") setErrorField(null);
            }}
            className="flex flex-col gap-1.5"
          >
            <label
              htmlFor="contact-name"
              className="text-[0.65rem] font-mono uppercase tracking-[0.18em] text-muted-foreground"
            >
              Name
              <span className="text-red-500 ml-1" aria-hidden="true">
                *
              </span>
            </label>
            <input
              type="text"
              id="contact-name"
              name="name"
              autoComplete="name"
              placeholder="Your name"
              required
              aria-required="true"
              className={cn(
                FIELD_CLASSES,
                errorField === "name" &&
                  "border-red-500/80 text-red-500 focus:border-red-500 focus:ring-red-500/15"
              )}
            />
          </motion.div>

          <motion.div
            animate={shakeAnimation("email")}
            transition={{ duration: 0.25, ease: EASE_OUT }}
            onAnimationComplete={() => {
              if (errorField === "email") setErrorField(null);
            }}
            className="flex flex-col gap-1.5"
          >
            <label
              htmlFor="contact-email"
              className="text-[0.65rem] font-mono uppercase tracking-[0.18em] text-muted-foreground"
            >
              Email
              <span className="text-red-500 ml-1" aria-hidden="true">
                *
              </span>
            </label>
            <input
              type="email"
              id="contact-email"
              name="email"
              autoComplete="email"
              placeholder="you@example.com"
              required
              aria-required="true"
              className={cn(
                FIELD_CLASSES,
                errorField === "email" &&
                  "border-red-500/80 text-red-500 focus:border-red-500 focus:ring-red-500/15"
              )}
            />
          </motion.div>

          <motion.div
            animate={shakeAnimation("message")}
            transition={{ duration: 0.25, ease: EASE_OUT }}
            onAnimationComplete={() => {
              if (errorField === "message") setErrorField(null);
            }}
            className="flex flex-col gap-1.5"
          >
            <label
              htmlFor="contact-message"
              className="text-[0.65rem] font-mono uppercase tracking-[0.18em] text-muted-foreground"
            >
              Message
              <span className="text-red-500 ml-1" aria-hidden="true">
                *
              </span>
            </label>
            <textarea
              id="contact-message"
              name="message"
              rows={4}
              placeholder="What's on your mind?"
              required
              aria-required="true"
              className={cn(
                FIELD_CLASSES,
                "resize-none",
                errorField === "message" &&
                  "border-red-500/80 text-red-500 focus:border-red-500 focus:ring-red-500/15"
              )}
            />
          </motion.div>

          <button
            type="submit"
            disabled={loading || isSuccess}
            className={cn(
              depthOutlineButtonClasses(
                "md",
                "w-full font-medium tracking-[-0.01em] active:scale-[0.985] disabled:opacity-90",
                "primary"
              ),
              isSuccess &&
                "bg-emerald-600 text-white hover:bg-emerald-600 hover:text-white dark:bg-emerald-500 dark:text-zinc-950 dark:hover:bg-emerald-500 dark:hover:text-zinc-950"
            )}
          >
            {isSuccess ? (
              <>
                <motion.svg
                  viewBox="0 0 24 24"
                  className="w-4 h-4 stroke-current fill-none stroke-[2.5]"
                  initial={reducedMotion ? false : { rotate: -60, scale: 0.7 }}
                  animate={{ rotate: 0, scale: 1 }}
                  transition={
                    reducedMotion
                      ? { duration: 0.15 }
                      : { type: "spring", bounce: 0.25, duration: 0.4 }
                  }
                >
                  <motion.path
                    d="M4 12.5l5.5 5.5L20 6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    initial={reducedMotion ? false : { pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{
                      duration: reducedMotion ? 0 : 0.35,
                      ease: EASE_OUT,
                      delay: reducedMotion ? 0 : 0.05,
                    }}
                  />
                </motion.svg>
                <span>Message sent</span>
              </>
            ) : loading ? (
              <span>Sending…</span>
            ) : (
              <>
                <PaperPlaneTiltIcon
                  size={15}
                  weight="duotone"
                  className="shrink-0"
                />
                <span>Send message</span>
              </>
            )}
          </button>
        </form>
      </div>
    </motion.section>
  );
}
