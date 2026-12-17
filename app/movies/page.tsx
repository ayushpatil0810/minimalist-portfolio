import Link from "next/link";
import type { Metadata } from "next";
import { defaultSocialImage, siteOrigin } from "@/config/site";
import { ArrowLeftIcon } from "@phosphor-icons/react/dist/ssr";
import { moviesData } from "@/config/movies";
import { MoviesView } from "@/components/movies-view";
import { SiteFooter } from "@/components/site-footer";
import { GoToTop } from "@/components/go-to-top";
import { depthOutlineButtonClasses } from "@/lib/button-classes";
import { FadeUp } from "@/components/about-animations";

export const metadata: Metadata = {
  title: "Movies",
  description: "Films I love, rewatches, and what is on my watchlist.",
  alternates: {
    canonical: "/movies",
  },
  openGraph: {
    images: [defaultSocialImage],
    type: "website",
    locale: "en_US",
    url: `${siteOrigin}/movies`,
    title: "Movies | Ayush Patil",
    description: "Films I love, rewatches, and what is on my watchlist.",
  },
  twitter: {
    images: [defaultSocialImage],
    card: "summary_large_image",
    title: "Movies | Ayush Patil",
    description: "Films I love, rewatches, and what is on my watchlist.",
  },
};

export default function MoviesPage() {
  return (
    <div className="flex-1 bg-background text-foreground">
      <main id="main-content" tabIndex={-1} className="max-w-3xl mx-auto px-6 pt-10">
        <div className="mb-8">
          <Link
            href="/about"
            className={depthOutlineButtonClasses(
              "sm",
              "gap-1.5 font-mono lowercase font-normal text-muted-foreground dark:text-muted-foreground active:scale-[0.97]",
            )}
          >
            <ArrowLeftIcon size={13} />
            <span>about</span>
          </Link>
        </div>

        <FadeUp className="mb-10">
          <h1 className="text-[2rem] md:text-[2.4rem] font-semibold tracking-[-0.03em] leading-[1.1] text-foreground mb-3">
            Movies
          </h1>
          <p className="text-muted-foreground text-[0.95rem] leading-relaxed max-w-xl">
            Films and shows I keep coming back to.
          </p>
        </FadeUp>

        <MoviesView movies={moviesData} />
      </main>
      <SiteFooter />
      <GoToTop />
    </div>
  );
}
