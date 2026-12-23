import Image from "next/image";
import type { SkillCategory } from "@/config/skills";
import { getIconContrastClass } from "@/config/icons";

export function Skills({ categories }: { categories: SkillCategory[] }) {
  return (
    <div className="grid gap-7 sm:gap-6">
      {categories.map(({ category, skills }) => (
        <div key={category} className="grid items-baseline gap-3 sm:grid-cols-[9rem_1fr]">
          <h3 className="text-base font-semibold tracking-[-0.015em]">{category}</h3>
          <ul className="flex flex-wrap gap-x-5 gap-y-3 text-sm text-muted-foreground">
            {skills.map(({ name, icon }) => (
              <li key={name} className="flex items-center gap-1.5">
                {icon && (
                  <Image
                    src={icon}
                    alt=""
                    width={16}
                    height={16}
                    className={`size-4 object-contain ${getIconContrastClass(name)}`}
                    unoptimized
                  />
                )}
                {name}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
