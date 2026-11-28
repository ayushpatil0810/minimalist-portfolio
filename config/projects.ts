export type Project = {
  slug: string;
  name: string;
  description: string;
  longDescription?: string;
  insight?: string;
  liveUrl?: string;
  githubUrl?: string;
  tech: string[];
  /** Path or URL to a main project screenshot */
  image?: string;
  /** Array of project screenshots for carousel display */
  images?: string[];
  /** Year the project was built */
  year?: string;
  /** Category/type label */
  category?: string;
  /** Whether to feature prominently on home/projects page */
  featured?: boolean;
};

export const projectsData: Project[] = [
  {
    slug: "mentis-ai",
    name: "Mentis AI",
    category: "AI / Full Stack",
    year: "2026",
    featured: true,
    description:
      "An elegant, fast AI assistant supporting OpenAI, Anthropic, and Gemini models with native web search, tools, and BYOK key privacy.",
    longDescription:
      "Mentis AI is a full stack AI workspace built with Next.js 16, Vercel AI SDK, Better Auth, and PostgreSQL. Users can interact with OpenAI, Anthropic, and Gemini models using encrypted keys, streaming responses, server tools (Web Search, URL Reader, Calculator, Search), conversation branching, and PDF or Markdown exporting.",
    insight:
      "Designed with a decoupled provider architecture, server tool execution engine, and dynamic key injection with AES 256 encryption.",
    liveUrl: "https://mentis.ayushpatil.in",
    githubUrl: "https://github.com/ayushpatil0810/mentis-ai",
    tech: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Shadcn",
      "PostgreSQL",
      "Drizzle",
      "BetterAuth",
      "OpenAI SDK",
      "Gemini API",
      "Vercel",
    ],
    image: "/projects/mentis-ai/mentis-ai-1.png",
    images: [
      "/projects/mentis-ai/mentis-ai-1.png",
      "/projects/mentis-ai/mentis-ai-2.png",
      "/projects/mentis-ai/mentis-ai-3.png",
      "/projects/mentis-ai/mentis-ai-4.png",
      "/projects/mentis-ai/mentis-ai-5.png",
      "/projects/mentis-ai/mentis-ai-6.png",
      "/projects/mentis-ai/mentis-ai-7.png",
    ],
  },
  {
    slug: "endpnt",
    name: "endpnt",
    category: "Full Stack Product",
    year: "2026",
    featured: true,
    description:
      "A platform enabling developers to create customizable portfolio pages with a single shareable link",
    longDescription:
      "endpnt is a developer-first portfolio and link-in-bio platform that centralizes a developer's digital identity into a single customizable profile. It integrates with GitHub, LeetCode, Dev.to, Medium, and Hashnode to automatically surface technical contributions and content.",
    insight:
      "Designed around reusable profile schemas instead of hardcoded sections.",
    liveUrl: "https://endpnt.vercel.app",
    githubUrl: "https://github.com/ayushpatil0810/endpnt",
    tech: [
      "Next.js",
      "TypeScript",
      "PostgreSQL",
      "NeonDB",
      "BetterAuth",
      "Shadcn",
      "Tailwind",
      "Vercel",
    ],
    image: "/projects/endpnt.png",
  },
  {
    slug: "flux-ai-research-workspace",
    name: "Flux",
    category: "AI & Knowledge Management",
    year: "2026",
    featured: false,
    description:
      "An AI-powered research workspace that turns PDFs, office documents, web pages, and YouTube transcripts into cited conversations and interactive study artifacts.",
    longDescription:
      "Full-stack AI knowledge workspace built with Next.js 16, React 19, Drizzle ORM, PostgreSQL, Pinecone, Inngest, and the Vercel AI SDK, featuring a HyDE + Reciprocal Rank Fusion RAG pipeline, durable background ingestion, and cross-session memory.",
    githubUrl: "https://github.com/ayushpatil0810/flux_lm",
    tech: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "PostgreSQL",
      "Drizzle",
      "BetterAuth",
      "OpenAI SDK",
      "Pinecone",
      "Inngest",
      "Redis",
      "Zod",
      "Docker",
      "Bun",
    ],
  },
  {
    slug: "attendly",
    name: "Attendly",
    category: "Mobile Application",
    year: "2026",
    featured: false,
    description:
      "Offline-first attendance companion for college students with dual-policy math, what-if simulation, and native Android widgets.",
    longDescription:
      "A cross-platform Flutter mobile application that helps university students track actual conducted classes across Lecture and Lab components, calculate exact safe-absence and recovery targets, simulate hypothetical attendance scenarios, and back up records locally.",
    githubUrl: "https://github.com/ayushpatil0810/attendly",
    tech: [
      "Flutter",
      "Dart",
      "Riverpod",
      "GoRouter",
      "SQLite",
      "Drift",
      "Kotlin",
      "GitHub Actions",
    ],
  },
  {
    slug: "url-shortener",
    name: "URL Shortener Service",
    category: "Backend",
    year: "2026",
    featured: false,
    description:
      "A secure, scalable URL shortener with custom links, analytics, and JWT authentication using Node.js and PostgreSQL.",
    longDescription:
      "A production-ready URL shortening backend service that enables users to create, manage, and track shortened URLs through a secure REST API. The system supports custom short codes, click analytics, URL management, and high-performance redirection.",
    insight:
      "Optimized redirects for constant-time lookup and reduced database load.",
    githubUrl: "https://github.com/ayushpatil0810/url-shortner-backend",
    tech: ["Node.js", "TypeScript", "Drizzle", "Zod", "Express.js"],
  },
  {
    slug: "github-profile-roaster",
    name: "GitHub Profile Roaster",
    category: "AI / Fun",
    year: "2025",
    featured: false,
    description:
      "A fun web application that analyzes your GitHub profile and repositories to generate roasts using Gemini AI.",
    longDescription:
      "A lightweight web app that takes any GitHub username, pulls repository and profile metadata via the GitHub API, and feeds it into a Gemini LLM chain to produce a witty, personalized roast of the developer.",
    insight:
      "Leveraged LLM chaining to dynamically score and analyze repository metadata.",
    liveUrl: "https://githubprofileroaster.onrender.com",
    githubUrl: "https://github.com/ayushpatil0810/github-profile-roaster",
    tech: ["HTML", "CSS", "Python", "Flask", "GitHub", "Gemini API"],
  },
  {
    slug: "minimalist-portfolio",
    name: "Minimalist Portfolio",
    category: "Frontend",
    year: "2026",
    featured: false,
    description:
      "A minimalist portfolio built with Next.js and TypeScript, showcasing projects and skills with a clean, editorial design.",
    longDescription:
      "This very site, built with intentional restraint. The design philosophy centers on typography, whitespace, and meaningful motion over decoration.",
    insight:
      "Focused on an intentional, asymmetric design to reflect a backend engineer's aesthetic.",
    liveUrl: "https://ayushpatil.in",
    githubUrl: "https://github.com/ayushpatil0810/minimalist-portfolio",
    tech: ["Next.js", "TypeScript", "Tailwind CSS", "React", "Vercel"],
  },
];
