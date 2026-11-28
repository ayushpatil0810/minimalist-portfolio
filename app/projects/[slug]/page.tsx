import { projectsData } from "@/config/projects";
import { icons } from "@/config/icons";
import { Nav } from "@/components/nav";
import { SiteFooter } from "@/components/site-footer";
import { JsonLd } from "@/components/json-ld";
import { ProjectCarousel } from "@/components/project-carousel";
import { DepthOutlineButton } from "@/components/ui/depth-outline-button";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import fs from "node:fs";
import path from "node:path";
import {
  ArrowLeftIcon,
  ArrowUpRightIcon,
  GithubLogoIcon,
} from "@phosphor-icons/react/dist/ssr";

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  return projectsData.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = projectsData.find((p) => p.slug === slug);
  if (!project) return {};
  const canonicalUrl = `/projects/${slug}`;
  const fullUrl = `https://ayushpatil.in/projects/${slug}`;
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
      images: project.image ? [{ url: project.image }] : undefined,
    },
    twitter: {
      card: "summary_large_image",
      title: `${project.name} | Ayush Patil`,
      description: project.description,
      images: project.image ? [project.image] : undefined,
    },
  };
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const project = projectsData.find((p) => p.slug === slug);
  if (!project) notFound();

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
    url: `https://ayushpatil.in/projects/${project.slug}`,
    creator: {
      "@type": "Person",
      name: "Ayush Patil",
    },
    image: project.image ? `https://ayushpatil.in${project.image}` : undefined,
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      <JsonLd data={projectSchema} />
      <Nav />
      <main className="max-w-4xl mx-auto px-6 pt-10 pb-16 md:pb-24">
        {/* Back link */}
        <div className="mb-8">
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-border/50 bg-muted/15 hover:bg-muted/35 text-[0.78rem] text-muted-foreground hover:text-foreground transition-colors font-mono"
          >
            <ArrowLeftIcon size={13} />
            all projects
          </Link>
        </div>

        {/* Hero header */}
        <div className="mb-8">
          <div className="flex flex-col gap-2 mb-6">
            <h1 className="text-[2rem] md:text-[2.6rem] font-semibold tracking-tight leading-tight">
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
                <DepthOutlineButton asChild size="md" variant="primary" className="rounded-full px-5 font-medium">
                  <Link
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Live Site
                    <ArrowUpRightIcon size={13} />
                  </Link>
                </DepthOutlineButton>
              )}
              {project.githubUrl && (
                <DepthOutlineButton asChild size="md" className="rounded-full px-5 font-medium">
                  <Link
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <GithubLogoIcon size={15} />
                    View Source
                  </Link>
                </DepthOutlineButton>
              )}
            </div>
          )}
        </div>

        {/* Screenshot Carousel */}
        <ProjectCarousel
          images={project.images}
          image={project.image}
          title={project.name}
          slug={project.slug}
        />

        {/* Tech stack pills */}
        {project.tech && project.tech.length > 0 && (
          <div className="mb-12">
            <div className="flex items-center gap-1.5 flex-wrap">
              {project.tech.map((tech) => (
                <div
                  key={tech}
                  className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-border/50 bg-muted/15 text-[0.75rem] font-mono text-foreground/80 hover:bg-muted/30 transition-colors"
                >
                  {icons[tech] && (
                    <Image
                      src={icons[tech]!}
                      alt={tech}
                      width={14}
                      height={14}
                      className="w-3.5 h-3.5 shrink-0"
                    />
                  )}
                  <span className="tracking-tight">{tech}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Main content - Full Width */}
        <div className="w-full mb-16">
          <article className="prose prose-neutral dark:prose-invert max-w-none prose-headings:font-semibold prose-headings:tracking-tight prose-h2:text-[1.45rem] prose-h2:mt-12 prose-h2:mb-4 prose-h2:first:mt-0 prose-h3:text-[1.18rem] prose-h3:mt-8 prose-h3:mb-3 prose-p:text-[0.95rem] prose-p:leading-[1.85] prose-p:text-foreground/85 prose-li:text-[0.92rem] prose-li:text-foreground/85 prose-strong:text-foreground prose-strong:font-semibold prose-hr:border-border/50 prose-hr:my-10">
            <MDXContent />
          </article>
        </div>

        {/* Navigation between projects */}
        <div className="border-t border-border/50 pt-8 flex items-center justify-between gap-4">
          <Link
            href="/projects"
            className="text-[0.78rem] text-muted-foreground hover:text-foreground transition-colors font-mono flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border border-border/50 bg-muted/15 hover:bg-muted/35"
          >
            <ArrowLeftIcon size={12} />
            Back to all projects
          </Link>

          {/* Next project */}
          {(() => {
            const allSlugs = projectsData.map((p) => p.slug);
            const currentIdx = allSlugs.indexOf(slug);
            const nextProject =
              projectsData[(currentIdx + 1) % projectsData.length];
            return nextProject && nextProject.slug !== slug ? (
              <Link
                href={`/projects/${nextProject.slug}`}
                className="text-[0.78rem] text-muted-foreground hover:text-foreground transition-colors font-mono flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border border-border/50 bg-muted/15 hover:bg-muted/35"
              >
                Next: {nextProject.name}
                <ArrowUpRightIcon size={12} />
              </Link>
            ) : null;
          })()}
        </div>

        <SiteFooter />
      </main>
    </div>
  );
}
