import { ScrollReveal } from "./ScrollReveal";

const skillCategories = [
  {
    title: "Programming Languages",
    skills: ["Python", "JavaScript", "TypeScript", "C++", "Java", "SQL"],
  },
  {
    title: "AI / ML & Data Science",
    skills: ["scikit-learn", "Pandas", "NumPy", "Matplotlib", "FastAPI", "Jupyter"],
  },
  {
    title: "Frontend",
    skills: ["React.js", "Next.js", "Tailwind CSS", "Framer Motion", "HTML5", "CSS3"],
  },
  {
    title: "Backend",
    skills: ["Node.js", "Express.js", "Flask", "REST APIs", "Prisma ORM"],
  },
  {
    title: "Databases",
    skills: ["MongoDB", "MySQL", "PostgreSQL", "Convex", "Neon DB"],
  },
  {
    title: "Developer Tools",
    skills: ["Git", "GitHub", "VS Code", "Postman", "Vercel", "Clerk", "Inngest"],
  },
];

export const SkillsSection = () => {
  return (
    <section id="skills" className="section-padding py-24">
      <div className="max-w-6xl mx-auto">
        <ScrollReveal>
          <p className="heading-section">Skills</p>
          <h2 className="heading-lg text-foreground">Technologies I work with</h2>
        </ScrollReveal>

        <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((cat, i) => (
            <ScrollReveal key={cat.title} delay={0.08 * i}>
              <div className="card-surface p-6 h-full">
                <h3 className="text-sm font-mono font-medium text-primary mb-4">{cat.title}</h3>
                <div className="flex flex-wrap gap-2">
                  {cat.skills.map((s) => (
                    <span key={s} className="skill-chip">{s}</span>
                  ))}
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
};
