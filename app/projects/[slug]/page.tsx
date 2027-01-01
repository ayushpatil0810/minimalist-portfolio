import { projectsData } from "@/config/projects";
import { SiteFooter } from "@/components/site-footer";
import { GoToTop } from "@/components/go-to-top";
import { JsonLd } from "@/components/json-ld";
import { ProjectCarousel } from "@/components/project-carousel";
import { ProjectLinks, ProjectName, Technologies } from "@/components/project-row";
import { ProjectPreview } from "@/components/project-preview";
import styles from "@/components/projects.module.css";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Link from "next/link";
import fs from "node:fs";
import path from "node:path";
import { defaultSocialImage, siteOrigin } from "@/config/site";

type Props = {
  params: Promise<{ slug: string }>;
};

function MissingDetail({ label }: { label: string }) {
  return (
    <div className={styles.missing} title={`Add ${label.toLowerCase()} for this project`}>
      <h2>{label}</h2>
      <span className="sr-only">Not yet provided</span>
    </div>
  );
}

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
      <main id="main-content" tabIndex={-1} className={`portfolio-page detail-page ${styles.study}`}>
        <div className={`page-back ${styles.bar}`}>
          <Link href="/projects" className="section-link">
            All projects
          </Link>
          <span className={styles.meta}>{project.year}</span>
        </div>

        <header className={styles.overview}>
          <div className={styles.titleRow}>
            <h1><ProjectName project={project} /></h1>
            <ProjectLinks project={project} variant="detail" />
          </div>
          <p className="page-intro">{project.longDescription}</p>
        </header>

        <section id="tech-stack" tabIndex={-1} aria-labelledby="tech-stack-heading" className={styles.stack}>
          <h2 id="tech-stack-heading">Built with</h2>
          <Technologies project={project} />
        </section>

        <article className={`prose prose-neutral dark:prose-invert ${styles.story}`}>
          <MDXContent />
          {project.validation ? (
            <>
              <h2>{project.validationHeading ?? "Validation"}</h2>
              <p>{project.validation}</p>
            </>
          ) : <MissingDetail label="Validation" />}
        </article>

        {project.image || project.images?.length ? (
          <section className={styles.gallery} aria-labelledby="screenshots">
            <h2 id="screenshots">Screenshots</h2>
            <ProjectCarousel
              images={project.images}
              image={project.image}
              portrait={project.categories.includes("Mobile")}
              title={project.name}
              slug={project.slug}
            />
          </section>
        ) : project.images === undefined && <MissingDetail label="Screenshots" />}

        {nextProject && nextProject.slug !== slug && (
          <nav aria-label="Project navigation">
            <Link href={`/projects/${nextProject.slug}`} data-preview className={styles.next}>
              <div>
                <small>Next project</small>
                <strong><ProjectName project={nextProject} /></strong>
              </div>
              <ProjectPreview project={nextProject} />
            </Link>
          </nav>
        )}
      </main>
      <SiteFooter />
      <GoToTop />
    </div>
  );
}
