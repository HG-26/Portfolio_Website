"use client";

import { motion } from "framer-motion";
import { BriefcaseBusiness, GraduationCap, ArrowUpRight } from "lucide-react";

const experiences = [
  {
    company: "Infosys",
    role: "Digital Specialist Engineer",
    period: "July 2026 – Present",
    type: "Full-time",
    description:
      "Working in a professional technology environment, strengthening software engineering skills and contributing to technology-driven solutions.",
    tags: ["Software Engineering", "Development", "Problem Solving"],
    icon: BriefcaseBusiness,
  },
  {
    company: "Edunext Technologies",
    role: "Web Developer Intern",
    period: "August 2025 – October 2025",
    type: "Internship",
    description:
      "Gained practical experience in web development, working on application development and strengthening frontend development skills.",
    tags: ["Web Development", "Frontend", "Internship"],
    icon: BriefcaseBusiness,
  },
  {
    company: "ABES Engineering College",
    role: "B.Tech – Computer Science & Engineering",
    period: "2022 – 2026",
    type: "Education",
    description:
      "Built a foundation in computer science, programming, databases, software development, and problem-solving.",
    tags: ["Computer Science", "Programming", "Engineering"],
    icon: GraduationCap,
  },
];

export default function Experience() {
  return (
    <section
      id="experience"
      className="section-padding border-t border-white/10"
    >
      <div className="container-main">
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.3em] text-[#c5ff4a]">
            03 / My Journey
          </p>

          <h2 className="text-4xl font-bold tracking-tight sm:text-6xl">
            Experience & <span className="text-[#92978e]">Education.</span>
          </h2>
        </motion.div>

        <div className="relative mt-16 ml-3 space-y-12 border-l border-white/10 pl-8 sm:pl-12">
          {experiences.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.div
                key={item.company}
                initial={{ opacity: 0, x: 25 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.15 }}
                className="relative"
              >
                <div className="absolute -left-[41px] top-1 flex h-10 w-10 items-center justify-center rounded-full border border-[#c5ff4a]/30 bg-[#121512] sm:-left-[61px]">
                  <Icon size={18} className="text-[#c5ff4a]" />
                </div>

                <div className="glass rounded-2xl p-6 sm:p-8">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <span className="rounded-full bg-[#c5ff4a]/10 px-3 py-1 text-xs font-medium text-[#c5ff4a]">
                      {item.type}
                    </span>

                    <span className="text-xs text-[#92978e]">
                      {item.period}
                    </span>
                  </div>

                  <h3 className="mt-5 text-2xl font-bold">{item.role}</h3>

                  <p className="mt-2 text-base font-medium text-[#c5ff4a]">
                    {item.company}
                  </p>

                  <p className="mt-5 max-w-2xl text-sm leading-7 text-[#92978e]">
                    {item.description}
                  </p>

                  <div className="mt-6 flex flex-wrap gap-2">
                    {item.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-white/10 px-3 py-1.5 text-xs text-[#c5c9c0]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}