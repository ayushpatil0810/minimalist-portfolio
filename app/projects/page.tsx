import { projectsData } from "@/config/projects";
import { SiteFooter } from "@/components/site-footer";
import { GoToTop } from "@/components/go-to-top";
import { ProjectsView } from "@/components/projects-view";
import { JsonLd } from "@/components/json-ld";

import type { Metadata } from "next";
import { defaultSocialImage, siteOrigin } from "@/config/site";

export const metadata: Metadata = {
  title: "Projects",
  description: "My projects and the engineering decisions behind them, from an offline attendance tracker to a multi-model chat workspace.",
  alternates: {
    canonical: "/projects",
  },
  openGraph: {
    images: [defaultSocialImage],
    type: "website",
    locale: "en_US",
    url: `${siteOrigin}/projects`,
    title: "Projects | Ayush Patil",
    description: "My projects and the engineering decisions behind them, from an offline attendance tracker to a multi-model chat workspace.",
  },
  twitter: {
    images: [defaultSocialImage],
    card: "summary_large_image",
    title: "Projects | Ayush Patil",
    description: "My projects and the engineering decisions behind them, from an offline attendance tracker to a multi-model chat workspace.",
  },
};

const projectsSchema = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  "name": "Projects | Ayush Patil",
  "description": "My projects and the engineering decisions behind them, from an offline attendance tracker to a multi-model chat workspace.",
  "url": `${siteOrigin}/projects`,
  "about": {
    "@type": "Person",
    "name": "Ayush Patil"
  },
  "mainEntity": {
    "@type": "ItemList",
    "itemListElement": projectsData.map((project, index) => ({
      "@type": "ListItem",
      "position": index + 1,
      "item": {
        "@type": "CreativeWork",
        "name": project.name,
        "description": project.description,
        "url": `${siteOrigin}/projects/${project.slug}`
      }
    }))
  }
};

export default function ProjectsPage() {
  return (
    <div className="flex-1 bg-background text-foreground">
      <JsonLd data={projectsSchema} />
      <main id="main-content" tabIndex={-1} className="max-w-3xl mx-auto px-6 pt-10">
        <ProjectsView projects={projectsData} />
      </main>
      <SiteFooter />
      <GoToTop />
    </div>
  );
}
