import { SiteFooter } from "@/components/site-footer";
import { ResumePreview } from "@/components/resume-preview";
import Link from "next/link";
import { depthOutlineButtonClasses } from "@/lib/button-classes";
import { resumeDownloadURL, resumeURL } from "@/config/resume";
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
      <main id="main-content" tabIndex={-1} className="portfolio-page detail-page flex flex-1 flex-col">
        <Link href="/" className="section-link page-back w-fit">
          Home
        </Link>

        <div className="mb-8 flex flex-col justify-between gap-6 sm:mb-10 sm:flex-row sm:items-center">
          <h1>Resume</h1>
          <div className="flex items-center gap-3 flex-wrap">
            <a
              href={resumeDownloadURL}
              target="_blank"
              rel="noopener noreferrer"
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
        <a href="#main-content" className="mt-5 hidden w-fit self-end rounded-sm text-sm text-muted-foreground hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground md:inline-flex">
          Back to top
        </a>
      </main>
      <SiteFooter />
    </div>
  );
}
