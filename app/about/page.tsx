import type { Metadata } from "next";
import { SiteFooter } from "@/components/site-footer";
import { AboutContent } from "@/components/about-content";

export const metadata: Metadata = {
  title: "About",
  description:
    "About Ayush Patil, Full Stack Engineer, AI/ML explorer, and backend systems enthusiast.",
  alternates: {
    canonical: "/about",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://ayushpatil.in/about",
    title: "About | Ayush Patil",
    description: "About Ayush Patil, Full Stack Engineer, AI/ML explorer, and backend systems enthusiast.",
  },
  twitter: {
    card: "summary_large_image",
    title: "About | Ayush Patil",
    description: "About Ayush Patil, Full Stack Engineer, AI/ML explorer, and backend systems enthusiast.",
  },
};

export default function AboutPage() {
  return (
    <div className="flex-1 bg-background text-foreground">
      <main className="max-w-3xl mx-auto px-6 pt-10 pb-16 md:pb-24">
        <AboutContent />
        <SiteFooter />
      </main>
    </div>
  );
}
