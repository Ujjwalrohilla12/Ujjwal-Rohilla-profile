import { ScrollReveal } from "./ScrollReveal";
import { ExternalLink, Github, Star } from "lucide-react";

interface Project {
  id: number;
  name: string;
  description: string;
  longDescription: string;
  tech: string[];
  github: string;
  live?: string;
  featured?: boolean;
  category: "ai-ml" | "fullstack" | "web";
}

const projects: Project[] = [
  {
    id: 1,
    name: "AI Trip Planner",
    description: "Intelligent travel planning app with AI-powered personalized itineraries, hotel recommendations, and interactive maps.",
    longDescription: "Full-stack Next.js application using Google Gemini API for AI-powered trip generation, Convex for real-time database, Clerk for authentication, and Google Places API for location data.",
    tech: ["Next.js", "TypeScript", "Google Gemini API", "Convex", "Clerk", "Tailwind CSS", "Framer Motion"],
    github: "https://github.com/Ujjwalrohilla12/Tour_Planner",
    featured: true,
    category: "fullstack",
  },
  {
    id: 2,
    name: "Mental Health Prediction",
    description: "ML model predicting student mental health impact from social media usage patterns using scikit-learn and FastAPI.",
    longDescription: "End-to-end machine learning project: data preprocessing, feature engineering, model training with scikit-learn, and a FastAPI backend serving predictions via a web interface.",
    tech: ["Python", "scikit-learn", "Pandas", "FastAPI", "Jupyter Notebook", "HTML/CSS/JS"],
    github: "https://github.com/Ujjwalrohilla12",
    featured: true,
    category: "ai-ml",
  },
  {
    id: 3,
    name: "AegisFlow — Project Management System",
    description: "Full-stack intelligent project management platform with workspaces, task tracking, analytics, and real-time collaboration.",
    longDescription: "Built with React, Node.js, Express, Prisma ORM, Neon PostgreSQL, and Clerk Auth. Features include workspace management, task analytics with Recharts, calendar view, and background jobs with Inngest.",
    tech: ["React", "Node.js", "Express.js", "Prisma", "PostgreSQL", "Clerk", "Redux Toolkit", "Recharts"],
    github: "https://github.com/Ujjwalrohilla12/Project-Management-System",
    category: "fullstack",
  },
  {
    id: 4,
    name: "Taskora — Task Management App",
    description: "Modern task management application with role-based access, project boards, and team collaboration features.",
    longDescription: "Full-stack app with React + Vite frontend and Node.js/Express backend. Features include member management, permission guards, and a clean dashboard UI.",
    tech: ["React", "TypeScript", "Node.js", "Express.js", "Tailwind CSS", "Vite"],
    github: "https://github.com/Ujjwalrohilla12",
    category: "fullstack",
  },
  {
    id: 5,
    name: "Dice Roll Simulator",
    description: "Interactive dice roll simulator with rolling history, statistics, and clean Unicode dice UI.",
    tech: ["HTML", "CSS", "JavaScript"],
    longDescription: "A fun interactive web app with dice rolling animations, history tracking, and probability statistics.",
    github: "https://github.com/Ujjwalrohilla12/DICE_ROLL",
    category: "web",
  },
  {
    id: 6,
    name: "CodSoft Web Projects",
    description: "Collection of responsive web development projects built during the CodSoft internship program.",
    tech: ["HTML", "CSS", "JavaScript"],
    longDescription: "Multiple web projects covering responsive layouts, interactive UI components, and modern CSS techniques.",
    github: "https://github.com/Ujjwalrohilla12/Codsoft",
    category: "web",
  },
];

const categoryLabels: Record<string, string> = {
  "all": "All",
  "ai-ml": "AI / ML",
  "fullstack": "Full Stack",
  "web": "Web",
};

const languageColors: Record<string, string> = {
  TypeScript: "hsl(210, 60%, 55%)",
  JavaScript: "hsl(50, 75%, 55%)",
  Python: "hsl(210, 55%, 50%)",
  HTML: "hsl(12, 75%, 55%)",
  CSS: "hsl(264, 50%, 55%)",
  "Next.js": "hsl(0, 0%, 70%)",
  React: "hsl(193, 95%, 68%)",
};

import { useState } from "react";

