"use client";

import Image from "next/image";
import { cn } from "@/lib/utils";
import { useRef, useState, type MouseEvent } from "react";
import {
  ArrowsOutSimpleIcon,
  ArrowLeftIcon,
  ArrowRightIcon,
  MagnifyingGlassMinusIcon,
  MagnifyingGlassPlusIcon,
  XIcon,
} from "@phosphor-icons/react";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  CarouselDots,
  useCarousel,
} from "@/components/ui/carousel";

const screenshotLabels: Record<string, string> = {
  "/projects/flux-ai-research-workspace/home.png": "Flux landing page and workspace preview",
  "/projects/flux-ai-research-workspace/citations.png": "Citation demo linking an answer to a PDF passage",
  "/projects/flux-ai-research-workspace/study-tools.png": "Study tools demo with a flashcard deck",
  "/projects/forge/terminal.png": "Forge terminal in the scripted offline demo",
  "/projects/forge/failing-test.png": "The discount test fails for an order of exactly 100",
  "/projects/forge/verification.png": "The demo shows the test passing after the fix",
  "/projects/sentinel/pipeline.png": "A suspicious review triggers a hold on a simulated email",
  "/projects/sentinel/review.png": "The reviewer can inspect the recipient and the rules that triggered the hold",
  "/projects/sentinel/audit.png": "Sentinel verifies the integrity of the audit log",
  "/projects/mentis-ai/mentis-ai-1.png": "Mentis AI wordmark",
  "/projects/mentis-ai/mentis-ai-2.png": "Signing in",
  "/projects/mentis-ai/mentis-ai-3.png": "Conversation",
  "/projects/mentis-ai/mentis-ai-4.png": "Searching the web",
  "/projects/mentis-ai/mentis-ai-5.png": "Using the calculator",
  "/projects/mentis-ai/mentis-ai-6.png": "Exporting a chat",
  "/projects/mentis-ai/mentis-ai-7.png": "Sharing a chat",
  "/projects/endpnt.png": "Developer profile landing page",
  "/projects/attendly/overview.png": "Attendance overview",
  "/projects/attendly/subjects.png": "Subject breakdown",
  "/projects/attendly/simulator.png": "Comparing recorded and projected attendance",
  "/projects/attendly/log.png": "Logging lectures and labs",
  "/projects/attendly/history.png": "Attendance history",
  "/projects/attendly/analytics.png": "Attendance trend and personal goal",
  "/projects/attendly/settings.png": "Semester settings",
  "/projects/service-uptime-monitor/dashboard.png": "Monitor dashboard with 24-hour status and metrics",
  "/projects/service-uptime-monitor/monitor-detail.png": "Monitor detail view and response-time chart",
  "/projects/service-uptime-monitor/check-history.png": "24-hour availability bar and check history",
  "/projects/service-uptime-monitor/login.png": "Sign-in screen",
  "/projects/url-shortener/dashboard.png": "Dashboard with sample links",
  "/projects/url-shortener/edit.png": "Editing a sample link’s destination",
  "/projects/url-shortener/analytics.png": "Seven days of sample click data",
};

interface ProjectCarouselProps {
  images?: string[] | undefined;
  image?: string | undefined;
  portrait?: boolean;
  title: string;
  slug: string;
}

