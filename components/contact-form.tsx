"use client";

import { useState, useRef, useEffect, useSyncExternalStore, type FormEvent } from "react";
import {
  CheckIcon,
  CopyIcon,
  EnvelopeSimpleIcon,
  PaperPlaneTiltIcon,
} from "@phosphor-icons/react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";
import { depthOutlineButtonClasses } from "@/components/ui/depth-outline-button";
import { LiquidTooltip } from "@/components/ui/liquid-tooltip";

const EMAIL_ADDRESS = "ayushppatil2006@gmail.com";
const CONTACT_KEY = process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY?.trim();
const FIELDS = [
  { name: "name", label: "Name", placeholder: "Your name", requiredMessage: "Enter your name.", maxLength: 100 },
  { name: "email", label: "Email", placeholder: "you@example.com", requiredMessage: "Enter your email address.", maxLength: 254 },
  { name: "message", label: "Message", placeholder: "What’s on your mind?", requiredMessage: "Enter your message.", maxLength: 5000 },
] as const;

type FieldErrors = Partial<Record<(typeof FIELDS)[number]["name"], string | undefined>>;
type Submission = { state: "idle" | "sending" | "sent" | "error"; message: string };

const subscribe = () => () => {};
const FIELD_CLASSES =
  "w-full rounded-xl border border-border bg-muted/40 px-3.5 py-2.5 text-base text-foreground placeholder:text-muted-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground dark:bg-zinc-950/60";

