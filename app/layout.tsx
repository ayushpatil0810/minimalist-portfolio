import type { Metadata } from "next";
import { Syne, Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";
import { ThemeProvider } from "@/components/theme-provider";
import { BottomBlur } from "@/components/bottom-blur";
import { Nav } from "@/components/nav";
import { Toaster } from "react-hot-toast";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";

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
  metadataBase: new URL("https://ayushpatil.in"),
  title: {
    default: "Ayush Patil | AI Engineer & Full Stack Developer",
    template: "%s | Ayush Patil",
  },
  description:
    "Portfolio of Ayush Patil, an AI Engineer and Full Stack Developer building agentic AI systems, full-stack apps, and scalable backend systems.",
  alternates: {
    canonical: "/",
  },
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
    url: "https://ayushpatil.in",
    title: "Ayush Patil | AI Engineer & Full Stack Developer",
    description:
      "Portfolio of Ayush Patil, an AI Engineer and Full Stack Developer building agentic AI systems, full-stack apps, and scalable backend systems.",
    siteName: "Ayush Patil Portfolio",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "Ayush Patil — AI Engineer & Full Stack Developer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Ayush Patil | AI Engineer & Full Stack Developer",
    description:
      "Portfolio of Ayush Patil, an AI Engineer and Full Stack Developer building agentic AI systems, full-stack apps, and scalable backend systems.",
    images: ["/opengraph-image"],
    creator: "@ayushpatil0810",
  },
  icons: {
    icon: "/favicon.ico",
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
          <Nav />
          {children}
          <BottomBlur />
          <Toaster
            position="bottom-right"
            toastOptions={{
              className:
                "!bg-white/95 dark:!bg-zinc-900/95 !text-foreground !border-0 !shadow-[0_0_0_1px_rgba(0,0,0,0.06),0_8px_24px_-4px_rgba(0,0,0,0.12)] dark:!shadow-[0_0_0_1px_rgba(255,255,255,0.1),0_12px_28px_-4px_rgba(0,0,0,0.6)] !rounded-xl !text-xs font-mono",
            }}
          />
        </ThemeProvider>
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
