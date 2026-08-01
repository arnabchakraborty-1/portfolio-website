import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { motion, useScroll, useTransform } from "framer-motion";
import { Award, Briefcase, Calendar, ChevronRight, Code2, Coffee, Database, Globe, Mail, Phone, Terminal } from "lucide-react";
import { useEffect, useState } from "react";
import { FaLinkedinIn } from "react-icons/fa";
import { SiCplusplus, SiCss, SiGit, SiGithub, SiHtml5, SiJavascript, SiLeetcode, SiMysql, SiPython, SiReact } from "react-icons/si";

const fadeIn = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
};

const skills = [
  { name: "Java", icon: Coffee },
  { name: "C", icon: Terminal },
  { name: "C++", icon: SiCplusplus },
  { name: "Python", icon: SiPython },
  { name: "JavaScript", icon: SiJavascript },
  { name: "SQL", icon: Database },
  { name: "HTML5", icon: SiHtml5 },
  { name: "CSS3", icon: SiCss },
  { name: "ReactJS", icon: SiReact },
  { name: "REST APIs", icon: Globe },
  { name: "Git", icon: SiGit },
  { name: "GitHub", icon: SiGithub },
  { name: "VS Code", icon: Terminal },
  { name: "MySQL", icon: SiMysql },
];

const projects = [
  {
    title: "Netflix Clone",
    description: "A responsive Netflix-inspired streaming interface built with ReactJS, featuring dynamic content rendering, modern UI components, and seamless navigation.",
    tags: ["ReactJS", "JavaScript", "CSS"],
    github: "https://github.com/arnabchakraborty-1/netflix-clone",
  },
  {
    title: "Portfolio Website",
    description: "A responsive portfolio built with ReactJS showcasing projects, skills, certifications, and contact details, with optimized performance and modern UI design.",
    tags: ["ReactJS", "JavaScript", "Tailwind CSS"],
    github: "https://github.com/arnabchakraborty-1/portfolio-website",
  },
  {
    title: "Weather Application",
    description: "A weather forecasting application using REST APIs to fetch and display real-time weather data, with robust error handling.",
    tags: ["JavaScript", "REST APIs", "HTML/CSS"],
    github: "https://github.com/arnabchakraborty-1/weather-app",
  },
  {
    title: "Task Tracker Web Application",
    description: "A task management application supporting task creation, editing, deletion, and completion tracking, with a clean, responsive interface.",
    tags: ["ReactJS", "JavaScript", "CSS"],
    github: "https://github.com/arnabchakraborty-1/task-tracker",
  },
];

const certifications = [
  { name: "Python Programming", link: "https://drive.google.com/file/d/1WJdKx3901HNiytbagHIp9maSJwKH5HM5/view?usp=sharing" },
  { name: "Data Science & Analytics", link: "https://drive.google.com/file/d/1xxffkpVJRCpC0XH-Ik0W-C2TK13aFEnF/view?usp=sharing" },
  { name: "AI for Beginners", link: "https://drive.google.com/file/d/1QPh0breh9PaylKANeyGY98LzlyX04SAL/view?usp=sharing" },
  { name: "Cybersecurity Awareness", link: "https://drive.google.com/file/d/1zYojMQ8TEW--SjFVG06YJTIw823Y3X79/view?usp=sharing" },
  { name: "Protex Hackathon", link: "https://drive.google.com/file/d/1T1Ds7b0CWjOQUHurGTg-bZBOeo0bS0Ln/view?usp=sharing" },
];

