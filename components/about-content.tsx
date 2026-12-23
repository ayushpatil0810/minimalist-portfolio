import Image from "next/image";
import Link from "next/link";
import { FileTextIcon } from "@phosphor-icons/react/dist/ssr";
import { aboutData } from "@/config/about";
import { moviesData } from "@/config/movies";
import { skillCategories } from "@/config/skills";
import { Skills } from "@/components/skills-list";

export function AboutContent() {
  return (
    <>
      <section className="mb-12">
        <div className="section-heading">
          <h1 className="text-[2rem] font-semibold leading-tight tracking-tight md:text-[2.4rem]">
            {aboutData.title}
          </h1>
          <Link href="/resume" className="section-link">
            <FileTextIcon size={17} aria-hidden /> Resume
          </Link>
        </div>
        <div className="max-w-[39rem] space-y-4 text-base leading-[1.8] text-foreground/85">
          {aboutData.paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </section>

      <section className="home-section" aria-labelledby="skills">
        <div className="section-heading">
          <h2 id="skills">Skills</h2>
        </div>
        <Skills categories={skillCategories} />
      </section>

      <Link href="/movies" className="movie-link home-section flex flex-wrap items-center justify-between gap-6">
        <div className="min-w-0">
          <h2>Movies</h2>
          <p className="mt-2 text-sm text-muted-foreground">Films and shows I keep coming back to.</p>
        </div>
        <span className="flex -space-x-4 pr-3" aria-hidden>
          {moviesData.slice(0, 3).map((movie) => (
            <Image key={movie.title} src={movie.poster} width={56} height={84} alt=""
              className="h-21 w-14 rounded-md object-cover shadow-md ring-2 ring-background" />
          ))}
        </span>
      </Link>
    </>
  );
}