export const ProjectsSection = () => {
  const [activeFilter, setActiveFilter] = useState<"all" | "ai-ml" | "fullstack" | "web">("all");

  const filtered = activeFilter === "all" ? projects : projects.filter((p) => p.category === activeFilter);
  const featured = filtered.filter((p) => p.featured);
  const rest = filtered.filter((p) => !p.featured);

  return (
    <section id="projects" className="section-padding py-24">
      <div className="max-w-6xl mx-auto">
        <ScrollReveal>
          <p className="heading-section">Projects</p>
          <h2 className="heading-lg text-foreground">Things I've built</h2>
        </ScrollReveal>

        <ScrollReveal delay={0.1}>
          <div className="mt-8 flex flex-wrap gap-2">
            {Object.entries(categoryLabels).map(([key, label]) => (
              <button
                key={key}
                onClick={() => setActiveFilter(key as typeof activeFilter)}
                className={`px-4 py-2 text-sm rounded-lg font-medium transition-all duration-200 active:scale-[0.97] ${
                  activeFilter === key
                    ? "bg-primary text-primary-foreground"
                    : "bg-secondary text-secondary-foreground hover:bg-muted"
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </ScrollReveal>

        {featured.length > 0 && (
          <div className="mt-8 grid md:grid-cols-2 gap-6">
            {featured.map((project, i) => (
              <ScrollReveal key={project.id} delay={0.08 * i}>
                <ProjectCard project={project} featured />
              </ScrollReveal>
            ))}
          </div>
        )}

        <div className="mt-6 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {rest.map((project, i) => (
            <ScrollReveal key={project.id} delay={0.06 * i}>
              <ProjectCard project={project} />
            </ScrollReveal>
          ))}
        </div>

        <ScrollReveal delay={0.2}>
          <div className="mt-10 text-center">
            <a
              href="https://github.com/Ujjwalrohilla12"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-muted-foreground hover:text-foreground border border-border rounded-lg hover:bg-secondary transition-all duration-200"
            >
              <Github size={16} />
              View All on GitHub
            </a>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};

const ProjectCard = ({ project, featured }: { project: Project; featured?: boolean }) => {
  const primaryTech = project.tech[0];
  return (
    <div className={`card-surface p-6 h-full flex flex-col ${featured ? "border-primary/20" : ""}`}>
      <div className="flex items-start justify-between gap-3 mb-3">
        <h3 className={`font-semibold text-foreground ${featured ? "text-lg" : "text-base"}`}>
          {project.name}
        </h3>
        <div className="flex items-center gap-1.5 shrink-0">
          {featured && (
            <span className="text-xs font-mono px-2 py-0.5 rounded bg-primary/10 text-primary border border-primary/20">
              Featured
            </span>
          )}
          {project.category === "ai-ml" && (
            <span className="text-xs font-mono px-2 py-0.5 rounded bg-purple-500/10 text-purple-400 border border-purple-500/20">
              AI/ML
            </span>
          )}
        </div>
      </div>

      <p className="text-sm text-muted-foreground leading-relaxed flex-1 mb-4">
        {featured ? project.longDescription : project.description}
      </p>

      <div className="flex flex-wrap gap-1.5 mb-4">
        {project.tech.slice(0, featured ? 6 : 4).map((t) => (
          <span key={t} className="text-xs px-2 py-0.5 rounded-md bg-secondary text-secondary-foreground border border-border">
            {t}
          </span>
        ))}
        {project.tech.length > (featured ? 6 : 4) && (
          <span className="text-xs px-2 py-0.5 rounded-md bg-secondary text-muted-foreground border border-border">
            +{project.tech.length - (featured ? 6 : 4)}
          </span>
        )}
      </div>

      <div className="flex items-center justify-between mt-auto">
        <span className="flex items-center gap-1.5 text-xs text-muted-foreground">
          <span
            className="w-2.5 h-2.5 rounded-full"
            style={{ backgroundColor: languageColors[primaryTech] || "hsl(215, 15%, 50%)" }}
          />
          {primaryTech}
        </span>

        <div className="flex items-center gap-2">
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="text-muted-foreground hover:text-foreground transition-colors"
            aria-label="GitHub"
          >
            <Github size={16} />
          </a>
          {project.live && (
            <a
              href={project.live}
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-primary transition-colors"
              aria-label="Live Demo"
            >
              <ExternalLink size={16} />
            </a>
          )}
        </div>
      </div>
    </div>
  );
};
