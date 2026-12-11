import Image from "next/image";
import type { Skill, SkillCategory } from "@/config/skills";
import { getIconContrastClass } from "@/config/icons";
import { FadeUp } from "@/components/about-animations";
import { cn } from "@/lib/utils";

export const TACTILE_CARD_CLASSES =
  "rounded-2xl bg-white shadow-[0_0_0_1px_rgba(0,0,0,0.06),0_2px_4px_rgba(0,0,0,0.03),0_8px_20px_-4px_rgba(0,0,0,0.06),inset_0_1px_0_rgba(255,255,255,0.9)] dark:bg-zinc-900/90 dark:shadow-[0_0_0_1px_rgba(255,255,255,0.09),0_2px_6px_rgba(0,0,0,0.4),0_12px_28px_-6px_rgba(0,0,0,0.5),inset_0_1px_0_rgba(255,255,255,0.07)]";

const BENTO_ORDER = [
  "AI",
  "Backend",
  "Databases",
  "Frontend",
  "Languages",
  "DevOps",
  "Tools",
  "Core Concepts",
] as const;

const BENTO_SPANS: Record<string, string> = {
  AI: "sm:col-span-2 md:col-span-4",
  Backend: "sm:col-span-1 md:col-span-2",
  Databases: "sm:col-span-1 md:col-span-2",
  Frontend: "sm:col-span-2 md:col-span-4",
  Languages: "sm:col-span-1 md:col-span-3",
  DevOps: "sm:col-span-1 md:col-span-3",
  Tools: "sm:col-span-1 md:col-span-2",
  "Core Concepts": "sm:col-span-1 md:col-span-4",
};

function SkillIcon({ skill }: { skill: Skill }) {
  if (!skill.icon) return null;

  return (
    <Image
      src={skill.icon}
      alt=""
      width={14}
      height={14}
      className={cn(
        "w-3.5 h-3.5 shrink-0 object-contain",
        getIconContrastClass(skill.name),
      )}
      unoptimized
    />
  );
}

export function SkillsBento({
  categories,
}: {
  categories: SkillCategory[];
}) {
  const ordered = [
    ...BENTO_ORDER.map((name) => categories.find((c) => c.category === name)).filter(
      (c): c is SkillCategory => Boolean(c),
    ),
    ...categories.filter(
      (c) => !BENTO_ORDER.includes(c.category as (typeof BENTO_ORDER)[number]),
    ),
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-6 gap-3.5 mb-12">
      {ordered.map((group, index) => (
        <FadeUp
          key={group.category}
          delay={0.04 * index}
          className={cn(BENTO_SPANS[group.category] ?? "sm:col-span-1 md:col-span-3", "h-full")}
        >
          <section
            className={cn(
              TACTILE_CARD_CLASSES,
              "p-5 h-full flex flex-col justify-between gap-4",
            )}
          >
            <h3 className="text-[0.72rem] font-mono uppercase tracking-[0.16em] text-muted-foreground">
              {group.category}
            </h3>

            <div className="flex flex-wrap gap-2">
              {group.skills.map((skill) => (
                <span
                  key={skill.name}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-[0.75rem] font-mono leading-none text-foreground/85 bg-neutral-50/90 shadow-[0_0_0_1px_rgba(0,0,0,0.06),0_1px_2px_rgba(0,0,0,0.04),inset_0_1px_0_rgba(255,255,255,0.9)] dark:bg-zinc-800/80 dark:text-zinc-100 dark:shadow-[0_0_0_1px_rgba(255,255,255,0.09),0_1px_2px_rgba(0,0,0,0.35),inset_0_1px_0_rgba(255,255,255,0.06)]"
                >
                  <SkillIcon skill={skill} />
                  <span>{skill.name}</span>
                </span>
              ))}
            </div>
          </section>
        </FadeUp>
      ))}
    </div>
  );
}
