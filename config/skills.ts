import { icons } from "./icons";

export type Skill = {
  name: string;
  icon?: string | undefined;
};

export type SkillCategory = {
  category: string;
  skills: Skill[];
};

export const skillCategories: SkillCategory[] = [
  {
    category: "Languages",
    skills: [
      { name: "TypeScript", icon: icons["TypeScript"] },
      { name: "Go", icon: icons["Go"] },
      { name: "Python", icon: icons["Python"] },
      { name: "JavaScript", icon: icons["JavaScript"] },
      { name: "SQL", icon: icons["SQL"] },
    ],
  },

  {
    category: "Backend",
    skills: [
      { name: "Node.js", icon: icons["Node.js"] },
      { name: "Express.js", icon: icons["Express.js"] },
      { name: "FastAPI", icon: icons["FastAPI"] },
      // { name: "Bun", icon: icons["Bun"] },
      // { name: "Flask", icon: icons["Flask"] },
    ],
  },
  {
    category: "Frontend",
    skills: [
      { name: "React", icon: icons["React"] },
      { name: "Next.js", icon: icons["Next.js"] },
      { name: "Tailwind CSS", icon: icons["Tailwind CSS"] },
      { name: "Shadcn UI", icon: icons["Shadcn"] },
    ],
  },
  {
    category: "Databases",
    skills: [
      { name: "PostgreSQL", icon: icons["PostgreSQL"] },
      { name: "MongoDB", icon: icons["MongoDB"] },
      { name: "Redis", icon: icons["Redis"] },
    ],
  },
  {
    category: "AI",
    skills: [
      { name: "OpenAI", icon: icons["OpenAI"] },
      { name: "LangChain", icon: icons["LangChain"] },
      { name: "LangGraph", icon: icons["LangGraph"] },
      { name: "Mem0", icon: icons["Mem0"] },
      { name: "Ollama", icon: icons["Ollama"] },
    ],
  },
  {
    category: "DevOps",
    skills: [
      { name: "Docker", icon: icons["Docker"] },
      { name: "Kubernetes", icon: icons["Kubernetes"] },
      { name: "GitHub Actions", icon: icons["GitHub Actions"] },
      { name: "Linux", icon: icons["Linux"] },
      { name: "Vercel", icon: icons["Vercel"] },
    ],
  },
  {
    category: "Tools",
    skills: [
      { name: "Git", icon: icons["Git"] },
      { name: "GitHub", icon: icons["GitHub"] },
      { name: "Postman", icon: icons["Postman"] },
      { name: "VS Code", icon: icons["VS Code"] },
    ],
  },
  {
    category: "Core Concepts",
    skills: [
      { name: "Microservices" },
      { name: "AI Security" },
      { name: "AI Governance" },
      { name: "AI Observability" },
      { name: "Data Structures" },
      { name: "Algorithms" },
      { name: "OOP" },
      { name: "DBMS" },
      { name: "Artificial Intelligence" },
      { name: "Machine Learning" },
    ],
  },
];
