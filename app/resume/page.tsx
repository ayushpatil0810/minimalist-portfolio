import { SiteFooter } from "@/components/site-footer";
import { GoToTop } from "@/components/go-to-top";
import Link from "next/link";
import { depthOutlineButtonClasses } from "@/lib/button-classes";
import { resumeURL } from "@/config/resume";
import {
  ArrowUpRightIcon,
  ArrowLeftIcon,
  DownloadSimpleIcon,
} from "@phosphor-icons/react/dist/ssr";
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
    <div className="flex-1 bg-background text-foreground transition-colors duration-500 font-sans flex flex-col">
      <main className="max-w-3xl w-full mx-auto px-6 pt-8 pb-12 md:pb-24 flex flex-col gap-4 flex-1">
        <Link href="/" className={depthOutlineButtonClasses("sm", "w-fit gap-1.5 font-mono lowercase font-normal")}>
          <ArrowLeftIcon size={13} aria-hidden />
          <span>home</span>
        </Link>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-2">
          <h1 className="text-[2rem] md:text-[2.4rem] font-semibold tracking-[-0.03em] leading-[1.1] text-foreground">
            Resume
          </h1>
          <div className="flex items-center gap-3 flex-wrap">
            <a
              href="/resume.pdf"
              download="Ayush_Patil_Resume.pdf"
              className={depthOutlineButtonClasses(
                "sm",
                "px-4 font-medium active:scale-[0.97]",
                "primary",
              )}
            >
              <DownloadSimpleIcon size={14} />
              <span>Download PDF</span>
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
              <span>Open in New Tab</span>
              <ArrowUpRightIcon size={13} />
            </a>
          </div>
        </div>

        <div
          className="w-full rounded-2xl overflow-hidden bg-white shadow-[0_0_0_1px_rgba(0,0,0,0.06),0_2px_4px_rgba(0,0,0,0.03),0_8px_20px_-4px_rgba(0,0,0,0.06),inset_0_1px_0_rgba(255,255,255,0.9)] dark:bg-zinc-900/90 dark:shadow-[0_0_0_1px_rgba(255,255,255,0.09),0_2px_6px_rgba(0,0,0,0.4),0_12px_28px_-6px_rgba(0,0,0,0.5),inset_0_1px_0_rgba(255,255,255,0.07)]"
          style={{ height: "calc(100vh - 220px)", minHeight: "600px" }}
        >
          <iframe
            src={resumeURL}
            className="w-full h-full border-0"
            title="Resume PDF"
            loading="lazy"
          />
        </div>

        <SiteFooter />
      </main>
      <GoToTop />
    </div>
  );
}
