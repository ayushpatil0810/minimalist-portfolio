import Link from "next/link";
import { ArrowRightIcon, FilmSlateIcon } from "@phosphor-icons/react/dist/ssr";
import { aboutData } from "@/config/about";
import { skillCategories } from "@/config/skills";
import { FadeUp } from "@/components/about-animations";
import { SkillsBento, TACTILE_CARD_CLASSES } from "@/components/skills-bento";
import { depthOutlineButtonClasses } from "@/lib/button-classes";
import { cn } from "@/lib/utils";

const sidebarItems = [
  {
    label: "Currently",
    value: "Building agentic AI systems & full-stack products",
  },
  {
    label: "Studying",
    value:
      "B.E. Artificial Intelligence & Data Science\nDr. D. Y. Patil Institute of Technology, Pune",
  },
  {
    label: "Interests",
    value: "Agentic AI · Cloud Native Architecture · AI Infrastructure",
  },
  {
    label: "Location",
    value: "Pune, India",
  },
];

export function AboutContent() {
  return (
    <>
      {/* Page header */}
      <FadeUp className="mb-10">
        <h1 className="text-[2rem] md:text-[2.4rem] font-semibold tracking-[-0.03em] leading-[1.1] text-foreground mb-3">
          About
        </h1>
        <p className="text-muted-foreground text-[0.95rem] leading-relaxed max-w-xl">
          The longer version of who I am and what I care about.
        </p>
      </FadeUp>

      {/* Two-column editorial bio + unified facts card */}
      <div className="grid grid-cols-1 md:grid-cols-[1fr_240px] gap-8 md:gap-10 mb-20 items-start">
        {/* Left: editorial paragraphs */}
        <FadeUp delay={0.05} className="flex flex-col gap-5">
          {aboutData.paragraphs.map((para, i) => (
            <p
              key={i}
              className="text-[0.95rem] leading-[1.85] text-foreground/85"
            >
              {para}
            </p>
          ))}
        </FadeUp>

        {/* Right: unified tactile metadata card */}
        <FadeUp delay={0.1}>
          <dl
            className={cn(
              TACTILE_CARD_CLASSES,
              "divide-y divide-black/[0.06] dark:divide-white/[0.07]",
            )}
          >
            {sidebarItems.map((item) => (
              <div key={item.label} className="px-4 py-3.5 flex flex-col gap-1">
                <dt className="text-[0.65rem] font-mono uppercase tracking-[0.18em] text-muted-foreground">
                  {item.label}
                </dt>
                <dd className="text-[0.82rem] text-foreground/85 leading-relaxed whitespace-pre-line">
                  {item.value}
                </dd>
              </div>
            ))}
          </dl>
        </FadeUp>
      </div>

      {/* Skills section */}
      <FadeUp className="mb-6">
        <h2 className="text-[0.72rem] uppercase tracking-[0.2em] text-muted-foreground font-mono">
          Skills
        </h2>
      </FadeUp>

      <SkillsBento categories={skillCategories} />

      {/* Off the clock: link to /movies */}
      <FadeUp className="mb-20">
        <div
          className={cn(
            TACTILE_CARD_CLASSES,
            "p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4",
          )}
        >
          <div className="flex items-start sm:items-center gap-3.5 min-w-0">
            <span className="inline-flex items-center justify-center w-9 h-9 rounded-xl shrink-0 bg-neutral-50/95 text-foreground/80 shadow-[0_0_0_1px_rgba(0,0,0,0.06),0_1px_2px_rgba(0,0,0,0.04),inset_0_1px_0_rgba(255,255,255,0.9)] dark:bg-zinc-800/80 dark:text-zinc-100 dark:shadow-[0_0_0_1px_rgba(255,255,255,0.09),0_1px_2px_rgba(0,0,0,0.35),inset_0_1px_0_rgba(255,255,255,0.06)]">
              <FilmSlateIcon size={17} aria-hidden="true" />
            </span>

            <div className="flex flex-col gap-0.5 min-w-0">
              <h2 className="text-[0.95rem] font-semibold tracking-tight text-foreground">
                Movies
              </h2>
              <p className="text-[0.82rem] text-muted-foreground leading-relaxed">
                Films and shows I keep coming back to.
              </p>
            </div>
          </div>

          <Link
            href="/movies"
            className={depthOutlineButtonClasses(
              "sm",
              "group shrink-0 w-fit gap-1.5 font-mono lowercase font-normal text-muted-foreground dark:text-muted-foreground active:scale-[0.97]",
            )}
          >
            <span>view movies</span>
            <ArrowRightIcon
              size={12}
              className="transition-transform duration-150 ease-[var(--ease-out)] [@media(hover:hover)_and_(pointer:fine)]:group-hover:translate-x-0.5"
            />
          </Link>
        </div>
      </FadeUp>
    </>
  );
}
