"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, ExternalLink, Sparkles } from "lucide-react";

const projects = [
  {
    number: "01",
    title: "IPS Balia School",
    category: "School Website · Professional Experience",
    description:
      "Contributed to the development of the IPS Balia School website while working with Edunext Technologies. The platform presents school information, academics, facilities, and other essential resources through a responsive web experience.",
    technologies: ["Web Development", "Responsive Design", "Frontend"],
    live: "https://ipssikandarpur.in/",
    liveLabel: "Visit Website",
  },
  {
    number: "02",
    title: "Growth Web Solutions",
    category: "Business Website · Full-Stack Development",
    description:
      "Developed a responsive web platform for Growth Web Solutions to showcase website development, digital solutions, and technical services. Built backend REST APIs using Node.js and Express.js to handle contact form submissions and service inquiries.",
    technologies: ["Node.js", "Express.js", "REST APIs", "Responsive Design"],
    live: "https://growthwebsolution.vercel.app/",
    liveLabel: "",
  },
  {
    number: "03",
    title: "Real-Time Emotion Detection Using CNN",
    category: "AI / Machine Learning",
    description:
      "Built a real-time facial emotion detection system using a CNN trained on the FER2013 dataset. Implemented in Python with TensorFlow/Keras and deployed through Streamlit as an interactive web application.",
    technologies: ["Python", "TensorFlow", "Keras", "CNN", "FER2013", "Streamlit"],
    live: "https://emotion-detection-fingax85hdp4f4wtwptdta.streamlit.app/",
    liveLabel: "Try Live Demo",
  },
];

export default function Projects() {
  return (
    <section id="projects" className="section-padding">
      <div className="container-main">
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-14 flex flex-col justify-between gap-5 md:flex-row md:items-end"
        >
          <div>
            <p className="mb-4 flex items-center gap-2 text-sm font-medium uppercase tracking-[0.25em] text-[#c5ff4a]">
              <Sparkles size={15} />
              Selected Work
            </p>
            <h2 className="text-4xl font-semibold tracking-tight sm:text-5xl">
              Projects that bring
              <br />
              <span className="text-[#c5ff4a]">ideas to life.</span>
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-7 text-[#92978e]">
            A collection of professional web development work and personal
            projects exploring full-stack development and artificial intelligence.
          </p>
        </motion.div>

        <div className="space-y-5">
          {projects.map((project, index) => (
            <motion.article
              key={project.number}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group rounded-2xl border border-white/10 bg-white/[0.025] p-6 transition-all duration-300 hover:border-[#c5ff4a]/40 hover:bg-white/[0.045] sm:p-8"
            >
              <div className="flex flex-col gap-7 md:flex-row md:items-start md:justify-between">
                <div className="flex-1">
                  <div className="mb-5 flex flex-wrap items-center gap-3">
                    <span className="text-sm font-medium text-[#c5ff4a]">
                      {project.number}
                    </span>
                    <span className="h-px w-8 bg-white/20" />
                    <span className="text-xs uppercase tracking-wider text-[#92978e]">
                      {project.category}
                    </span>
                  </div>

                  <h3 className="mb-4 text-2xl font-semibold tracking-tight transition-colors group-hover:text-[#c5ff4a] sm:text-3xl">
                    {project.title}
                  </h3>

                  <p className="max-w-2xl text-sm leading-7 text-[#92978e]">
                    {project.description}
                  </p>

                  <div className="mt-6 flex flex-wrap gap-2">
                    {project.technologies.map((technology) => (
                      <span
                        key={technology}
                        className="rounded-full border border-white/10 px-3 py-1.5 text-xs text-[#c6cbc0]"
                      >
                        {technology}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex shrink-0 items-center gap-4 md:pt-2">
                  {project.live && (
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 text-sm font-medium text-[#c5ff4a] transition-colors hover:text-white"
                    >
                      {project.liveLabel}
                      <ExternalLink size={15} />
                    </a>
                  )}
                  <ArrowUpRight
                    size={22}
                    className="text-white/30 transition-all group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-[#c5ff4a]"
                  />
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}