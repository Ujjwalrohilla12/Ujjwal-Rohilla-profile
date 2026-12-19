import { ScrollReveal } from "./ScrollReveal";
import { GraduationCap, BookOpen } from "lucide-react";

const education = [
  {
    degree: "Bachelor of Technology (B.Tech)",
    field: "Computer Science & Engineering",
    institution: "University School of Information, Communication and Technology (USICT)",
    university: "Guru Gobind Singh Indraprastha University (GGSIPU)",
    location: "Delhi, India",
    period: "2022 – 2026",
    status: "Pursuing",
    highlights: [
      "Data Structures & Algorithms",
      "Machine Learning",
      "Database Management Systems",
      "Operating Systems",
      "Computer Networks",
      "Software Engineering",
    ],
  },
];

export const EducationSection = () => {
  return (
    <section id="education" className="section-padding py-24">
      <div className="max-w-6xl mx-auto">
        <ScrollReveal>
          <p className="heading-section">Education</p>
          <h2 className="heading-lg text-foreground">Academic background</h2>
        </ScrollReveal>

        <div className="mt-10 space-y-6">
          {education.map((edu, i) => (
            <ScrollReveal key={edu.institution} delay={0.1 * i}>
              <div className="card-surface p-8 max-w-3xl">
                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-xl bg-primary/10 shrink-0">
                    <GraduationCap size={24} className="text-primary" />
                  </div>
                  <div className="flex-1">
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <div>
                        <h3 className="font-semibold text-foreground text-lg">{edu.degree}</h3>
                        <p className="text-primary text-sm font-medium mt-0.5">{edu.field}</p>
                      </div>
                      <span className="text-xs font-mono px-2.5 py-1 rounded-full bg-primary/10 text-primary border border-primary/20">
                        {edu.status}
                      </span>
                    </div>

                    <p className="text-foreground text-sm font-medium mt-3">{edu.institution}</p>
                    <p className="text-muted-foreground text-sm">{edu.university}</p>
                    <p className="text-muted-foreground text-xs mt-1">{edu.location} · {edu.period}</p>

                    <div className="mt-4">
                      <div className="flex items-center gap-1.5 text-xs text-muted-foreground mb-2">
                        <BookOpen size={12} className="text-primary" />
                        Key Coursework
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {edu.highlights.map((h) => (
                          <span key={h} className="text-xs px-2.5 py-1 rounded-md bg-secondary text-secondary-foreground border border-border">
                            {h}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
};
