export const categories = ["AI & ML", "Full stack", "Backend", "Mobile"] as const;
export type Category = (typeof categories)[number];

export type Project = {
  slug: string;
  name: string;
  descriptor?: string;
  description: string;
  longDescription: string;
  validation?: string;
  validationHeading?: string;
  liveUrl?: string;
  githubUrl?: string;
  tech: string[];
  /** Path or URL to a main project screenshot */
  image?: string;
  /** Set to [] for projects without a visual interface. */
  images?: string[];
  /** Year the project was built */
  year: string;
  categories: Category[];
  /** Whether to include in Selected work on the homepage */
  featured?: boolean;
};

export const projectsData: Project[] = [
  {
    slug: "flux-ai-research-workspace",
    name: "Flux",
    descriptor: "AI Research Workspace",
    categories: ["AI & ML", "Full stack"],
    year: "2026",
    featured: true,
    description:
      "An AI research workspace that links answers to the original PDF page, web article, or video timestamp.",
    longDescription:
      "Flux is an AI research workspace for comparing documents, web pages, and YouTube videos. Users can ask a question across several sources and open a citation to check the original passage or video timestamp.",
    validationHeading: "Testing",
    validation:
      "41 automated tests cover source imports, search, citation checks, and recovery after interrupted research.",
    liveUrl: "http://flux.ayushpatil.in/",
    githubUrl: "https://github.com/ayushpatil0810/flux_lm",
    tech: ["Next.js", "TypeScript", "PostgreSQL", "LangGraph", "Pinecone"],
    image: "/projects/flux-ai-research-workspace/home.png",
    images: [
      "/projects/flux-ai-research-workspace/home.png",
      "/projects/flux-ai-research-workspace/citations.png",
      "/projects/flux-ai-research-workspace/study-tools.png",
    ],
  },
  {
    slug: "forge",
    name: "Forge",
    descriptor: "AI Coding Agent",
    categories: ["AI & ML"],
    year: "2026",
    featured: true,
    description:
      "An AI coding agent for the terminal that reviews files, proposes edits, and runs tests.",
    longDescription:
      "Forge is an AI coding agent that runs in the terminal. Developers can ask it to investigate a failing test, review the proposed edit, and see whether the fix passes.",
    validationHeading: "Testing",
    validation:
      "Automated tests cover approvals, rejected edits, and file recovery. A scripted 50-turn conversation checks that Forge can summarize older messages, keep recent exchanges intact, and resume the session.",
    githubUrl: "https://github.com/ayushpatil0810/forge",
    tech: ["Go", "SQLite", "Git", "Ollama"],
    image: "/projects/forge/terminal.png",
    images: [
      "/projects/forge/terminal.png",
      "/projects/forge/failing-test.png",
      "/projects/forge/verification.png",
    ],
  },
  {
    slug: "parcel",
    name: "Parcel",
    descriptor: "Distributed Job Queue",
    categories: ["Backend"],
    year: "2026",
    featured: true,
    description:
      "A job queue that schedules background tasks and recovers interrupted work if a worker crashes.",
    longDescription:
      "Parcel is a distributed job queue built with Go and PostgreSQL. It lets an app run tasks like generating reports in the background so users can keep working.",
    validationHeading: "Testing",
    validation:
      "In a local benchmark, four workers completed 100,000 no-op jobs in 49 seconds. In a separate crash test, a replacement worker finished the interrupted report 7.5 seconds after the first worker stopped.",
    githubUrl: "https://github.com/ayushpatil0810/parcel",
    images: [],
    tech: ["Go", "PostgreSQL", "Docker"],
  },
  {
    slug: "sentinel",
    name: "Sentinel",
    descriptor: "AI Agent Security",
    categories: ["AI & ML", "Backend"],
    year: "2026",
    featured: false,
    description:
      "A security dashboard that checks AI agent actions and sends risky requests to a human reviewer.",
    longDescription:
      "Sentinel checks what an AI agent reads and what it tries to do. In a simulated support workflow, a product review asks the agent to email customer data. Sentinel flags the instruction and holds the email for review.",
    validationHeading: "Testing",
    validation:
      "121 automated backend tests cover input screening, approvals, and the audit log. They also check that users can’t approve their own requests and that rules still apply when the AI model is unavailable.",
    githubUrl: "https://github.com/ayushpatil0810/sentinel",
    tech: ["Python", "FastAPI", "React", "SQLite"],
    image: "/projects/sentinel/pipeline.png",
    images: [
      "/projects/sentinel/pipeline.png",
      "/projects/sentinel/review.png",
      "/projects/sentinel/audit.png",
    ],
  },
  {
    slug: "mentis-ai",
    name: "Mentis AI",
    descriptor: "Multi-Model Chat",
    categories: ["AI & ML", "Full stack"],
    year: "2026",
    featured: false,
    description:
      "An AI chat application that lets users switch between GPT, Claude, and Gemini in one conversation.",
    longDescription:
      "Mentis AI is a web-based AI chat application that supports GPT, Claude, and Gemini.",
    validationHeading: "Testing",
    validation:
      "16 automated tests cover model selection, chat titles, message text, and search highlights.",
    liveUrl: "https://mentis.ayushpatil.in",
    githubUrl: "https://github.com/ayushpatil0810/mentis-ai",
    tech: ["Next.js", "TypeScript", "PostgreSQL", "Vercel AI SDK"],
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
    slug: "attendly",
    name: "Attendly",
    descriptor: "Attendance Tracker",
    categories: ["Mobile"],
    year: "2026",
    featured: false,
    description:
      "An offline attendance tracker that shows students how many classes they can miss or need to attend.",
    longDescription:
      "Attendly is a mobile app for tracking college attendance without an account or internet connection. Students can check their progress in each subject and see how a missed lecture or lab would affect their semester average.",
    validationHeading: "Testing",
    validation:
      "358 Flutter tests cover attendance calculations, QR imports, backup recovery, and the app’s screens. They also verify that simulations leave saved records unchanged.",
    githubUrl: "https://github.com/ayushpatil0810/attendly",
    images: [
      "/projects/attendly/overview.png",
      "/projects/attendly/subjects.png",
      "/projects/attendly/simulator.png",
      "/projects/attendly/log.png",
      "/projects/attendly/history.png",
      "/projects/attendly/analytics.png",
      "/projects/attendly/settings.png",
    ],
    tech: ["Flutter", "Dart", "SQLite"],
  },
  {
    slug: "endpnt",
    name: "endpnt",
    descriptor: "Developer Portfolio Builder",
    categories: ["Full stack"],
    year: "2026",
    featured: false,
    description:
      "A developer portfolio builder that automatically updates GitHub activity, LeetCode stats, and published articles.",
    longDescription:
      "endpnt is a portfolio builder for developers. It brings projects, work experience, coding activity, and published articles together on one public page.",
    validationHeading: "Testing",
    validation:
      "Local checks with simulated data covered sync failures, the five-minute refresh limit, and the 24-hour cookie that prevents repeat views from inflating visit counts.",
    liveUrl: "https://endpnt.vercel.app",
    githubUrl: "https://github.com/ayushpatil0810/endpnt",
    tech: ["Next.js", "TypeScript", "PostgreSQL"],
    image: "/projects/endpnt.png",
  },
  {
    slug: "service-uptime-monitor",
    name: "Service Uptime Monitor",
    categories: ["Full stack", "Backend"],
    year: "2026",
    featured: false,
    description:
      "A dashboard that checks websites and APIs for outages and tracks how quickly they respond.",
    longDescription:
      "Service Uptime Monitor is a web app that checks whether websites and APIs are online. Developers can see when a service slowed down, inspect a failed check, and confirm when the service is back up.",
    validationHeading: "Testing",
    validation:
      "50 automated tests cover sign-in, scheduling, timeouts, and overlapping checks. They also verify that a manual check updates the dashboard metrics and appears first in the history.",
    githubUrl: "https://github.com/ayushpatil0810/uptime-monitor",
    image: "/projects/service-uptime-monitor/dashboard.png",
    images: [
      "/projects/service-uptime-monitor/dashboard.png",
      "/projects/service-uptime-monitor/monitor-detail.png",
      "/projects/service-uptime-monitor/check-history.png",
      "/projects/service-uptime-monitor/login.png",
    ],
    tech: ["TypeScript", "React", "Node.js", "MongoDB"],
  },
  {
    slug: "url-shortener",
    name: "URL Shortener Service",
    categories: ["Backend"],
    year: "2026",
    featured: false,
    description:
      "An API for creating short links, updating their destinations, and tracking clicks.",
    longDescription:
      "URL Shortener Service is a REST API that turns long URLs into short, shareable links. For example, a résumé can point to the same short link even after a portfolio moves to a new domain.",
    validationHeading: "Testing",
    validation:
      "13 local checks covered link creation, redirects, ownership, and analytics. In a test with 12 simultaneous visits, both the in-memory database and simulated Redis counted all 12 clicks.",
    githubUrl: "https://github.com/ayushpatil0810/url-shortner-backend",
    image: "/projects/url-shortener/dashboard.png",
    images: [
      "/projects/url-shortener/dashboard.png",
      "/projects/url-shortener/edit.png",
      "/projects/url-shortener/analytics.png",
    ],
    tech: ["TypeScript", "Node.js", "PostgreSQL", "Redis"],
  },
];
