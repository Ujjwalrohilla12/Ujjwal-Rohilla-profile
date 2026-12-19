import { ScrollReveal } from "./ScrollReveal";
import { Code2, Brain, Rocket, Users } from "lucide-react";

const stats = [
  { value: "3+", label: "Internships" },
  { value: "6+", label: "Projects Built" },
  { value: "MERN", label: "Core Stack" },
  { value: "AI/ML", label: "Specialization" },
];

const interests = [
  { icon: Code2, label: "Full Stack Development" },
  { icon: Brain, label: "Machine Learning & AI" },
  { icon: Rocket, label: "Data Science & Analytics" },
  { icon: Users, label: "Open Source Collaboration" },
];

export const AboutSection = () => {
  return (
    <section id="about" className="section-padding section-spacing">
      <div className="max-w-6xl mx-auto">
        <ScrollReveal>
          <p className="heading-section">About</p>
          <h2 className="heading-lg text-foreground">A bit about me</h2>
        </ScrollReveal>

        <div className="mt-10 grid md:grid-cols-2 gap-12">
          <ScrollReveal delay={0.1}>
            <div className="space-y-5 text-muted-foreground leading-relaxed">
              <p>
                I'm a B.Tech Computer Science & Engineering student at University School of
                Information, Communication and Technology (USICT), GGSIPU, Delhi, with a strong
                foundation in full-stack development and a
                growing specialization in AI/ML and Data Science.
              </p>
              <p>
                With internship experience at IBM CSRBOX, Mirai School of Technology, and
                CipherByte Technologies, I've built real-world projects spanning machine learning
                models, computer vision, Python automation, and full-stack web applications.
              </p>
              <p>
                My goal is to secure a remote internship or entry-level role where I can apply
                my skills in Python, MERN stack, and AI/ML to solve meaningful problems and
                grow as an engineer.
              </p>

              <div className="pt-2">
                <p className="text-sm font-medium text-foreground mb-3">Technical Interests</p>
                <div className="grid grid-cols-2 gap-2">
                  {interests.map(({ icon: Icon, label }) => (
                    <div key={label} className="flex items-center gap-2 text-sm">
                      <Icon size={14} className="text-primary shrink-0" />
                      <span>{label}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.2}>
            <div className="grid grid-cols-2 gap-4">
              {stats.map((stat) => (
                <div key={stat.label} className="card-surface p-6 text-center">
                  <div className="text-2xl font-bold text-primary">{stat.value}</div>
                  <div className="mt-1 text-sm text-muted-foreground">{stat.label}</div>
                </div>
              ))}
            </div>

            <div className="mt-6 card-surface p-5">
              <p className="text-sm font-medium text-foreground mb-2">Currently</p>
              <ul className="space-y-1.5 text-sm text-muted-foreground">
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-green-400 shrink-0" />
                  Pursuing B.Tech CSE (Final Year)
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-primary shrink-0" />
                  Building AI/ML & Full Stack projects
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-primary shrink-0" />
                  Open to remote internships worldwide
                </li>
              </ul>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
};
