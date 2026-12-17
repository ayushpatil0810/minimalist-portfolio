import type { Metadata } from "next";
import { Syne, Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";
import { ThemeProvider } from "@/components/theme-provider";
import { BottomBlur } from "@/components/bottom-blur";
import { Nav } from "@/components/nav";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { defaultSocialImage, siteOrigin } from "@/config/site";

const syne = Syne({
  variable: "--font-syne",
  subsets: ["latin"],
  display: "swap",
  weight: ["500", "600", "700"],
});

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta-sans",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteOrigin),
  title: {
    default: "Ayush Patil | AI Engineer & Full Stack Developer",
    template: "%s | Ayush Patil",
  },
  description:
    "Portfolio of Ayush Patil, an AI Engineer and Full Stack Developer building agentic AI systems, full-stack apps, and scalable backend systems.",
  keywords: [
    "Ayush Patil",
    "Portfolio",
    "AI Engineer",
    "Agentic AI",
    "Full Stack Developer",
    "Full Stack Engineer",
    "Software Engineer",
    "Backend Engineer",
    "AI Infrastructure",
    "OpenAI",
    "LangChain",
    "LangGraph",
    "Mem0",
    "TypeScript",
    "Go",
    "Python",
    "Next.js",
    "Docker",
    "Kubernetes",
  ],
  authors: [{ name: "Ayush Patil" }],
  creator: "Ayush Patil",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteOrigin,
    title: "Ayush Patil | AI Engineer & Full Stack Developer",
    description:
      "Portfolio of Ayush Patil, an AI Engineer and Full Stack Developer building agentic AI systems, full-stack apps, and scalable backend systems.",
    siteName: "Ayush Patil Portfolio",
    images: [defaultSocialImage],
  },
  twitter: {
    card: "summary_large_image",
    title: "Ayush Patil | AI Engineer & Full Stack Developer",
    description:
      "Portfolio of Ayush Patil, an AI Engineer and Full Stack Developer building agentic AI systems, full-stack apps, and scalable backend systems.",
    images: [defaultSocialImage],
    creator: "@ayushpatil0810",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={cn(
        "h-full",
        "antialiased",
        syne.variable,
        plusJakartaSans.variable,
        jetbrainsMono.variable,
      )}
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col bg-background text-foreground font-sans">
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:rounded-lg focus:bg-background focus:px-4 focus:py-2 focus:text-foreground focus:outline-2 focus:outline-offset-2 focus:outline-foreground"
          >
            Skip to main content
          </a>
          <Nav />
          {children}
          <BottomBlur />
        </ThemeProvider>
        {process.env.VERCEL === "1" && (
          <>
            <Analytics />
            <SpeedInsights />
          </>
        )}
      </body>
    </html>
  );
}
