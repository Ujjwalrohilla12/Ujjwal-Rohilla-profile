import { motion } from "framer-motion";
import { ArrowDown, Github, Linkedin, Mail, Download, MapPin } from "lucide-react";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.2 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30, filter: "blur(8px)" },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] },
  },
};

export const HeroSection = () => {
  return (
    <section className="min-h-screen flex items-center section-padding pt-24 relative overflow-hidden">
      {/* Subtle background gradient */}
      <motion.div
        className="absolute inset-0 opacity-5"
        animate={{
          background: [
            "radial-gradient(circle at 20% 50%, hsl(var(--primary)) 0%, transparent 50%)",
            "radial-gradient(circle at 80% 20%, hsl(var(--accent)) 0%, transparent 50%)",
            "radial-gradient(circle at 40% 80%, hsl(var(--primary)) 0%, transparent 50%)",
          ],
        }}
        transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
      />

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="max-w-6xl mx-auto w-full relative z-10"
      >
        {/* Open to Work badge */}
        <motion.div variants={itemVariants} className="mb-6">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-medium bg-green-500/10 text-green-400 border border-green-500/20">
            <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
            Open to Remote Internships &amp; Entry-Level Roles
          </span>
        </motion.div>

        <motion.div variants={itemVariants}>
          <p className="heading-section mb-4">Full Stack Developer · AI/ML Enthusiast</p>
        </motion.div>

        <motion.h1
          variants={itemVariants}
          className="heading-xl text-balance max-w-3xl"
        >
          Hi, I'm{" "}
          <motion.span
            className="text-primary font-black"
            animate={{
              backgroundImage: [
                "linear-gradient(45deg, hsl(var(--primary)), hsl(var(--accent)))",
                "linear-gradient(45deg, hsl(var(--accent)), hsl(var(--primary)))",
                "linear-gradient(45deg, hsl(var(--primary)), hsl(var(--accent)))",
              ],
            }}
            transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
            style={{
              backgroundClip: "text",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              color: "transparent",
              display: "inline-block",
              minWidth: "max-content",
            }}
          >
            Ujjwal Rohilla
          </motion.span>
        </motion.h1>

        <motion.p
          variants={itemVariants}
          className="mt-6 text-lg md:text-xl text-muted-foreground max-w-2xl leading-relaxed"
        >
          B.Tech CSE student building intelligent, scalable web applications with the MERN stack,
          Python, and AI/ML. 3 internships · 6+ projects · Seeking remote opportunities.
        </motion.p>

        <motion.div variants={itemVariants} className="mt-3 flex items-center gap-2 text-sm text-muted-foreground">
          <MapPin size={14} className="text-primary" />
          <span>Delhi, India · Available for Remote Work</span>
        </motion.div>

        <motion.div
          variants={itemVariants}
          className="mt-10 flex flex-wrap items-center gap-4"
        >
          <motion.a
            href="/Ujjwal_Rohilla_Resume.pdf"
            download="Ujjwal_Rohilla_Resume.pdf"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-primary text-primary-foreground font-medium text-sm transition-all duration-300 shadow-lg hover:shadow-xl"
          >
            <Download size={16} />
            Download Resume
          </motion.a>

          <motion.a
            href="#projects"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-lg border border-border text-foreground font-medium text-sm hover:bg-secondary transition-all duration-300"
          >
            View Projects
            <ArrowDown size={16} />
          </motion.a>

          <motion.a
            href="#contact"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-lg border border-primary/40 text-primary font-medium text-sm hover:bg-primary/10 transition-all duration-300"
          >
            Hire Me
          </motion.a>
        </motion.div>

        <motion.div
          variants={itemVariants}
          className="mt-10 flex items-center gap-5"
        >
          {[
            { icon: Github, href: "https://github.com/Ujjwalrohilla12", label: "GitHub" },
            { icon: Linkedin, href: "https://www.linkedin.com/in/ujjwal-rohilla-70a916256/", label: "LinkedIn" },
            { icon: Mail, href: "mailto:rohillaujjwal39@gmail.com", label: "Email" },
          ].map(({ icon: Icon, href, label }, i) => (
            <motion.a
              key={label}
              href={href}
              target={href.startsWith("http") ? "_blank" : undefined}
              rel="noopener noreferrer"
              aria-label={label}
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.8 + i * 0.1, duration: 0.4, type: "spring" }}
              whileHover={{ scale: 1.2 }}
              className="text-muted-foreground hover:text-primary transition-all duration-300 p-2 rounded-full hover:bg-secondary/50"
            >
              <Icon size={20} />
            </motion.a>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
};
