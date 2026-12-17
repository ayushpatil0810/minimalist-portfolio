"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { resumeURL } from "@/config/resume";
import { cn } from "@/lib/utils";

const previewMedia = "(min-width: 48rem) and (pointer: fine)";

function subscribeToPreviewSize(onChange: () => void) {
  const media = window.matchMedia(previewMedia);
  media.addEventListener("change", onChange);
  return () => media.removeEventListener("change", onChange);
}

function canEmbedPdf() {
  return window.matchMedia(previewMedia).matches && navigator.pdfViewerEnabled !== false;
}

type PreviewState =
  | { state: "loading" | "unavailable" }
  | { state: "opening" | "ready"; url: string };

function DesktopResumePreview() {
  const [preview, setPreview] = useState<PreviewState>({ state: "loading" });
  const timeoutRef = useRef<number>(0);

  useEffect(() => {
    const controller = new AbortController();
    let objectUrl: string | undefined;
    const timeout = window.setTimeout(() => {
      controller.abort();
      setPreview({ state: "unavailable" });
    }, 8000);
    timeoutRef.current = timeout;

    async function loadPdf() {
      try {
        const response = await fetch(resumeURL, { signal: controller.signal });
        if (!response.ok) throw new Error("PDF request failed");

        const pdf = await response.blob();
        if (pdf.type !== "application/pdf" || (await pdf.slice(0, 5).text()) !== "%PDF-") {
          throw new Error("Response is not a PDF");
        }
        if (controller.signal.aborted) return;
        objectUrl = URL.createObjectURL(pdf);
        setPreview({ state: "opening", url: objectUrl });
      } catch {
        if (controller.signal.aborted) return;
        window.clearTimeout(timeout);
        setPreview({ state: "unavailable" });
      }
    }

    void loadPdf();
    return () => {
      controller.abort();
      window.clearTimeout(timeout);
      if (objectUrl) URL.revokeObjectURL(objectUrl);
    };
  }, []);

  const ready = preview.state === "ready";
  const unavailable = preview.state === "unavailable";

  return (
    <section aria-label="Résumé preview" className="relative overflow-hidden rounded-2xl border border-border/60 bg-card">
      <p role="status" className={cn("px-4 py-5 text-sm text-muted-foreground", ready && "sr-only")}>
        {ready
          ? "Résumé preview loaded."
          : unavailable
            ? "The preview is unavailable. Open or download the résumé PDF using the links above."
            : "Loading résumé preview…"}
      </p>
      {"url" in preview && (
        <iframe
          src={preview.url + "#navpanes=0&view=FitH"}
          title="Résumé PDF preview"
          tabIndex={ready ? undefined : -1}
          aria-hidden={ready ? undefined : true}
          className={cn(
            "block h-[min(74svh,48rem)] min-h-80 w-full border-0",
            !ready && "pointer-events-none absolute inset-0 opacity-0",
          )}
          onLoad={() => {
            window.clearTimeout(timeoutRef.current);
            setPreview(current => current.state === "opening" ? { state: "ready", url: current.url } : current);
          }}
          onError={() => {
            window.clearTimeout(timeoutRef.current);
            setPreview({ state: "unavailable" });
          }}
        />
      )}
    </section>
  );
}

export function ResumePreview() {
  const canEmbed = useSyncExternalStore(subscribeToPreviewSize, canEmbedPdf, () => false);
  return canEmbed ? <DesktopResumePreview /> : null;
}
