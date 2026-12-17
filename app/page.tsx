import type { Metadata } from "next";
import { Hero } from "@/components/hero";
import { ContactForm } from "@/components/contact-form";
import { SiteFooter } from "@/components/site-footer";
import { GoToTop } from "@/components/go-to-top";
import { GithubActivity } from "@/components/github-activity";
import { FeaturedProjects } from "@/components/featured-projects";
import { JsonLd } from "@/components/json-ld";
import { siteOrigin } from "@/config/site";

export const metadata: Metadata = {
  title: "Ayush Patil | AI Engineer & Full Stack Developer",
  description:
    "Portfolio of Ayush Patil, an AI Engineer and Full Stack Developer building agentic AI systems, full-stack apps, and scalable backend systems.",
  alternates: {
    canonical: "/",
  },
};

const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Ayush Patil",
  url: siteOrigin,
  jobTitle: "AI Engineer & Full Stack Developer",
  sameAs: [
    "https://github.com/ayushpatil0810",
    "https://linkedin.com/in/ayushpatil0810",
    "https://x.com/ayushpatil0810",
    "https://instagram.com/ayushpatil0810",
  ],
};

const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "Ayush Patil Portfolio",
  url: siteOrigin,
};

export default function HomePage() {
  return (
    <div className="flex-1 bg-background text-foreground transition-colors duration-500">
      <JsonLd data={personSchema} />
      <JsonLd data={websiteSchema} />
      <main id="main-content" tabIndex={-1} className="max-w-3xl mx-auto px-6 pt-10 [@media(max-height:500px)_and_(orientation:landscape)]:pt-5">
        <Hero />
        <FeaturedProjects />
        <GithubActivity />
        <ContactForm />
      </main>
      <SiteFooter />
      <GoToTop />
    </div>
  );
}