function Gallery({
  pictures,
  title,
  slug,
  portrait,
}: Pick<ProjectCarouselProps, "title" | "slug" | "portrait"> & { pictures: string[] }) {
  const { selectedIndex, scrollPrev, scrollNext, scrollTo } = useCarousel();
  const dialog = useRef<HTMLDialogElement>(null);
  const activeLink = useRef<HTMLAnchorElement>(null);
  const [open, setOpen] = useState(false);
  const [zoom, setZoom] = useState(false);
  const multiple = pictures.length > 1;
  const selected = pictures[selectedIndex];

  function inspect(event: MouseEvent<HTMLAnchorElement>, index: number) {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    if (!dialog.current?.showModal) return;
    event.preventDefault();
    if (index !== selectedIndex) scrollTo(index);
    setOpen(true);
    dialog.current.showModal();
  }

  return (
    <>
      <CarouselContent>
        {pictures.map((src, index) => {
          const current = index === selectedIndex;
          return (
            <CarouselItem
              key={src}
              aria-label={`${index + 1} of ${pictures.length}`}
              className={portrait ? "basis-[78%] min-[30rem]:basis-1/2 sm:basis-1/3" : undefined}
              inert={!portrait && !current}
            >
              <a
                ref={current ? activeLink : undefined}
                href={src}
                onClick={(event) => inspect(event, index)}
                aria-label={`Enlarge ${title} screenshot ${index + 1}: ${screenshotLabels[src] ?? title}`}
                aria-haspopup="dialog"
                className={cn(
                  "group relative block cursor-zoom-in overflow-hidden rounded-xl border border-border bg-card focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-foreground",
                  portrait ? "aspect-[488/1055]" : "aspect-video",
                )}
                style={{ viewTransitionName: current ? `project-image-${slug}` : undefined }}
              >
                <Image
                  src={src}
                  alt={`${title} — ${screenshotLabels[src] ?? `Screenshot ${index + 1}`}`}
                  fill
                  sizes={portrait ? "(max-width: 479px) 78vw, (max-width: 639px) 50vw, 230px" : "(max-width: 768px) calc(100vw - 48px), 720px"}
                  className="object-cover"
                  preload={!portrait && index === 0}
                />
                <span className="absolute right-3 bottom-3 grid size-8 place-items-center rounded-lg bg-background/95 shadow-sm transition-opacity pointer-fine:opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100">
                  <ArrowsOutSimpleIcon size={17} aria-hidden />
                </span>
              </a>
            </CarouselItem>
          );
        })}
      </CarouselContent>
      {multiple && (
        <div className="mt-3 grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-2">
          <CarouselPrevious className="static size-10 translate-y-0" />
          <CarouselDots caption={(selected && screenshotLabels[selected]) ?? title} />
          <CarouselNext className="static size-10 translate-y-0" />
        </div>
      )}

      {/* The carousel handles left/right arrows for both views. */}
      <dialog
        ref={dialog}
        data-portrait={portrait || undefined}
        aria-label={`${title} screenshots`}
        className="screenshot-viewer m-auto w-[96vw] max-w-none overflow-hidden rounded-xl bg-background text-foreground shadow-xl backdrop:bg-black/75"
        onClick={(event) => {
          if (event.target === event.currentTarget) dialog.current?.close();
        }}
        onClose={() => {
          setOpen(false);
          setZoom(false);
          activeLink.current?.focus({ preventScroll: true });
        }}
      >
        <div className="flex items-center gap-1 px-2 py-1.5">
          <button type="button" className="icon-link" aria-label="Close viewer" onClick={() => dialog.current?.close()}>
            <XIcon size={19} />
          </button>
          <span className="ml-1 flex-1 text-sm tabular-nums" aria-live="polite">
            {title} {multiple && `· ${selectedIndex + 1} / ${pictures.length}`}
          </span>
          <button type="button" className="icon-link" aria-label={zoom ? "Zoom out" : "Zoom in"} onClick={() => setZoom(!zoom)}>
            {zoom ? <MagnifyingGlassMinusIcon size={19} /> : <MagnifyingGlassPlusIcon size={19} />}
          </button>
          {multiple && (
            <>
              <button type="button" className="icon-link" aria-label="Previous screenshot" onClick={scrollPrev}>
                <ArrowLeftIcon size={19} />
              </button>
              <button type="button" className="icon-link" aria-label="Next screenshot" onClick={scrollNext}>
                <ArrowRightIcon size={19} />
              </button>
            </>
          )}
        </div>
        {open && selected && (
          <div
            key={selectedIndex}
            tabIndex={zoom ? 0 : undefined}
            role="region"
            aria-label="Screenshot details"
            className="max-h-[calc(90dvh-4rem)] overflow-auto overscroll-contain focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-accent"
          >
            <Image
              src={selected}
              alt={`${title} — ${screenshotLabels[selected] ?? `Screenshot ${selectedIndex + 1}`}`}
              width={portrait ? 488 : 1920}
              height={portrait ? 1055 : 1080}
              unoptimized
              loading="eager"
              className={cn(
                "h-auto w-full",
                portrait && !zoom && "max-h-[calc(90dvh-4rem)] object-contain",
                zoom && "max-w-none",
                zoom && (portrait ? "w-[200%]" : "w-[max(1200px,160vw)]"),
              )}
            />
          </div>
        )}
      </dialog>
    </>
  );
}

export function ProjectCarousel({ images = [], image, title, slug, portrait = false }: ProjectCarouselProps) {
  const pictures = Array.from(new Set(image ? [image, ...images] : images));
  if (!pictures.length) return null;

  return (
    <Carousel
      aria-label={`${title} screenshots`}
      opts={{ align: "start", loop: pictures.length > 1, watchDrag: pictures.length > 1 }}
      className="mb-12 w-full"
    >
      <Gallery pictures={pictures} title={title} slug={slug} portrait={portrait} />
    </Carousel>
  );
}
