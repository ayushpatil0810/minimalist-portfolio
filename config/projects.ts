export const categories = ["AI & ML", "Full stack", "Backend", "Mobile"] as const;
export type Category = (typeof categories)[number];

export type Project = {
  slug: string;
  name: string;
  description: string;
  longDescription: string;
  validation?: string;
  liveUrl?: string;
  githubUrl?: string;
  tech: string[];
  /** Path or URL to a main project screenshot */
  image?: string;
  /** Array of project screenshots for carousel display */
  images?: string[];
  /** Year the project was built */
  year: string;
  categories: Category[];
  /** Whether to include in Selected work on the homepage */
  featured?: boolean;
};

export const projectsData: Project[] = [
  {
    slug: "mentis-ai",
    name: "Mentis AI",
    categories: ["AI & ML", "Full stack"],
    year: "2026",
    featured: true,
    description:
      "A chat workspace for switching between GPT, Claude, and Gemini within a single conversation.",
    longDescription:
      "Mentis AI brings GPT, Claude, and Gemini into a single chat. Users connect their own API keys, switch providers mid-conversation, and branch from an earlier message to compare answers.",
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
    image: "/projects/mentis-ai/mentis-ai-2.png",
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
    categories: ["Full stack"],
    year: "2026",
    featured: true,
    description:
      "A developer profile that brings together repositories, coding activity, and published articles.",
    longDescription:
      "endpnt builds a public developer profile from connected accounts. Developers choose which sections to display, and the page pulls in recent work and tracks visits and link clicks.",
    liveUrl: "https://endpnt.vercel.app",
    githubUrl: "https://github.com/ayushpatil0810/endpnt",
    tech: [
      "Next.js",
      "TypeScript",
      "PostgreSQL",
      "NeonDB",
      "BetterAuth",
      "Shadcn",
      "Tailwind CSS",
      "Vercel",
    ],
    image: "/projects/endpnt.png",
  },
  {
    slug: "flux-ai-research-workspace",
    name: "Flux",
    categories: ["AI & ML"],
    year: "2026",
    featured: false,
    description:
      "A research workspace for searching documents, web pages, and video transcripts together.",
    longDescription:
      "Flux lets researchers ask questions across documents, articles, notes, and videos. Each answer links back to the supporting material so readers can check the original passage in context.",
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
    categories: ["Mobile"],
    year: "2026",
    featured: false,
    description:
      "An offline attendance tracker that forecasts how missed classes affect a semester target.",
    longDescription:
      "Attendly helps students track lectures and labs on their phones. It calculates how many sessions they can miss or need to attend to reach a target, even when lectures and labs carry different weights.",
    validation:
      "The Flutter suite spans 57 test files covering attendance calculations, widgets, and end-to-end flows. GitHub Actions runs static analysis and the tests before building the Android package.",
    githubUrl: "https://github.com/ayushpatil0810/attendly",
    images: [
      "/projects/attendly/overview.png",
      "/projects/attendly/subjects.png",
      "/projects/attendly/log.png",
      "/projects/attendly/history.png",
      "/projects/attendly/analytics.png",
      "/projects/attendly/settings.png",
    ],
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
    categories: ["Backend"],
    year: "2026",
    featured: false,
    description:
      "A REST API for managing custom short links, redirecting visitors, and tracking clicks.",
    longDescription:
      "The service turns long URLs into editable short links. Account holders can change a destination after a link has been shared and track clicks separately for each short code.",
    githubUrl: "https://github.com/ayushpatil0810/url-shortner-backend",
    tech: ["Node.js", "TypeScript", "Drizzle", "Zod", "Express.js", "PostgreSQL"],
  },
  {
    slug: "github-profile-roaster",
    name: "GitHub Profile Roaster",
    categories: ["AI & ML"],
    year: "2025",
    featured: false,
    description:
      "A Flask app that turns public GitHub activity into a personalized comedy roast.",
    longDescription:
      "GitHub Profile Roaster generates a short, humorous critique of a public developer profile. It uses the account’s bio, programming languages, and repository activity to give Gemini specific material for each response.",
    liveUrl: "https://githubprofileroaster.onrender.com",
    githubUrl: "https://github.com/ayushpatil0810/github-profile-roaster",
    tech: ["HTML", "CSS", "Python", "Flask", "GitHub", "Gemini API"],
  },
  {
    slug: "minimalist-portfolio",
    name: "Minimalist Portfolio",
    categories: ["Full stack"],
    year: "2026",
    featured: false,
    description:
      "A personal website with a filterable project archive, case studies, and a résumé.",
    longDescription:
      "This portfolio gives recruiters a short route from a project summary to its technical decisions, source code, and live deployment. A shared page layout keeps case studies consistent as the collection grows.",
    validation:
      "Browser checks cover project filters, keyboard navigation, screenshot controls, and layouts from 320 to 1,440 pixels wide.",
    liveUrl: "https://ayushpatil.in",
    githubUrl: "https://github.com/ayushpatil0810/minimalist-portfolio",
    tech: ["Next.js", "TypeScript", "Tailwind CSS", "React", "Vercel"],
  },
];