export function ContactForm() {
  const reducedMotion = Boolean(useReducedMotion());
  const ready = useSyncExternalStore(subscribe, () => true, () => false);
  const [submission, setSubmission] = useState<Submission>({ state: "idle", message: "" });
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [copyStatus, setCopyStatus] = useState("");
  const requestRef = useRef<AbortController | null>(null);

  useEffect(() => () => {
    requestRef.current?.abort();
    requestRef.current = null;
  }, []);

  async function handleCopyEmail() {
    try {
      await navigator.clipboard.writeText(EMAIL_ADDRESS);
      setCopyStatus("Email address copied.");
    } catch {
      setCopyStatus("Couldn’t copy the address. You can use the email link.");
    }
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!CONTACT_KEY || requestRef.current) return;

    const form = event.currentTarget;
    const body = new FormData(form);
    const errors: FieldErrors = {};

    for (const field of FIELDS) {
      const value = String(body.get(field.name) ?? "").trim();
      const input = form.elements.namedItem(field.name) as HTMLInputElement | HTMLTextAreaElement;
      if (!value) {
        errors[field.name] = field.requiredMessage;
      } else if (field.name === "email" && input.validity.typeMismatch) {
        errors.email = "Enter a valid email address.";
      } else if (value.length > field.maxLength) {
        errors[field.name] = field.label + " must be " + field.maxLength + " characters or fewer.";
      }
      body.set(field.name, value);
    }

    setFieldErrors(errors);
    const firstError = FIELDS.find(({ name }) => errors[name]);
    if (firstError) {
      setSubmission({ state: "idle", message: "" });
      (form.elements.namedItem(firstError.name) as HTMLElement).focus();
      return;
    }

    const controller = new AbortController();
    requestRef.current = controller;
    const timeout = window.setTimeout(() => controller.abort(), 12000);
    setSubmission({ state: "sending", message: "Sending your message…" });
    body.set("access_key", CONTACT_KEY);
    body.set("subject", "New Contact from Portfolio");
    body.set("from_name", "Portfolio Contact");

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body,
        signal: controller.signal,
      });
      const data: unknown = await response.json().catch(() => null);
      if (requestRef.current !== controller) return;
      if (controller.signal.aborted) {
        setSubmission({ state: "error", message: "The request timed out. You can try again or email me directly." });
      } else if (response.ok && data && typeof data === "object" && "success" in data && data.success === true) {
        form.reset();
        setSubmission({ state: "sent", message: "Your message was sent." });
      } else {
        setSubmission({
          state: "error",
          message: response.status === 429
            ? "Too many attempts. Try again later or email me directly."
            : "Couldn’t send your message. Try again or email me directly.",
        });
      }
    } catch {
      if (requestRef.current !== controller) return;
      setSubmission({
        state: "error",
        message: controller.signal.aborted
          ? "The request timed out. You can try again or email me directly."
          : "Couldn’t connect to the contact service. Try again or email me directly.",
      });
    } finally {
      window.clearTimeout(timeout);
      if (requestRef.current === controller) requestRef.current = null;
    }
  }

  return (
    <motion.section
      id="contact"
      tabIndex={-1}
      aria-labelledby="contact-heading"
      initial={reducedMotion ? false : { y: 5 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={
        reducedMotion
          ? { duration: 0.2 }
          : { type: "spring", bounce: 0, duration: 0.5 }
      }
      className="mb-20 scroll-mt-24 rounded-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-foreground"
    >
      <div className="flex items-center justify-between gap-4 mb-6">
        <h2 id="contact-heading" className="text-[0.72rem] uppercase tracking-[0.2em] text-muted-foreground font-mono">
          Get in Touch
        </h2>
      </div>

      <div className={cn("grid grid-cols-1 items-start gap-8 md:gap-10", CONTACT_KEY && "md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]")}>
        {/* Left: editorial copy + tactile email actions */}
        <div className="flex flex-col gap-4">
          <h3 className="text-xl sm:text-2xl font-semibold tracking-tight text-foreground">
            Let&apos;s build something.
          </h3>

          <p className="text-[0.9rem] leading-relaxed text-muted-foreground">
            Have a project in mind, a question about my work, or just want to
            chat? {CONTACT_KEY ? "Drop a message here or reach out directly by email." : "Send me an email."}
          </p>

          <div className="flex flex-wrap items-center gap-2 pt-1">
            <a
              href={`mailto:${EMAIL_ADDRESS}`}
              className={depthOutlineButtonClasses(
                "sm",
                "h-auto min-h-10 min-w-0 max-w-full px-3.5 py-2 text-left font-mono text-[0.74rem] font-normal text-foreground/85 dark:text-zinc-200 active:scale-[0.97]"
              )}
            >
              <EnvelopeSimpleIcon
                size={15}
                className="shrink-0 text-muted-foreground"
              />
              <span className="min-w-0 wrap-anywhere">{EMAIL_ADDRESS}</span>
            </a>

            <LiquidTooltip
              text={copyStatus === "Email address copied." ? "Copied" : "Copy email"}
              placement="top"
            >
              <button
                type="button"
                onClick={handleCopyEmail}
                aria-label="Copy email address"
                className={depthOutlineButtonClasses(
                  "sm",
                  "size-10 px-0 text-muted-foreground dark:text-muted-foreground active:scale-[0.95]"
                )}
              >
                {copyStatus === "Email address copied." ? (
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
          <p role="status" className="text-xs text-muted-foreground">{copyStatus}</p>
        </div>

        {CONTACT_KEY && (
          <form
            method="post"
            noValidate
            onSubmit={handleSubmit}
            className="rounded-2xl bg-white p-5 shadow-[0_0_0_1px_rgba(0,0,0,0.06),0_2px_4px_rgba(0,0,0,0.03),0_8px_20px_-4px_rgba(0,0,0,0.05)] sm:p-6 dark:bg-zinc-900/90 dark:shadow-[0_0_0_1px_rgba(255,255,255,0.09),0_2px_6px_rgba(0,0,0,0.3)]"
          >
            <fieldset disabled={!ready} className="min-w-0 space-y-4">
              <legend className="sr-only">Send a message</legend>
              <input type="checkbox" name="botcheck" hidden />

              {FIELDS.map((field) => {
                const id = "contact-" + field.name;
                const error = fieldErrors[field.name];
                const inputProps = {
                  id,
                  name: field.name,
                  required: true,
                  maxLength: field.maxLength,
                  placeholder: field.placeholder,
                  "aria-invalid": error ? true : undefined,
                  "aria-describedby": error ? id + "-error" : undefined,
                  className: cn(FIELD_CLASSES, error && "border-destructive"),
                  onChange: () => {
                    if (error) setFieldErrors((previous) => ({ ...previous, [field.name]: undefined }));
                    if (submission.state === "sent") setSubmission({ state: "idle", message: "" });
                  },
                };

                return (
                  <div key={field.name} className="flex flex-col gap-1.5">
                    <label htmlFor={id} className="field-label">
                      {field.label}
                      <span className="ml-1 text-destructive" aria-hidden="true">*</span>
                    </label>
                    {field.name === "message" ? (
                      <textarea {...inputProps} rows={4} />
                    ) : (
                      <input {...inputProps} type={field.name === "email" ? "email" : "text"} autoComplete={field.name} />
                    )}
                    {error && <p id={id + "-error"} className="text-xs text-destructive">{error}</p>}
                  </div>
                );
              })}

              <p className="text-xs text-muted-foreground">
                Web3Forms processes your name, email and message to deliver it to my inbox.
              </p>
              <button
                type="submit"
                disabled={submission.state === "sending"}
                className={depthOutlineButtonClasses("md", "w-full font-medium", "primary")}
              >
                {submission.state === "sent" ? <CheckIcon size={15} aria-hidden /> : <PaperPlaneTiltIcon size={15} aria-hidden />}
                {submission.state === "sending" ? "Sending…" : submission.state === "sent" ? "Message sent" : "Send message"}
              </button>
            </fieldset>
            <p role="status" className={cn("text-sm", submission.message && "mt-3", submission.state === "error" && "text-destructive")}>
              {submission.message}
            </p>
            <noscript><p className="mt-3 text-sm">Use the email link to send a message without JavaScript.</p></noscript>
          </form>
        )}
      </div>
    </motion.section>
  );
}
