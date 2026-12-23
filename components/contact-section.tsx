"use client";

import { useEffect, useState } from "react";
import { CheckIcon, CopyIcon } from "@phosphor-icons/react";
import { Monogram } from "@/components/monogram";
import { LiquidTooltip } from "@/components/ui/liquid-tooltip";
import styles from "./home.module.css";

const EMAIL_ADDRESS = "ayushppatil2006@gmail.com";
const COPIED_MESSAGE = "Email address copied.";

export function ContactSection() {
  const [copyStatus, setCopyStatus] = useState("");
  const copied = copyStatus === COPIED_MESSAGE;

  useEffect(() => {
    if (!copyStatus) return;
    const timer = window.setTimeout(() => setCopyStatus(""), 3000);
    return () => window.clearTimeout(timer);
  }, [copyStatus]);

  async function handleCopyEmail() {
    try {
      await navigator.clipboard.writeText(EMAIL_ADDRESS);
      setCopyStatus(COPIED_MESSAGE);
    } catch {
      setCopyStatus("Couldn’t copy the address. You can use the email link.");
    }
  }

  return (
    <section
      id="contact"
      tabIndex={-1}
      aria-labelledby="contact-heading"
      className={`${styles.contact} scroll-mt-24 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-foreground`}
    >
      <h2 id="contact-heading">Get in touch</h2>
      <div className={styles.address}>
        <a href={`mailto:${EMAIL_ADDRESS}`}>
          {EMAIL_ADDRESS}
          <span className={styles.envelope} aria-hidden>
            <span><Monogram width={36} ink="#222" /></span>
          </span>
        </a>
        <LiquidTooltip text={copied ? "Copied" : "Copy email"} placement="top">
          <button type="button" onClick={handleCopyEmail} aria-label="Copy email address" className="icon-link cursor-pointer">
            {copied ? (
              <CheckIcon size={17} weight="bold" className="text-emerald-600 dark:text-emerald-400" />
            ) : (
              <CopyIcon size={17} />
            )}
          </button>
        </LiquidTooltip>
      </div>
      <p role="status" className="min-h-4 text-xs text-muted-foreground">{copyStatus}</p>
    </section>
  );
}
