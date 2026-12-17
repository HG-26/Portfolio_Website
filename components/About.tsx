"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, GraduationCap, Code2, Rocket } from "lucide-react";

const highlights = [
  {
    icon: GraduationCap,
    title: "Education",
    description: "B.Tech in Computer Science",
    detail: "ABES Engineering College · 2022–2026",
  },
  {
    icon: Code2,
    title: "Development",
    description: "Full-Stack Developer + AI Augumented ",
    detail: "React · Next.js · TypeScript · Backend",
  },
  {
    icon: Rocket,
    title: "Career",
    description: "Working at Infosys",
    detail: "Digital Specialist Engineer",
  },
];

export default function About() {
  return (
    <section id="about" className="section-padding border-t border-white/10">
      <div className="container-main">
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.3em] text-[#c5ff4a]">
            01 / About me
          </p>

          <h2 className="max-w-4xl text-4xl font-bold leading-tight tracking-tight sm:text-6xl">
            Not just writing code.
            <br />
            <span className="text-[#92978e]">
              Building things that matter.
            </span>
          </h2>
        </motion.div>

        <div className="mt-16 grid gap-14 lg:grid-cols-[1.1fr_0.9fr]">
          <motion.div
            initial={{ opacity: 0, x: -25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <p className="text-lg leading-9 text-[#c5c9c0]">
              I'm Hardik, a Computer Science graduate passionate about
              developing useful digital products and solving real-world
              problems through technology.
            </p>

            <p className="mt-6 text-base leading-8 text-[#92978e]">
              My journey revolves around full-stack development, modern web
              technologies, and exploring how AI can make applications
              smarter. I enjoy taking an idea from concept to implementation,
              understanding the problem behind it, and building solutions
              that people can actually use.
            </p>

            <p className="mt-6 text-base leading-8 text-[#92978e]">
              Beyond coding, I'm continuously learning, experimenting with
              new technologies, and improving the way I approach engineering
              problems.
            </p>

            <a
              href="#projects"
              className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-[#c5ff4a] hover:gap-4 transition-all"
            >
              Explore my projects <ArrowUpRight size={17} />
            </a>
          </motion.div>

          <div className="space-y-4">
            {highlights.map((item, index) => {
              const Icon = item.icon;

              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.12 }}
                  className="glass rounded-2xl p-6 transition hover:border-[#c5ff4a]/40"
                >
                  <div className="flex items-start gap-5">
                    <div className="rounded-xl bg-[#c5ff4a]/10 p-3">
                      <Icon className="text-[#c5ff4a]" size={22} />
                    </div>

                    <div>
                      <p className="text-xs uppercase tracking-widest text-[#92978e]">
                        {item.title}
                      </p>
                      <h3 className="mt-2 text-lg font-semibold">
                        {item.description}
                      </h3>
                      <p className="mt-1 text-sm text-[#92978e]">
                        {item.detail}
                      </p>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}