export default function App() {
  const [activeSection, setActiveSection] = useState("home");
  const { scrollYProgress } = useScroll();
  const headerOpacity = useTransform(scrollYProgress, [0, 0.05], [0, 1]);
  const headerY = useTransform(scrollYProgress, [0, 0.05], [-20, 0]);

  useEffect(() => {
    const handleScroll = () => {
      const sections = ["home", "experience", "projects", "skills", "education"];
      const scrollPosition = window.scrollY + 100;
      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const top = element.offsetTop;
          const height = element.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
          }
        }
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollTo = (id: string) => {
    const element = document.getElementById(id);
    if (element) window.scrollTo({ top: element.offsetTop - 80, behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-background font-sans selection:bg-primary/20 selection:text-primary">

      {/* Sticky Nav */}
      <motion.header
        style={{ opacity: headerOpacity, y: headerY }}
        className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border"
      >
        <div className="container mx-auto px-6 h-16 flex items-center justify-between">
          <div className="font-mono font-bold text-xl tracking-tighter cursor-pointer" onClick={() => scrollTo('home')}>
            AC<span className="text-primary">.</span>
          </div>
          <nav className="hidden md:flex items-center gap-8">
            {["Experience", "Projects", "Skills", "Education"].map((item) => (
              <button key={item} onClick={() => scrollTo(item.toLowerCase())}
                className={`text-sm font-medium transition-colors hover:text-primary ${activeSection === item.toLowerCase() ? "text-primary" : "text-muted-foreground"}`}>
                {item}
              </button>
            ))}
          </nav>
          <Button variant="outline" size="sm" asChild>
            <a href="mailto:arnabc0000@gmail.com">
              <Mail className="w-4 h-4 mr-2" />Contact Me
            </a>
          </Button>
        </div>
      </motion.header>

      <main>
        {/* Hero */}
        <section id="home" className="min-h-screen flex items-center pt-20 pb-20 overflow-hidden relative">
          <div className="absolute inset-0 z-0 bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-primary/10 via-background to-background" />
          <div className="container mx-auto px-6 relative z-10">
            <motion.div initial="hidden" animate="visible" variants={staggerContainer} className="max-w-4xl">
              <motion.div variants={fadeIn} className="flex items-center gap-2 mb-6">
                <div className="h-px w-12 bg-primary" />
                <span className="font-mono text-primary font-medium uppercase tracking-wider text-sm">Software Engineer</span>
              </motion.div>
              <motion.h1 variants={fadeIn} className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight mb-8 text-foreground">
                Hi, I'm Arnab <br />
                <span className="text-muted-foreground">I build things for the web.</span>
              </motion.h1>
              <motion.p variants={fadeIn} className="text-lg md:text-xl text-muted-foreground leading-relaxed max-w-2xl mb-12">
                Computer Science undergraduate with strong foundations in Data Structures, Algorithms, DBMS, OOP, Operating Systems, and Computer Networks. Experienced in building responsive web applications with ReactJS, JavaScript, SQL, and REST APIs — passionate about writing clean, scalable software and solving complex algorithmic problems.
              </motion.p>
              <motion.div variants={fadeIn} className="flex flex-wrap items-center gap-4">
                <Button size="lg" className="h-12 px-8 font-medium" onClick={() => scrollTo('projects')}>
                  View My Work <ChevronRight className="ml-2 w-4 h-4" />
                </Button>
                <Button size="lg" variant="outline" className="h-12 px-6" asChild>
                  <a href="tel:+917047736968">
                    <Phone className="w-5 h-5" /><span className="sr-only">Call</span>
                  </a>
                </Button>
                <Button size="lg" variant="outline" className="h-12 px-6" asChild>
                  <a href="https://www.linkedin.com/in/arnab-chakraborty1" target="_blank" rel="noreferrer">
                    <FaLinkedinIn className="w-5 h-5" /><span className="sr-only">LinkedIn</span>
                  </a>
                </Button>
                <Button size="lg" variant="outline" className="h-12 px-6" asChild>
                  <a href="https://github.com/arnabchakraborty-1" target="_blank" rel="noreferrer">
                    <SiGithub className="w-5 h-5" /><span className="sr-only">GitHub</span>
                  </a>
                </Button>
                <Button size="lg" variant="outline" className="h-12 px-6" asChild>
                  <a href="https://leetcode.com/arnabchakraborty1" target="_blank" rel="noreferrer">
                    <SiLeetcode className="w-5 h-5" /><span className="sr-only">LeetCode</span>
                  </a>
                </Button>
              </motion.div>
            </motion.div>
          </div>
        </section>

        {/* Experience */}
        <section id="experience" className="py-24 bg-secondary/50">
          <div className="container mx-auto px-6">
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={fadeIn} className="mb-16">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Experience</h2>
              <div className="h-1 w-20 bg-primary" />
            </motion.div>
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={staggerContainer} className="max-w-4xl">
              <div className="relative pl-8 md:pl-0">
                <div className="hidden md:block absolute left-1/4 top-0 bottom-0 w-px bg-border" />
                <motion.div variants={fadeIn} className="relative md:flex group">
                  <div className="md:w-1/4 pt-2 md:pr-8 md:text-right relative">
                    <div className="absolute -left-10 md:-right-2.5 top-3.5 w-5 h-5 rounded-full border-4 border-background bg-primary z-10 group-hover:scale-125 transition-transform" />
                    <div className="text-sm font-mono text-primary font-medium mb-1">June 2026 – July 2026</div>
                    <div className="text-sm text-muted-foreground flex items-center md:justify-end gap-1">
                      <Briefcase className="w-3.5 h-3.5" />Beeskilled
                    </div>
                  </div>
                  <div className="md:w-3/4 pb-12 md:pl-12 pt-2">
                    <h3 className="text-xl font-bold mb-2">Web Developer Intern</h3>
                    <ul className="space-y-3 mb-6">
                      <li className="flex items-start gap-3 text-muted-foreground">
                        <span className="text-primary mt-1">▹</span>
                        <span>Developed responsive web pages and reusable UI components using HTML, CSS, JavaScript, and ReactJS.</span>
                      </li>
                      <li className="flex items-start gap-3 text-muted-foreground">
                        <span className="text-primary mt-1">▹</span>
                        <span>Collaborated using Git/GitHub to improve application performance, debug issues, and follow software development best practices.</span>
                      </li>
                    </ul>
                    <div className="flex flex-wrap gap-2">
                      {["HTML", "CSS", "JavaScript", "ReactJS", "Git"].map(tag => (
                        <Badge key={tag} variant="secondary" className="font-mono font-normal">{tag}</Badge>
                      ))}
                    </div>
                    <Button variant="outline" size="sm" asChild>
                      <a href="https://drive.google.com/file/d/1hcp0GbyhIlxD9qMbRorhKXmqv8zRJfav/view?usp=sharing" target="_blank" rel="noreferrer">
                        <Award className="w-4 h-4 mr-2" />View Certificate
                      </a>
                    </Button>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Projects */}
        <section id="projects" className="py-24">
          <div className="container mx-auto px-6">
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={fadeIn} className="mb-16">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Featured Projects</h2>
              <div className="h-1 w-20 bg-primary" />
            </motion.div>
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={staggerContainer} className="grid gap-8 md:grid-cols-2">
              {projects.map((project) => (
                <motion.div key={project.title} variants={fadeIn} className="group relative bg-card rounded-2xl border border-border p-8 hover:shadow-xl hover:border-primary/50 transition-all duration-300 flex flex-col">
                  <div className="mb-6">
                    <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                      <Code2 className="w-6 h-6" />
                    </div>
                  </div>
                  <h3 className="text-2xl font-bold mb-3 group-hover:text-primary transition-colors">{project.title}</h3>
                  <p className="text-muted-foreground mb-6 flex-grow">{project.description}</p>
                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.tags.map(tech => (
                      <Badge key={tech} variant="outline" className="font-mono text-xs">{tech}</Badge>
                    ))}
                  </div>
                  <Button variant="outline" className="mt-auto w-fit" asChild>
                    <a href={project.github} target="_blank" rel="noreferrer">
                      <SiGithub className="w-4 h-4 mr-2" />Source Code
                    </a>
                  </Button>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* Skills */}
        <section id="skills" className="py-24 bg-secondary/50">
          <div className="container mx-auto px-6">
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={fadeIn} className="mb-16 text-center">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Technical Arsenal</h2>
              <div className="h-1 w-20 bg-primary mx-auto mb-6" />
              <p className="text-muted-foreground max-w-2xl mx-auto">A toolkit of languages, frameworks, and technologies I use to build robust applications and solve complex problems.</p>
            </motion.div>
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={staggerContainer} className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-6 max-w-6xl mx-auto">
              {skills.map((skill) => (
                <motion.div key={skill.name} variants={fadeIn} whileHover={{ y: -5 }}
                  className="bg-card border border-border rounded-xl p-6 flex flex-col items-center justify-center gap-4 hover:border-primary hover:shadow-md transition-all group">
                  <skill.icon className="w-10 h-10 text-muted-foreground group-hover:text-primary transition-colors" />
                  <span className="font-medium text-sm text-center">{skill.name}</span>
                </motion.div>
              ))}
            </motion.div>
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={fadeIn}
              className="mt-16 max-w-3xl mx-auto bg-card border border-border rounded-2xl p-8 text-center">
              <h3 className="text-lg font-bold mb-4">Soft Skills</h3>
              <div className="flex flex-wrap justify-center gap-3">
                {["Problem Solving", "Communication", "Team Collaboration"].map(skill => (
                  <Badge key={skill} variant="secondary" className="px-4 py-2 text-sm">{skill}</Badge>
                ))}
              </div>
            </motion.div>
          </div>
        </section>

        {/* Education */}
        <section id="education" className="py-24">
          <div className="container mx-auto px-6">
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={fadeIn} className="mb-16">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Education & Certifications</h2>
              <div className="h-1 w-20 bg-primary" />
            </motion.div>
            <div className="grid md:grid-cols-2 gap-12 max-w-5xl">
              <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={staggerContainer} className="space-y-8">
                <motion.div variants={fadeIn} className="relative pl-6 border-l-2 border-border">
                  <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-background border-2 border-primary" />
                  <h3 className="text-xl font-bold">Bachelor of Technology in CSE</h3>
                  <div className="text-primary font-medium mb-2">Guru Gobind Singh Indraprastha University (GGSIPU)</div>
                  <div className="text-sm text-muted-foreground flex items-center gap-2 mb-4"><Calendar className="w-4 h-4" />2023 – 2027</div>
                  <p className="text-muted-foreground mb-4"><strong className="text-foreground">GPA:</strong> 8.6/10</p>
                  <div className="space-y-2">
                    <div className="text-sm font-medium">Relevant Coursework:</div>
                    <div className="flex flex-wrap gap-2">
                      {["DSA", "DBMS", "OOP", "OS", "CN"].map(course => (
                        <Badge key={course} variant="outline" className="font-mono text-xs">{course}</Badge>
                      ))}
                    </div>
                  </div>
                </motion.div>
                <motion.div variants={fadeIn} className="relative pl-6 border-l-2 border-border">
                  <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-background border-2 border-muted-foreground" />
                  <h3 className="text-xl font-bold">Class XII (CBSE)</h3>
                  <div className="text-primary font-medium mb-1">Burnpur Riverside School</div>
                  <div className="text-muted-foreground">88% — 2022</div>
                </motion.div>
                <motion.div variants={fadeIn} className="relative pl-6 border-l-2 border-border">
                  <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-background border-2 border-muted-foreground" />
                  <h3 className="text-xl font-bold">Class X (CBSE)</h3>
                  <div className="text-primary font-medium mb-1">Burnpur Riverside School</div>
                  <div className="text-muted-foreground">94% — 2020</div>
                </motion.div>
              </motion.div>
              <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={staggerContainer}>
                <motion.div variants={fadeIn} className="bg-primary/5 border border-primary/20 rounded-2xl p-8 relative overflow-hidden">
                  <Award className="absolute -right-6 -bottom-6 w-32 h-32 text-primary/10" />
                  <div className="relative z-10">
                    <h3 className="text-xl font-bold mb-6 flex items-center gap-3">
                      <Award className="w-6 h-6 text-primary" />Certifications
                    </h3>
                    <div className="space-y-3">
                      {certifications.map((cert) => (
                        <a key={cert.name} href={cert.link} target="_blank" rel="noreferrer" className="bg-card border border-border rounded-xl p-4 hover:border-primary/50 hover:shadow-md transition-all flex items-center gap-3 group">
                          <div className="w-2 h-2 rounded-full bg-primary flex-shrink-0" />
                          <div className="font-medium text-sm group-hover:text-primary transition-colors flex-1">{cert.name}</div>
                          <ChevronRight className="w-4 h-4 text-muted-foreground group-hover:text-primary group-hover:translate-x-1 transition-all" />
                        </a>
                      ))}
                    </div>
                  </div>
                </motion.div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="py-12 border-t border-border bg-card">
          <div className="container mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="font-mono font-bold text-xl tracking-tighter">AC<span className="text-primary">.</span></div>
            <div className="text-sm text-muted-foreground text-center">
              <div>Designed & Built by Arnab Chakraborty.</div>
              <div className="mt-1">arnabc0000@gmail.com · +91 7047736968</div>
            </div>
            <div className="flex items-center gap-4">
              <a href="https://www.linkedin.com/in/arnab-chakraborty1" target="_blank" rel="noreferrer" className="text-muted-foreground hover:text-primary transition-colors">
                <FaLinkedinIn className="w-5 h-5" /><span className="sr-only">LinkedIn</span>
              </a>
              <a href="https://github.com/arnabchakraborty-1" target="_blank" rel="noreferrer" className="text-muted-foreground hover:text-primary transition-colors">
                <SiGithub className="w-5 h-5" /><span className="sr-only">GitHub</span>
              </a>
              <a href="mailto:arnabc0000@gmail.com" className="text-muted-foreground hover:text-primary transition-colors">
                <Mail className="w-5 h-5" /><span className="sr-only">Email</span>
              </a>
              <a href="https://leetcode.com/arnabchakraborty1" target="_blank" rel="noreferrer" className="text-muted-foreground hover:text-primary transition-colors">
                <SiLeetcode className="w-5 h-5" /><span className="sr-only">LeetCode</span>
              </a>
            </div>
          </div>
        </footer>
      </main>
    </div>
  );
}