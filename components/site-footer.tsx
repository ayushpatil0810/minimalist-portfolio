import Link from "next/link";
import { FooterAnimation } from "@/components/footer-animation";
import { SocialLinks } from "@/components/social-links";

export function SiteFooter() {
  const year = Math.max(2027, new Date().getFullYear());

  return (
    <FooterAnimation className="mx-auto w-full max-w-3xl px-6 pb-16 md:pb-24">
      <div className="mt-10 flex flex-wrap items-center justify-between gap-3">
        <Link href="/" className="text-sm text-muted-foreground hover:text-accent">
          © {year} Ayush Patil
        </Link>
        <SocialLinks tooltipPlacement="top" />
      </div>
    </FooterAnimation>
  );
}
