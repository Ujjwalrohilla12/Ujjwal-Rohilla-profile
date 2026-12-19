import { Github, Linkedin, Mail, Download } from "lucide-react";

export const Footer = () => {
  return (
    <footer className="section-padding py-10 border-t border-border">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <p className="text-lg font-semibold text-foreground">
              UR<span className="text-primary">.</span>
            </p>
            <p className="text-sm text-muted-foreground mt-1">
              Full Stack Developer · AI/ML Enthusiast · Open to Remote Internships
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <a
              href="https://github.com/Ujjwalrohilla12"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              <Github size={16} />
              GitHub
            </a>
            <a
              href="https://www.linkedin.com/in/ujjwal-rohilla-70a916256/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              <Linkedin size={16} />
              LinkedIn
            </a>
            <a
              href="mailto:rohillaujjwal39@gmail.com"
              className="flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              <Mail size={16} />
              Email
            </a>
            <a
              href="/Ujjwal_Rohilla_Resume.pdf"
              download="Ujjwal_Rohilla_Resume.pdf"
              className="flex items-center gap-1.5 text-sm text-primary hover:text-primary/80 transition-colors"
            >
              <Download size={16} />
              Resume
            </a>
          </div>
        </div>

        <div className="mt-6 pt-6 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-2">
          <p className="text-xs text-muted-foreground">
            © {new Date().getFullYear()} Ujjwal Rohilla. Built with React, TypeScript & Tailwind CSS.
          </p>
          <p className="text-xs text-muted-foreground">
            Delhi, India · Available for Remote Work
          </p>
        </div>
      </div>
    </footer>
  );
};
