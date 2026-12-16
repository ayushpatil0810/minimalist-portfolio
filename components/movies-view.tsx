import Image from "next/image";
import type { Movie } from "@/config/movies";
import { FadeUp } from "@/components/about-animations";
import { TACTILE_CARD_CLASSES } from "@/components/skills-bento";
import { cn } from "@/lib/utils";

export function MoviesView({ movies }: { movies: Movie[] }) {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 mb-20">
      {movies.map((movie, index) => (
        <FadeUp key={movie.title} delay={0.04 * index} className="h-full">
          <article
            className={cn(
              TACTILE_CARD_CLASSES,
              "flex flex-col overflow-hidden h-full",
            )}
          >
            <div className="p-1.5 pb-0">
              <div className="relative w-full aspect-[2/3] overflow-hidden rounded-[10px] border border-black/[0.06] dark:border-white/[0.08] bg-muted/30">
                <Image
                  src={movie.poster}
                  alt={`${movie.title} poster`}
                  fill
                  sizes="(max-width: 639px) calc(50vw - 38px), (max-width: 768px) calc(33vw - 34px), 218px"
                  className="object-cover"
                  preload={index === 0}
                />
              </div>
            </div>

            <div className="px-3 pt-2.5 pb-3 flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-2">
              <h2 className="text-[0.9rem] font-semibold tracking-tight text-foreground">
                {movie.title}
              </h2>
              <span className="text-xs font-mono tabular-nums text-muted-foreground shrink-0">
                {movie.year}
              </span>
            </div>
          </article>
        </FadeUp>
      ))}
    </div>
  );
}
