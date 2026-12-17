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
              "flex h-full flex-col gap-3 p-4 sm:p-5",
            )}
          >
            <h3 className="editorial-label">
              {group.category}
            </h3>

            <div className="flex flex-wrap gap-2">
              {group.skills.map((skill) => (
                <span
                  key={skill.name}
                  className="static-tag"
                >
                  <SkillIcon skill={skill} />
                  <span className="min-w-0 wrap-anywhere">{skill.name}</span>
                </span>
              ))}
            </div>
          </section>
        </FadeUp>
      ))}
    </div>
  );
}
