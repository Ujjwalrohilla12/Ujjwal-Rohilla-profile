import { useState, FormEvent } from "react";
import { ScrollReveal } from "./ScrollReveal";
import { Mail, Phone, Github, Linkedin, Send, CheckCircle, MapPin } from "lucide-react";

export const ContactSection = () => {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
      setTimeout(() => setSubmitted(false), 4000);
      (e.target as HTMLFormElement).reset();
    }, 800);
  };

  return (
    <section id="contact" className="section-padding section-spacing">
      <div className="max-w-6xl mx-auto">
        <ScrollReveal>
          <p className="heading-section">Contact</p>
          <h2 className="heading-lg text-foreground">Let's work together</h2>
        </ScrollReveal>

        {/* Open to Work Banner */}
        <ScrollReveal delay={0.05}>
          <div className="mt-8 p-5 rounded-xl border border-green-500/20 bg-green-500/5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <span className="w-3 h-3 rounded-full bg-green-400 animate-pulse shrink-0" />
              <div>
                <p className="font-semibold text-foreground text-sm">Available for Remote Internships</p>
                <p className="text-xs text-muted-foreground mt-0.5">
                  Open to Data Science, AI/ML, Python, Full Stack, and Software Developer roles
                </p>
              </div>
            </div>
            <a
              href="/Ujjwal_Rohilla_Resume.pdf"
              download="Ujjwal_Rohilla_Resume.pdf"
              className="shrink-0 inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-primary text-primary-foreground text-xs font-medium hover:opacity-90 transition-opacity"
            >
              Download Resume
            </a>
          </div>
        </ScrollReveal>

        <div className="mt-10 grid md:grid-cols-2 gap-12">
          <ScrollReveal delay={0.1}>
            <div className="space-y-6">
              <p className="text-muted-foreground leading-relaxed">
                I'm actively looking for remote internship opportunities and entry-level roles in
                Data Science, AI/ML, Python development, and Full Stack engineering. Feel free to
                reach out — I respond within 24 hours.
              </p>

              <div className="space-y-4">
                {[
                  { icon: Mail, label: "rohillaujjwal39@gmail.com", href: "mailto:rohillaujjwal39@gmail.com" },
                  { icon: Phone, label: "+91 9266333385", href: "tel:+919266333385" },
                  { icon: MapPin, label: "Delhi, India · Remote Available", href: "#" },
                  { icon: Github, label: "github.com/Ujjwalrohilla12", href: "https://github.com/Ujjwalrohilla12" },
                  { icon: Linkedin, label: "LinkedIn Profile", href: "https://www.linkedin.com/in/ujjwal-rohilla-70a916256/" },
                ].map(({ icon: Icon, label, href }) => (
                  <a
                    key={label}
                    href={href}
                    target={href.startsWith("http") ? "_blank" : undefined}
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 text-sm text-muted-foreground hover:text-foreground transition-colors duration-200"
                  >
                    <Icon size={18} className="text-primary shrink-0" />
                    {label}
                  </a>
                ))}
              </div>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.2}>
            {submitted ? (
              <div className="flex flex-col items-center justify-center h-full gap-4 py-12">
                <CheckCircle size={48} className="text-green-400" />
                <p className="text-foreground font-medium">Message sent successfully!</p>
                <p className="text-sm text-muted-foreground text-center">
                  Thanks for reaching out. I'll get back to you within 24 hours.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <input
                  type="text"
                  name="name"
                  placeholder="Your Name"
                  required
                  className="w-full px-4 py-3 text-sm bg-card border border-border rounded-lg text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring transition-shadow"
                />
                <input
                  type="email"
                  name="email"
                  placeholder="Your Email"
                  required
                  className="w-full px-4 py-3 text-sm bg-card border border-border rounded-lg text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring transition-shadow"
                />
                <input
                  type="text"
                  name="subject"
                  placeholder="Subject (e.g. Internship Opportunity)"
                  className="w-full px-4 py-3 text-sm bg-card border border-border rounded-lg text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring transition-shadow"
                />
                <textarea
                  name="message"
                  placeholder="Your Message"
                  rows={5}
                  required
                  className="w-full px-4 py-3 text-sm bg-card border border-border rounded-lg text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring transition-shadow resize-none"
                />
                <button
                  type="submit"
                  disabled={loading}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-primary text-primary-foreground font-medium text-sm active:scale-[0.97] transition-all duration-150 disabled:opacity-60"
                >
                  {loading ? "Sending..." : "Send Message"}
                  <Send size={16} />
                </button>
              </form>
            )}
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
};
