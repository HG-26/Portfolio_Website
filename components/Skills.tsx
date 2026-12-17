"use client";

import { motion } from "framer-motion";
import {
  Code2,
  Server,
  Database,
  BrainCircuit,
  Wrench,
} from "lucide-react";

const skillGroups = [
  {
    icon: Code2,
    title: "Frontend Development",
    description: "Building modern, responsive web experiences.",
    skills: ["React", "Next.js", "TypeScript", "JavaScript", "Tailwind CSS", "HTML5", "CSS3"],
  },
  {
    icon: Server,
    title: "Backend Development",
    description: "Building APIs and application logic.",
    skills: ["Python", "FastAPI", "Java", "Spring Boot", "REST APIs", "Node.js"],
  },
  {
    icon: Database,
    title: "Databases",
    description: "Working with structured data and storage.",
    skills: ["Oracle", "MySQL", "PostgreSQL", "SQL", "DBMS", "Supabase"],
  },
  {
    icon: BrainCircuit,
    title: "AI & Intelligent Applications",
    description: "Exploring AI-powered product development.",
    skills: ["AI-Augmented Development", "LLM APIs", "Prompt Engineering", "OpenAI API", "AI Integration"],
  },
  {
    icon: Wrench,
    title: "Tools & Technologies",
    description: "Development workflows and deployment.",
    skills: ["Git", "GitHub", "Docker", "Redis", "Vercel", "Postman", "VS Code"],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="section-padding border-t border-white/10">
      <div className="container-main">
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.3em] text-[#c5ff4a]">
            02 / My Toolkit
          </p>

          <h2 className="text-4xl font-bold tracking-tight sm:text-6xl">
            Technologies I <span className="text-[#92978e]">work with.</span>
          </h2>

          <p className="mt-6 max-w-2xl leading-8 text-[#92978e]">
            A growing toolkit of technologies I use to build applications,
            develop backend systems, work with data, and explore AI-powered solutions.
          </p>
        </motion.div>

        <div className="mt-14 grid gap-5 md:grid-cols-2">
          {skillGroups.map((group, index) => {
            const Icon = group.icon;

            return (
              <motion.div
                key={group.title}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="glass rounded-2xl p-7 transition hover:border-[#c5ff4a]/40"
              >
                <div className="flex items-center gap-4">
                  <div className="rounded-xl bg-[#c5ff4a]/10 p-3">
                    <Icon size={23} className="text-[#c5ff4a]" />
                  </div>
                  <h3 className="text-xl font-semibold">{group.title}</h3>
                </div>

                <p className="mt-5 text-sm text-[#92978e]">
                  {group.description}
                </p>

                <div className="mt-6 flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-2 text-xs text-[#d4d8cf] transition hover:border-[#c5ff4a]/50 hover:text-[#c5ff4a]"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}