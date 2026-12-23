import { resumePreviewURL } from "@/config/resume";

export function ResumePreview() {
  return (
    <section
      aria-label="Résumé preview"
      className="relative hidden overflow-hidden rounded-2xl border border-border/60 bg-card md:pointer-fine:block"
    >
      <iframe
        src={resumePreviewURL}
        title="Résumé PDF preview"
        loading="lazy"
        className="block h-[min(74svh,48rem)] min-h-80 w-full border-0"
      />
    </section>
  );
}
