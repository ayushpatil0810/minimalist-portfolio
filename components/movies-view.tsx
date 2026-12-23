import Image from "next/image";
import type { Movie } from "@/config/movies";
import { FadeUp } from "@/components/about-animations";

export function MoviesView({ movies }: { movies: Movie[] }) {
  return (
    <div className="grid grid-cols-2 gap-x-5 gap-y-9 sm:grid-cols-3 sm:gap-x-6 sm:gap-y-10">
      {movies.map((movie, index) => (
        <FadeUp key={movie.title} delay={0.04 * index} className="h-full">
          <article>
            <div className="relative w-full aspect-[2/3] overflow-hidden rounded-xl shadow-sm bg-muted/30">
              <Image
                src={movie.poster}
                alt={`${movie.title} poster`}
                fill
                sizes="(max-width: 639px) calc(50vw - 38px), (max-width: 768px) calc(33vw - 34px), 218px"
                className="object-cover"
                preload={index === 0}
              />
            </div>

            <div className="mt-3 flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-2">
              <h2 className="text-[0.9375rem] font-semibold tracking-[-0.02em] text-balance sm:text-base">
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
