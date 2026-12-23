import Link from "next/link";
import type { Metadata } from "next";
import { defaultSocialImage, siteOrigin } from "@/config/site";
import { moviesData } from "@/config/movies";
import { MoviesView } from "@/components/movies-view";
import { SiteFooter } from "@/components/site-footer";
import { GoToTop } from "@/components/go-to-top";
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
      <main id="main-content" tabIndex={-1} className="portfolio-page detail-page">
        <Link href="/about" className="section-link page-back">About</Link>

        <FadeUp className="mb-9 sm:mb-12">
          <h1>Movies</h1>
          <p className="page-intro mt-3 text-muted-foreground">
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
