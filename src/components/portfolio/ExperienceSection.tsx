import { ScrollReveal } from "./ScrollReveal";
import { Briefcase } from "lucide-react";

const experiences = [
  {
    role: "AI/ML Intern",
    company: "IBM CSRBOX",
    period: "2025",
    type: "Remote Internship",
    description:
      "Worked on AI/ML projects leveraging IBM SkillsBuild platform. Gained hands-on experience with enterprise-grade AI workflows, model training, and evaluation.",
    responsibilities: [
      "Completed IBM SkillsBuild AI Fundamentals and Machine Learning modules",
      "Built and evaluated ML models for classification and prediction tasks",
      "Understood enterprise AI deployment workflows and best practices",
    ],
    skills: ["Python", "Machine Learning", "IBM SkillsBuild", "AI Fundamentals"],
  },
  {
    role: "AI/ML Intern",
    company: "Mirai School of Technology",
    period: "2025",
    type: "Virtual Internship",
    description:
      "Developed AI-powered applications and gained hands-on experience with machine learning pipelines, model deployment, and computer vision concepts.",
    responsibilities: [
      "Built ML pipelines for data preprocessing, model training, and evaluation",
      "Worked on computer vision and NLP-based mini-projects",
      "Deployed ML models using Python-based web frameworks",
    ],
    skills: ["Python", "scikit-learn", "Computer Vision", "NLP", "Model Deployment"],
  },
  {
    role: "Python Developer Intern",
    company: "CipherByte Technologies",
    period: "2024",
    type: "Remote Internship",
    description:
      "Built Python-based projects focusing on automation, data processing, and foundational machine learning. Delivered multiple assignments covering core Python concepts.",
    responsibilities: [
      "Developed Python automation scripts for data processing tasks",
      "Implemented foundational ML algorithms from scratch",
      "Completed structured Python programming assignments",
    ],
    skills: ["Python", "Automation", "Data Processing", "Machine Learning Basics"],
  },
  {
    role: "Web Development Intern",
    company: "CodSoft",
    period: "2024",
    type: "Remote Internship",
    description:
      "Completed web development projects covering HTML, CSS, JavaScript, and responsive design principles as part of the CodSoft internship program.",
    responsibilities: [
      "Built responsive web pages using HTML5, CSS3, and JavaScript",
      "Implemented interactive UI components and animations",
      "Delivered multiple web development projects on schedule",
    ],
    skills: ["HTML", "CSS", "JavaScript", "Responsive Design"],
  },
];

export const ExperienceSection = () => {
  return (
    <section id="experience" className="section-padding section-spacing">
      <div className="max-w-6xl mx-auto">
        <ScrollReveal>
          <p className="heading-section">Experience</p>
          <h2 className="heading-lg text-foreground">Where I've worked</h2>
        </ScrollReveal>

        <div className="mt-12 relative">
          <div className="absolute left-4 md:left-6 top-0 bottom-0 w-px bg-border" />

          <div className="space-y-8">
            {experiences.map((exp, i) => (
              <ScrollReveal key={`${exp.company}-${i}`} delay={0.1 * i}>
                <div className="relative pl-12 md:pl-16">
                  <div className="absolute left-2.5 md:left-[18px] top-5 w-3 h-3 rounded-full bg-primary border-2 border-background" />

                  <div className="card-surface p-6">
                    <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 mb-3">
                      <div>
                        <h3 className="font-semibold text-foreground">{exp.role}</h3>
                        <p className="text-sm text-primary font-medium mt-0.5">{exp.company}</p>
                      </div>
                      <div className="flex flex-col items-start sm:items-end gap-1 shrink-0">
                        <span className="text-xs font-mono text-muted-foreground">{exp.period}</span>
                        <span className="text-xs px-2 py-0.5 rounded-full bg-secondary text-secondary-foreground border border-border">
                          {exp.type}
                        </span>
                      </div>
                    </div>

                    <p className="text-sm text-muted-foreground leading-relaxed mb-4">{exp.description}</p>

                    <ul className="space-y-1.5 mb-4">
                      {exp.responsibilities.map((r) => (
                        <li key={r} className="flex items-start gap-2 text-sm text-muted-foreground">
                          <Briefcase size={12} className="text-primary mt-0.5 shrink-0" />
                          {r}
                        </li>
                      ))}
                    </ul>

                    <div className="flex flex-wrap gap-1.5">
                      {exp.skills.map((s) => (
                        <span key={s} className="text-xs px-2 py-0.5 rounded-md bg-primary/10 text-primary border border-primary/20">
                          {s}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
