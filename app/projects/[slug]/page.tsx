import { projectsData } from "@/config/projects";
import { icons, getIconContrastClass } from "@/config/icons";
import { SiteFooter } from "@/components/site-footer";
import { GoToTop } from "@/components/go-to-top";
import { JsonLd } from "@/components/json-ld";
import { ProjectCarousel } from "@/components/project-carousel";
import { depthOutlineButtonClasses } from "@/lib/button-classes";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import fs from "node:fs";
import path from "node:path";
import { ArrowLeftIcon, ArrowRightIcon, ArrowUpRightIcon } from "@phosphor-icons/react/dist/ssr";
import { GitHubMark } from "@/components/github-mark";
import { defaultSocialImage, siteOrigin } from "@/config/site";

type Props = {
  params: Promise<{ slug: string }>;
};

const longCaseStudySections = [
  { id: "system-architecture", label: "Architecture" },
  { id: "technical-implementation", label: "Implementation" },
  { id: "results--impact", label: "Results" },
] as const;

export async function generateStaticParams() {
  return projectsData.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = projectsData.find((p) => p.slug === slug);
  if (!project) return {};
  const canonicalUrl = `/projects/${slug}`;
  const fullUrl = `${siteOrigin}${canonicalUrl}`;
  const images = project.image
    ? [{ url: project.image, alt: `${project.name} screenshot` }]
    : [defaultSocialImage];
  return {
    title: project.name,
    description: project.description,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      type: "article",
      locale: "en_US",
      url: fullUrl,
      title: `${project.name} | Ayush Patil`,
      description: project.description,
      images,
    },
    twitter: {
      card: "summary_large_image",
      title: `${project.name} | Ayush Patil`,
      description: project.description,
      images,
    },
  };
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const project = projectsData.find((p) => p.slug === slug);
  if (!project) notFound();
  const showContents = slug === "flux-ai-research-workspace" || slug === "attendly";
  const nextProject = projectsData[(projectsData.indexOf(project) + 1) % projectsData.length];

  const mdxPath = path.join(
    process.cwd(),
    "content",
    "projects",
    `${slug}.mdx`,
  );
  if (!fs.existsSync(mdxPath)) notFound();

  const mdxModule = await import(`@/content/projects/${slug}.mdx`);
  const MDXContent: React.ComponentType = mdxModule.default;

  const projectSchema = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: project.name,
    description: project.description,
    url: `${siteOrigin}/projects/${project.slug}`,
    creator: {
      "@type": "Person",
      name: "Ayush Patil",
    },
    image: project.image ? `${siteOrigin}${project.image}` : undefined,
  };

  return (
    <div className="flex-1 bg-background text-foreground">
      <JsonLd data={projectSchema} />
      <main id="main-content" tabIndex={-1} className="max-w-3xl mx-auto px-6 pt-10">
        {/* Back link */}
        <div className="mb-8">
          <Link
            href="/projects"
            className={depthOutlineButtonClasses(
              "sm",
              "gap-1.5 font-mono lowercase font-normal text-muted-foreground dark:text-muted-foreground active:scale-[0.97]",
            )}
          >
            <ArrowLeftIcon size={13} />
            <span>all projects</span>
          </Link>
        </div>

        {/* Hero header */}
        <div className="mb-8">
          <div className="flex flex-col gap-2 mb-6">
            <h1 className="text-[2rem] md:text-[2.4rem] font-semibold tracking-[-0.03em] leading-[1.1] text-foreground">
              {project.name}
            </h1>
            {project.longDescription && (
              <p className="text-[0.95rem] text-muted-foreground leading-relaxed max-w-2xl mt-1">
                {project.longDescription}
              </p>
            )}
          </div>

          {/* Link buttons */}
          {(project.liveUrl || project.githubUrl) && (
            <div className="flex items-center gap-3 flex-wrap">
              {project.liveUrl && (
                <Link
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={depthOutlineButtonClasses(
                    "md",
                    "px-5 font-medium active:scale-[0.97]",
                    "primary",
                  )}
                >
                  <span>Live Site</span>
                  <ArrowUpRightIcon size={14} aria-hidden />
                </Link>
              )}
              {project.githubUrl && (
                <Link
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={depthOutlineButtonClasses(
                    "md",
                    "px-5 font-medium active:scale-[0.97]",
                  )}
                >
                  <GitHubMark className="w-[15px] h-[15px]" />
                  <span>View Source</span>
                </Link>
              )}
            </div>
          )}

          {showContents && (
            <nav aria-label="On this page" className="mt-6 border-t border-border/60 pt-3">
              <p className="editorial-label">On this page</p>
              <ul className="flex flex-wrap gap-x-4">
                {longCaseStudySections.map(({ id, label }) => (
                  <li key={id}>
                    <a
                      href={`#${id}`}
                      className="inline-flex min-h-9 items-center rounded-sm text-sm text-foreground underline decoration-border underline-offset-4 hover:decoration-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground"
                    >
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          )}
        </div>

        {/* Screenshot Carousel */}
        <ProjectCarousel
          images={project.images}
          image={project.image}
          title={project.name}
          slug={project.slug}
        />

        {/* Tech stack keycaps */}
        {project.tech && project.tech.length > 0 && (
          <section id="tech-stack" tabIndex={-1} aria-labelledby="tech-stack-heading" className="mb-12 scroll-mt-24 rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-foreground">
            <h2 id="tech-stack-heading" className="editorial-label mb-3">
              Tech stack
            </h2>
            <div className="flex items-center gap-2 flex-wrap">
              {project.tech.map((tech) => (
                <div
                  key={tech}
                  className="static-tag"
                >
                  {icons[tech] && (
                    <Image
                      src={icons[tech]!}
                      alt=""
                      width={14}
                      height={14}
                      className={`w-3.5 h-3.5 shrink-0 object-contain ${getIconContrastClass(tech)}`}
                      unoptimized
                    />
                  )}
                  <span className="min-w-0 wrap-anywhere">{tech}</span>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Main content - Full Width */}
        <div className="w-full mb-16">
          <article className="prose prose-neutral dark:prose-invert max-w-none prose-headings:font-semibold prose-headings:tracking-tight prose-h2:text-[1.45rem] prose-h2:mt-12 prose-h2:mb-4 prose-h2:first:mt-0 prose-h3:text-[1.18rem] prose-h3:mt-8 prose-h3:mb-3 prose-p:text-[0.95rem] prose-p:leading-[1.85] prose-p:text-foreground/85 prose-li:text-[0.92rem] prose-li:text-foreground/85 prose-strong:text-foreground prose-strong:font-semibold prose-hr:border-border/50 prose-hr:my-10">
            <MDXContent />
          </article>
        </div>

        {/* Navigation between projects */}
        <nav aria-label="Project navigation" className="mb-8 flex flex-wrap items-center justify-between gap-4 border-t border-border/50 pt-8">
          <Link
            href="/projects"
            className={depthOutlineButtonClasses(
              "sm",
              "gap-1.5 font-mono lowercase font-normal text-muted-foreground dark:text-muted-foreground active:scale-[0.97]",
            )}
          >
            <ArrowLeftIcon size={12} aria-hidden />
            <span>all projects</span>
          </Link>

          {nextProject && nextProject.slug !== slug && (
            <Link
              href={`/projects/${nextProject.slug}`}
              className={depthOutlineButtonClasses(
                "sm",
                "h-auto min-h-9 max-w-full gap-1.5 py-1.5 text-left font-mono font-normal text-muted-foreground dark:text-muted-foreground active:scale-[0.97]",
              )}
            >
              <span>Next · {nextProject.name}</span>
              <ArrowRightIcon size={12} className="shrink-0" aria-hidden />
            </Link>
          )}
        </nav>

      </main>
      <SiteFooter />
      <GoToTop />
    </div>
  );
}
