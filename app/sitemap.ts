import type { MetadataRoute } from "next";
import { projectsData } from "@/config/projects";
import { siteOrigin } from "@/config/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...["", "/projects", "/about", "/movies", "/resume"].map((pathname) => ({
      url: siteOrigin + pathname,
    })),
    ...projectsData.map(({ slug }) => ({ url: siteOrigin + "/projects/" + slug })),
  ];
}
