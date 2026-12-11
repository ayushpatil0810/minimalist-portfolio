import type { Metadata } from "next";
import { Hero } from "@/components/hero";
import { ContactForm } from "@/components/contact-form";
import { SiteFooter } from "@/components/site-footer";
import { GoToTop } from "@/components/go-to-top";
import { GithubActivity } from "@/components/github-activity";
import { FeaturedProjects } from "@/components/featured-projects";
import { JsonLd } from "@/components/json-ld";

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
  url: "https://ayushpatil.in",
  jobTitle: "AI Engineer & Full Stack Developer",
  sameAs: [
    "https://github.com/ayushpatil0810",
    "https://linkedin.com/in/ayushpatil0810",
    "https://twitter.com/ayushpatil0810",
    "https://x.com/ayushpatil0810",
    "https://instagram.com/ayushpatil0810",
  ],
};

const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "Ayush Patil Portfolio",
  url: "https://ayushpatil.in",
};

export default function HomePage() {
  return (
    <div className="flex-1 bg-background text-foreground transition-colors duration-500">
      <JsonLd data={personSchema} />
      <JsonLd data={websiteSchema} />
      <main className="max-w-3xl mx-auto px-6 pt-10 pb-16 md:pb-24">
        <Hero />
        <FeaturedProjects />
        <GithubActivity />
        <ContactForm />
        <SiteFooter />
      </main>
      <GoToTop />
    </div>
  );
}
