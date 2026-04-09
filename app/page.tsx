"use client";

import { motion, Variants } from "framer-motion";
import {
  Mail,
  ExternalLink,
  Server,
  GitBranch,
  Cpu,
  Wrench,
  ArrowRight,
  CircleCheck,
  Terminal,
} from "lucide-react";

// --- Custom Lucide-style Brand Icons ---
const Github = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.02c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A4.8 4.8 0 0 0 8 18v4"></path>
  </svg>
);

const Linkedin = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
    <rect width="4" height="12" x="2" y="9"></rect>
    <circle cx="4" cy="4" r="2"></circle>
  </svg>
);

// --- Animation Variants ---
const fadeInUp: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

const staggerContainer: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.15 } },
};

export default function Portfolio() {
  return (
    <div className="min-h-screen bg-[#050505] text-zinc-300 selection:bg-blue-500/30 font-sans overflow-x-hidden">
      {/* Abstract Background Glow */}
      <div className="fixed inset-0 z-0 pointer-events-none flex justify-center">
        <div className="w-[800px] h-[600px] bg-blue-900/10 rounded-full blur-[120px] opacity-50 absolute top-[-200px]" />
        <div className="w-[600px] h-[500px] bg-purple-900/10 rounded-full blur-[120px] opacity-30 absolute bottom-[-100px] right-[-100px]" />
      </div>

      {/* Main Container */}
      <main className="relative z-10 max-w-5xl mx-auto px-6 py-24 sm:py-32 flex flex-col gap-32">
        {/* --- SECTION 1: HERO --- */}
        <motion.section
          initial="visible"
          animate="visible"
          variants={staggerContainer}
          className="flex flex-col items-start min-h-[60vh] justify-center"
        >
          <motion.div
            variants={fadeInUp}
            className="flex items-center gap-3 mb-6"
          >
            <div className="h-[1px] w-12 bg-blue-500"></div>
            <span className="text-blue-400 text-sm font-medium tracking-wider uppercase">
              Sunil Kumar Rao S
            </span>
          </motion.div>

          <motion.h1
            variants={fadeInUp}
            className="text-5xl sm:text-7xl font-bold tracking-tight text-white mb-4"
          >
            AI Solutions Engineer <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500">
              & Workflow Builder.
            </span>
          </motion.h1>

          <motion.p
            variants={fadeInUp}
            className="text-xl sm:text-2xl text-zinc-400 max-w-2xl font-light mb-8"
          >
            &quot;I build systems, not just features.&quot;
          </motion.p>

          <motion.p
            variants={fadeInUp}
            className="text-base sm:text-lg text-zinc-400 max-w-2xl leading-relaxed mb-10"
          >
            I design and build systems that solve real-world operational
            problems using automation, backend architecture, and AI-driven
            workflows.
          </motion.p>

          <motion.div variants={fadeInUp} className="flex flex-wrap gap-4">
            <a
              href="#projects"
              className="group flex items-center gap-2 px-6 py-3 bg-zinc-100 text-black font-medium rounded-md hover:bg-white transition-all"
            >
              View Projects
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </a>
            <a
              href="#contact"
              className="flex items-center gap-2 px-6 py-3 bg-zinc-900/50 border border-zinc-800 text-white font-medium rounded-md hover:bg-zinc-800 hover:border-zinc-700 transition-all shadow-[0_0_15px_rgba(59,130,246,0.05)] hover:shadow-[0_0_20px_rgba(59,130,246,0.15)]"
            >
              Contact Me
            </a>
          </motion.div>
        </motion.section>

        {/* --- SECTION 2: ABOUT --- */}
        <motion.section
          id="about"
          initial="visible"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={fadeInUp}
        >
          <h2 className="text-3xl font-bold text-white mb-8 flex items-center gap-4">
            <Terminal className="w-6 h-6 text-purple-500" />
            The Narrative
          </h2>
          <div className="grid md:grid-cols-2 gap-12">
            <div className="space-y-6 text-zinc-400 leading-relaxed text-lg">
              <p>
                I started my journey as a backend developer focusing on Node.js
                and APIs. But working in a fast-paced startup environment
                quickly taught me that writing code is only 20% of the job.
              </p>
              <p>
                I shifted my focus from simply completing tasks to{" "}
                <strong className="text-white font-medium">
                  taking ownership of systems
                </strong>
                . I realized the highest leverage comes from solving operational
                problems and streamlining data flows.
              </p>
              <p>
                Today, my focus is at the intersection of{" "}
                <strong className="text-white font-medium">
                  AI, workflow automation, and system design
                </strong>
                . I don&apos;t just bolt on LLMs; I build deterministic,
                reliable workflows around them to solve tangible business
                constraints.
              </p>
            </div>
            <div className="bg-zinc-900/30 border border-zinc-800/50 rounded-xl p-8 backdrop-blur-sm">
              <h3 className="text-xl font-semibold text-white mb-6">
                Core Focus
              </h3>
              <ul className="space-y-4">
                {[
                  "Architecting scalable backend data flows",
                  "Building AI logic that produces structured outputs",
                  "Automating complex, multi-step business operations",
                  "End-to-end system ownership and reliability",
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <CircleCheck className="w-5 h-5 text-blue-500 shrink-0 mt-0.5" />
                    <span className="text-zinc-300">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </motion.section>

        {/* --- SECTION 3: EXPERIENCE --- */}
        <motion.section
          initial="visible"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={fadeInUp}
        >
          <h2 className="text-3xl font-bold text-white mb-8">Experience</h2>
          <div className="group relative bg-zinc-900/20 border border-zinc-800 rounded-2xl p-8 md:p-10 transition-all hover:border-zinc-700 hover:shadow-[0_0_30px_-5px_rgba(168,85,247,0.15)]">
            <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
              <div>
                <h3 className="text-2xl font-bold text-white mb-1">
                  Founding Software Engineer
                </h3>
                <p className="text-blue-400 font-medium">
                  FeedMyEv Energy India LLP
                </p>
              </div>
              <span className="text-zinc-500 font-mono text-sm bg-zinc-900 px-3 py-1 rounded-full border border-zinc-800 w-fit">
                Startup Environment
              </span>
            </div>

            <ul className="space-y-5 text-zinc-300">
              <li className="flex gap-4">
                <div className="mt-1.5 w-1.5 h-1.5 bg-blue-500 rounded-full shrink-0 shadow-[0_0_8px_rgba(59,130,246,0.8)]" />
                <p>
                  Built and managed robust backend systems from scratch,
                  defining the technical foundation in a high-ambiguity startup
                  environment.
                </p>
              </li>
              <li className="flex gap-4">
                <div className="mt-1.5 w-1.5 h-1.5 bg-blue-500 rounded-full shrink-0 shadow-[0_0_8px_rgba(59,130,246,0.8)]" />
                <p>
                  Designed comprehensive APIs, handled complex data workflows,
                  and managed deployment pipelines with a focus on reliability.
                </p>
              </li>
              <li className="flex gap-4">
                <div className="mt-1.5 w-1.5 h-1.5 bg-purple-500 rounded-full shrink-0 shadow-[0_0_8px_rgba(168,85,247,0.8)]" />
                <p>
                  <strong className="text-white">High Ownership:</strong> Acted
                  as the primary owner for system architecture, directly
                  troubleshooting and resolving production-level issues.
                </p>
              </li>
              <li className="flex gap-4">
                <div className="mt-1.5 w-1.5 h-1.5 bg-purple-500 rounded-full shrink-0 shadow-[0_0_8px_rgba(168,85,247,0.8)]" />
                <p>
                  Navigated cross-functional requirements, working across
                  infrastructure, backend, and strategic problem-solving to
                  scale the product under real-world constraints.
                </p>
              </li>
            </ul>
          </div>
        </motion.section>

        {/* --- SECTION 4: SKILLS --- */}
        <motion.section
          initial="visible"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerContainer}
        >
          <h2 className="text-3xl font-bold text-white mb-8">
            Technical Arsenal
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              {
                title: "Systems & Backend",
                icon: Server,
                skills: [
                  "Node.js",
                  "TypeScript",
                  "REST APIs",
                  "PostgreSQL",
                  "MongoDB",
                ],
              },
              {
                title: "Workflow & Automation",
                icon: GitBranch,
                skills: [
                  "System Design",
                  "Process Automation",
                  "Workflow Architecture",
                  "State Machines",
                ],
              },
              {
                title: "AI Integration",
                icon: Cpu,
                skills: [
                  "Prompt Engineering",
                  "AI Workflows",
                  "LLM Orchestration",
                  "RAG Systems",
                ],
              },
              {
                title: "Infrastructure & Tools",
                icon: Wrench,
                skills: ["Docker", "Git", "AWS", "Postman", "Linux"],
              },
            ].map((category, idx) => (
              <motion.div
                key={idx}
                variants={fadeInUp}
                className="bg-[#0a0a0a] border border-zinc-800 rounded-xl p-6 hover:border-zinc-700 transition-colors"
              >
                <category.icon className="w-8 h-8 text-zinc-500 mb-4" />
                <h3 className="text-white font-medium mb-4">
                  {category.title}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill, i) => (
                    <span
                      key={i}
                      className="text-xs font-mono text-zinc-400 bg-zinc-900 px-2 py-1 rounded border border-zinc-800/50"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* --- SECTION 5: FEATURED PROJECTS --- */}
        <motion.section
          id="projects"
          initial="visible"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerContainer}
        >
          <h2 className="text-3xl font-bold text-white mb-8">Featured Work</h2>
          <div className="space-y-8">
            {/* Project 1 */}
            <motion.div
              variants={fadeInUp}
              className="group relative grid lg:grid-cols-12 gap-8 items-center bg-gradient-to-b from-zinc-900/40 to-transparent border border-zinc-800/50 rounded-2xl p-8 overflow-hidden hover:border-zinc-700 transition-colors"
            >
              <div className="absolute top-0 right-0 w-[300px] h-[300px] bg-blue-500/5 rounded-full blur-[80px] group-hover:bg-blue-500/10 transition-colors" />
              <div className="lg:col-span-12 relative z-10">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <p className="text-blue-400 text-sm font-mono mb-2">
                      Flagship Project
                    </p>
                    <h3 className="text-2xl font-bold text-white">
                      AI Quality Workflow Auditor
                    </h3>
                  </div>
                  <a
                    href="#"
                    className="p-2 bg-zinc-900 border border-zinc-800 rounded-md hover:bg-zinc-800 transition-colors text-zinc-400 hover:text-white"
                  >
                    <Github className="w-5 h-5" />
                  </a>
                </div>

                <div className="grid md:grid-cols-3 gap-6 mt-8">
                  <div className="space-y-2">
                    <span className="text-xs uppercase tracking-wider text-zinc-500 font-semibold">
                      Problem
                    </span>
                    <p className="text-sm text-zinc-300">
                      Unstructured, messy defect reports causing compliance
                      bottlenecks in quality assurance.
                    </p>
                  </div>
                  <div className="space-y-2">
                    <span className="text-xs uppercase tracking-wider text-zinc-500 font-semibold">
                      Solution
                    </span>
                    <p className="text-sm text-zinc-300">
                      Built a deterministic AI extraction engine + RAG system to
                      convert unstructured data into strict ISO-compliant NCMR
                      formats.
                    </p>
                  </div>
                  <div className="space-y-2">
                    <span className="text-xs uppercase tracking-wider text-blue-500/80 font-semibold">
                      Impact
                    </span>
                    <p className="text-sm text-white">
                      Turned hours of manual data entry and formatting into an
                      automated, reliable seconds-long workflow.
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Project 2 */}
            <motion.div
              variants={fadeInUp}
              className="group relative grid lg:grid-cols-12 gap-8 items-center bg-zinc-900/20 border border-zinc-800/50 rounded-2xl p-8 hover:border-zinc-700 transition-colors"
            >
              <div className="lg:col-span-12 relative z-10">
                <div className="flex justify-between items-start mb-4">
                  <h3 className="text-2xl font-bold text-white">
                    Workflow Automation Engine
                  </h3>
                  <a
                    href="#"
                    className="p-2 bg-zinc-900 border border-zinc-800 rounded-md hover:bg-zinc-800 transition-colors text-zinc-400 hover:text-white"
                  >
                    <Github className="w-5 h-5" />
                  </a>
                </div>
                <div className="grid md:grid-cols-3 gap-6 mt-8">
                  <div className="space-y-2">
                    <span className="text-xs uppercase tracking-wider text-zinc-500 font-semibold">
                      Problem
                    </span>
                    <p className="text-sm text-zinc-300">
                      Hardcoded business logic making systems rigid and
                      difficult for non-technical users to update.
                    </p>
                  </div>
                  <div className="space-y-2">
                    <span className="text-xs uppercase tracking-wider text-zinc-500 font-semibold">
                      Solution
                    </span>
                    <p className="text-sm text-zinc-300">
                      Engineered a configurable workflow system (no-code logic
                      simulation) where users define triggers, conditions, and
                      actions.
                    </p>
                  </div>
                  <div className="space-y-2">
                    <span className="text-xs uppercase tracking-wider text-purple-500/80 font-semibold">
                      Impact
                    </span>
                    <p className="text-sm text-white">
                      Decoupled logic from deployment, allowing highly flexible
                      system design and rapid operational iteration.
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Project 3 */}
            <motion.div
              variants={fadeInUp}
              className="group relative grid lg:grid-cols-12 gap-8 items-center bg-zinc-900/20 border border-zinc-800/50 rounded-2xl p-8 hover:border-zinc-700 transition-colors"
            >
              <div className="lg:col-span-12 relative z-10">
                <div className="flex justify-between items-start mb-4">
                  <h3 className="text-2xl font-bold text-white">
                    Backend Workflow API System
                  </h3>
                  <a
                    href="#"
                    className="p-2 bg-zinc-900 border border-zinc-800 rounded-md hover:bg-zinc-800 transition-colors text-zinc-400 hover:text-white"
                  >
                    <Github className="w-5 h-5" />
                  </a>
                </div>
                <div className="grid md:grid-cols-3 gap-6 mt-8">
                  <div className="space-y-2">
                    <span className="text-xs uppercase tracking-wider text-zinc-500 font-semibold">
                      Problem
                    </span>
                    <p className="text-sm text-zinc-300">
                      Data siloes and unreliable data transfers between internal
                      microservices.
                    </p>
                  </div>
                  <div className="space-y-2">
                    <span className="text-xs uppercase tracking-wider text-zinc-500 font-semibold">
                      Solution
                    </span>
                    <p className="text-sm text-zinc-300">
                      Designed a robust API architecture tailored strictly for
                      handling real-world data validation and resilient data
                      flowing.
                    </p>
                  </div>
                  <div className="space-y-2">
                    <span className="text-xs uppercase tracking-wider text-blue-500/80 font-semibold">
                      Impact
                    </span>
                    <p className="text-sm text-white">
                      Dramatically reduced system faults, ensuring high
                      reliability and consistency across the product
                      infrastructure.
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </motion.section>

        {/* --- SECTION 6: PHILOSOPHY --- */}
        <motion.section
          initial="visible"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerContainer}
        >
          <div className="bg-zinc-950 border border-zinc-800/60 rounded-3xl p-10 relative overflow-hidden">
            {/* Subtle mesh/grid background effect */}
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div>

            <div className="relative z-10">
              <h2 className="text-3xl font-bold text-white mb-10 text-center">
                Engineering Philosophy
              </h2>
              <div className="grid md:grid-cols-2 gap-8">
                <div className="space-y-3">
                  <h4 className="text-lg font-semibold text-blue-400">
                    Determinism in AI
                  </h4>
                  <p className="text-zinc-400 text-sm leading-relaxed">
                    AI should not be a black box of probability in production.
                    It must be engineered to produce structured, reliable
                    outputs for real-world business systems.
                  </p>
                </div>
                <div className="space-y-3">
                  <h4 className="text-lg font-semibold text-purple-400">
                    Workflows over Features
                  </h4>
                  <p className="text-zinc-400 text-sm leading-relaxed">
                    Isolated features look good in a demo. Connected workflows
                    solve actual operational problems. Automation is where the
                    true value lies.
                  </p>
                </div>
                <div className="space-y-3">
                  <h4 className="text-lg font-semibold text-white">
                    Systems Thinking
                  </h4>
                  <p className="text-zinc-400 text-sm leading-relaxed">
                    Building a feature is coding. Building a system requires
                    understanding constraints, edge cases, failure states, and
                    human-in-the-loop interactions.
                  </p>
                </div>
                <div className="space-y-3">
                  <h4 className="text-lg font-semibold text-white">
                    Adaptability
                  </h4>
                  <p className="text-zinc-400 text-sm leading-relaxed">
                    Real-world problems change constantly. Systems must be
                    configurable and adaptable, avoiding hardcoded brittleness
                    wherever possible.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </motion.section>

        {/* --- SECTION 7 & 8: GITHUB & CONTACT --- */}
        <motion.section
          id="contact"
          initial="visible"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeInUp}
          className="border-t border-zinc-800 pt-20"
        >
          <div className="text-center max-w-2xl mx-auto space-y-8">
            <h2 className="text-4xl font-bold text-white tracking-tight">
              Let&apos;s build a system.
            </h2>
            <p className="text-zinc-400 text-lg">
              Currently open to discussing new opportunities, workflow
              challenges, and AI integrations.
            </p>

            <div className="flex flex-wrap justify-center gap-4 pt-4">
              <a
                href="mailto:your.sunilkumarraos007@gmail.com"
                className="flex items-center gap-2 px-6 py-3 bg-white text-black font-medium rounded-md hover:bg-zinc-200 transition-colors"
              >
                <Mail className="w-4 h-4" />
                Email Me
              </a>
              <a
                href="https://github.com/sunil-kumar-rao-s/"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 px-6 py-3 bg-zinc-900 border border-zinc-800 text-white font-medium rounded-md hover:bg-zinc-800 transition-colors"
              >
                <Github className="w-4 h-4" />
                GitHub Profile
              </a>
              <a
                href="https://www.linkedin.com/in/sunil-kumar-rao-s-13ba60168/"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 px-6 py-3 bg-zinc-900 border border-zinc-800 text-white font-medium rounded-md hover:bg-zinc-800 transition-colors"
              >
                <Linkedin className="w-4 h-4" />
                LinkedIn
              </a>
            </div>
          </div>
        </motion.section>
      </main>

      {/* FOOTER */}
      <footer className="border-t border-zinc-900 mt-20 py-8 text-center text-zinc-600 text-sm font-mono relative z-10">
        <p>
          © {new Date().getFullYear()} Sunil Kumar Rao S. Built with Next.js &
          Framer Motion.
        </p>
      </footer>
    </div>
  );
}
