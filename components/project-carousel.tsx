"use client";

import Image from "next/image";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  CarouselDots,
  useCarousel,
} from "@/components/ui/carousel";

interface ProjectCarouselProps {
  images?: string[] | undefined;
  image?: string | undefined;
  title: string;
  slug: string;
}

function CarouselSlideList({
  uniqueImages,
  title,
  slug,
}: {
  uniqueImages: string[];
  title: string;
  slug: string;
}) {
  const { selectedIndex } = useCarousel();

  return (
    <CarouselContent>
      {uniqueImages.map((src, index) => {
        const isCurrent = index === selectedIndex;
        return (
          <CarouselItem
            key={`${src}-${index}`}
            aria-label={`${index + 1} of ${uniqueImages.length}`}
            aria-hidden={!isCurrent}
          >
            <div
              className="w-full overflow-hidden rounded-2xl aspect-[16/9] relative bg-white shadow-[0_0_0_1px_rgba(0,0,0,0.06),0_2px_4px_rgba(0,0,0,0.03),0_8px_20px_-4px_rgba(0,0,0,0.06),inset_0_1px_0_rgba(255,255,255,0.9)] dark:bg-zinc-900/90 dark:shadow-[0_0_0_1px_rgba(255,255,255,0.09),0_2px_6px_rgba(0,0,0,0.4),0_12px_28px_-6px_rgba(0,0,0,0.5),inset_0_1px_0_rgba(255,255,255,0.07)]"
              style={{
                viewTransitionName: isCurrent
                  ? `project-image-${slug}`
                  : undefined,
              }}
            >
              <Image
                src={src}
                alt={`${title} screenshot ${index + 1}`}
                fill
                sizes="(max-width: 768px) calc(100vw - 48px), 720px"
                className="object-cover"
                preload={index === 0}
              />
            </div>
          </CarouselItem>
        );
      })}
    </CarouselContent>
  );
}

export function ProjectCarousel({
  images,
  image,
  title,
  slug,
}: ProjectCarouselProps) {
  // Ensure the primary `image` (used as main thumbnail) is ALWAYS index 0
  const allImages: string[] = [];
  if (image) {
    allImages.push(image);
  }
  if (images) {
    allImages.push(...images);
  }

  // Deduplicate while preserving order (primary `image` remains at index 0)
  const uniqueImages = Array.from(new Set(allImages)).filter(
    (src): src is string => typeof src === "string" && src.length > 0
  );

  if (uniqueImages.length === 0) return null;

  const firstImage = uniqueImages[0];
  if (uniqueImages.length === 1 && firstImage) {
    return (
      <div
        className="w-full overflow-hidden mb-12 rounded-2xl bg-white shadow-[0_0_0_1px_rgba(0,0,0,0.06),0_2px_4px_rgba(0,0,0,0.03),0_8px_20px_-4px_rgba(0,0,0,0.06),inset_0_1px_0_rgba(255,255,255,0.9)] dark:bg-zinc-900/90 dark:shadow-[0_0_0_1px_rgba(255,255,255,0.09),0_2px_6px_rgba(0,0,0,0.4),0_12px_28px_-6px_rgba(0,0,0,0.5),inset_0_1px_0_rgba(255,255,255,0.07)]"
        style={{ viewTransitionName: `project-image-${slug}` }}
      >
        <Image
          src={firstImage}
          alt={`${title} screenshot`}
          width={1200}
          height={675}
          sizes="(max-width: 768px) calc(100vw - 48px), 720px"
          className="w-full object-cover"
          preload
        />
      </div>
    );
  }

  return (
    <div className="w-full mb-12">
      <Carousel
        aria-label={`${title} screenshots`}
        opts={{
          align: "start",
          loop: true,
          startIndex: 0,
        }}
        className="w-full relative group"
      >
        <CarouselSlideList
          uniqueImages={uniqueImages}
          title={title}
          slug={slug}
        />
        <CarouselPrevious className="[@media(pointer:fine)]:opacity-0 [@media(pointer:fine)]:group-hover:opacity-100 [@media(pointer:fine)]:group-focus-within:opacity-100 transition-opacity" />
        <CarouselNext className="[@media(pointer:fine)]:opacity-0 [@media(pointer:fine)]:group-hover:opacity-100 [@media(pointer:fine)]:group-focus-within:opacity-100 transition-opacity" />
        <CarouselDots />
      </Carousel>
    </div>
  );
}
