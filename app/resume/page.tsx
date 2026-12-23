import { SiteFooter } from "@/components/site-footer";
import { ResumePreview } from "@/components/resume-preview";
import Link from "next/link";
import { depthOutlineButtonClasses } from "@/lib/button-classes";
import { resumeURL } from "@/config/resume";
import type { Metadata } from "next";
import { defaultSocialImage, siteOrigin } from "@/config/site";

export const metadata: Metadata = {
  title: "Resume",
  description: "View my resume and work experience.",
  alternates: {
    canonical: "/resume",
  },
  openGraph: {
    images: [defaultSocialImage],
    type: "website",
    locale: "en_US",
    url: `${siteOrigin}/resume`,
    title: "Resume | Ayush Patil",
    description: "View my resume and work experience.",
  },
  twitter: {
    images: [defaultSocialImage],
    card: "summary_large_image",
    title: "Resume | Ayush Patil",
    description: "View my resume and work experience.",
  },
};

export default function ResumePage() {
  return (
    <div className="flex-1 bg-background text-foreground font-sans flex flex-col">
      <main id="main-content" tabIndex={-1} className="max-w-3xl w-full mx-auto px-6 pt-8 flex flex-col gap-4 flex-1">
        <Link href="/" className="section-link w-fit">
          Home
        </Link>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-2">
          <h1 className="text-[2rem] md:text-[2.4rem] font-semibold tracking-[-0.03em] leading-[1.1] text-foreground">
            Resume
          </h1>
          <div className="flex items-center gap-3 flex-wrap">
            <a
              href={resumeURL}
              download="Ayush_Patil_Resume.pdf"
              className={depthOutlineButtonClasses(
                "sm",
                "px-4 font-medium active:scale-[0.97]",
                "primary",
              )}
            >
              Download PDF
            </a>
            <a
              href={resumeURL}
              target="_blank"
              rel="noopener noreferrer"
              className={depthOutlineButtonClasses(
                "sm",
                "px-4 font-medium active:scale-[0.97]",
              )}
            >
              Open PDF
            </a>
          </div>
        </div>

        <ResumePreview />
        <a href="#main-content" className="hidden w-fit self-end rounded-sm text-sm text-muted-foreground hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground md:inline-flex">
          Back to top
        </a>
      </main>
      <SiteFooter />
    </div>
  );
}
