"use client";

import { motion } from "framer-motion";
import {
  ArrowDown,
  ArrowUpRight,
  Sparkles,
} from "lucide-react";
export default function Hero() {
  return (
    <section className="relative flex min-h-screen items-center overflow-hidden pt-24">
      {/* Background effects */}
      <div className="pointer-events-none absolute right-[-10%] top-[15%] h-[450px] w-[450px] rounded-full bg-[#c5ff4a]/10 blur-[140px]" />
      <div className="pointer-events-none absolute bottom-[5%] left-[-10%] h-[300px] w-[300px] rounded-full bg-blue-500/10 blur-[120px]" />

      <div className="container-main relative z-10 grid items-center gap-16 py-20 lg:grid-cols-[1.3fr_0.7fr]">
        <div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-8 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2"
          >
            <span className="h-2 w-2 animate-pulse rounded-full bg-[#c5ff4a]" />
            <span className="text-xs tracking-wide text-[#c5ff4a]">
              FULL-STACK DEVELOPER
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 35 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.15 }}
            className="text-6xl font-bold leading-[1.05] tracking-[-0.06em] sm:text-7xl lg:text-8xl"
          >
            Building
            <br />
            digital
            <br />
            <span className="text-[#c5ff4a]">experiences.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="mt-8 max-w-xl text-base leading-8 text-[#92978e] sm:text-lg"
          >
            Hi, I'm <span className="font-semibold text-white">Hardik</span>.
            A developer passionate about creating modern web applications,
            solving real-world problems, and turning ideas into products.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.45 }}
            className="mt-10 flex flex-wrap items-center gap-4"
          >
            <a
              href="#projects"
              className="inline-flex items-center gap-3 rounded-full bg-[#c5ff4a] px-7 py-4 font-semibold text-black transition hover:scale-105 hover:bg-white"
            >
              Explore my work <ArrowUpRight size={18} />
            </a>

            <a
              href="#contact"
              className="rounded-full border border-white/20 px-7 py-4 text-sm font-medium transition hover:border-[#c5ff4a] hover:text-[#c5ff4a]"
            >
              Contact me
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
            className="mt-12 flex items-center gap-5"
          >
           <a
    href="https://github.com/HG-26"
    target="_blank"
    rel="noreferrer"
    className="text-sm text-[#92978e] hover:text-[#c5ff4a]"
  >
    GitHub ↗
  </a>
 <a
    href="https://www.linkedin.com/in/hardik-goel-328ab0215/"
    target="_blank"
    rel="noreferrer"
    className="text-sm text-[#92978e] hover:text-[#c5ff4a]"
  >
    LinkedIn ↗
  </a>            <span className="h-px w-12 bg-white/20" />
            <span className="text-xs text-[#92978e]">Based in India</span>
          </motion.div>
        </div>

        {/* Creative visual card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.85, rotate: 5 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 0.9, delay: 0.3 }}
          className="relative mx-auto w-full max-w-[390px]"
        >
          <div className="relative aspect-[4/5] overflow-hidden rounded-[32px] border border-white/10 bg-[#121512] p-7">
            <div className="absolute right-[-60px] top-[-60px] h-52 w-52 rounded-full border border-[#c5ff4a]/20" />
            <div className="absolute right-[-30px] top-[-30px] h-40 w-40 rounded-full border border-[#c5ff4a]/20" />

            <div className="relative flex h-full flex-col justify-between">
              <div className="flex items-center justify-between">
                <span className="text-xs tracking-[0.25em] text-[#92978e]">
                  DEVELOPER / 2026
                </span>
                <Sparkles className="text-[#c5ff4a]" size={20} />
              </div>

              <div>
                <div className="mb-6 flex h-24 w-24 items-center justify-center rounded-3xl bg-[#c5ff4a] text-4xl font-bold text-black">
                <img
  src="/profile.jpeg"
  alt="Profile"
  className="h-full w-full rounded-3xl object-cover"
/>
                </div>

                <p className="text-sm text-[#92978e]">Curiosity meets code.</p>
                <h2 className="mt-3 text-5xl font-bold tracking-tight">
                  Think.
                  <br />
                  Build.
                  <br />
                  <span className="text-[#c5ff4a]">Innovate.</span>
                </h2>
              </div>

              <div className="flex items-center justify-between border-t border-white/10 pt-5">
                <span className="text-xs text-[#92978e]">Portfolio / 001</span>
                <ArrowUpRight className="text-[#c5ff4a]" size={22} />
              </div>
            </div>
          </div>

          <div className="absolute -bottom-5 -left-5 rounded-2xl border border-white/10 bg-[#181c17] px-5 py-4 shadow-2xl">
            <p className="text-xs text-[#92978e]">Currently focused on</p>
            <p className="mt-1 text-sm font-semibold text-[#c5ff4a]">
              Full-Stack + AI
            </p>
          </div>
        </motion.div>
      </div>

      <a
        href="#about"
        aria-label="Scroll to about section"
        className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 text-[#92978e] transition hover:text-[#c5ff4a] md:block"
      >
        <ArrowDown className="animate-bounce" size={22} />
      </a>
    </section>
  );
}