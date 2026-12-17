import type { Metadata } from "next";
import { defaultSocialImage, siteOrigin } from "@/config/site";
import { SiteFooter } from "@/components/site-footer";
import { GoToTop } from "@/components/go-to-top";
import { AboutContent } from "@/components/about-content";

export const metadata: Metadata = {
  title: "About",
  description:
    "About Ayush Patil — AI Engineer & Full Stack Developer focused on agentic AI, cloud-native architecture, and AI infrastructure.",
  alternates: {
    canonical: "/about",
  },
  openGraph: {
    images: [defaultSocialImage],
    type: "website",
    locale: "en_US",
    url: `${siteOrigin}/about`,
    title: "About | Ayush Patil",
    description:
      "About Ayush Patil — AI Engineer & Full Stack Developer focused on agentic AI, cloud-native architecture, and AI infrastructure.",
  },
  twitter: {
    images: [defaultSocialImage],
    card: "summary_large_image",
    title: "About | Ayush Patil",
    description:
      "About Ayush Patil — AI Engineer & Full Stack Developer focused on agentic AI, cloud-native architecture, and AI infrastructure.",
  },
};

export default function AboutPage() {
  return (
    <div className="flex-1 bg-background text-foreground">
      <main id="main-content" tabIndex={-1} className="max-w-3xl mx-auto px-6 pt-10">
        <AboutContent />
      </main>
      <SiteFooter />
      <GoToTop />
    </div>
  );
}
