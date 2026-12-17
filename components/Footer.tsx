"use client";

import { ArrowUp, ArrowUpRight } from "lucide-react";

const links = [
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Experience", href: "#experience" },
  { name: "Projects", href: "#projects" },
  { name: "Contact", href: "#contact" },
];

export default function Footer() {
  return (
    <footer className="border-t border-white/10">
      <div className="container-main py-10">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-center">
          <div>
            <a href="#home" className="text-2xl font-bold tracking-tight">
              HG<span className="text-[#c5ff4a]">.</span>
            </a>
            <p className="mt-2 text-sm text-[#92978e]">
              Building digital experiences with code and creativity.
            </p>
          </div>

          <nav className="flex flex-wrap gap-x-6 gap-y-3">
            {links.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-sm text-[#92978e] transition-colors hover:text-[#c5ff4a]"
              >
                {link.name}
              </a>
            ))}
          </nav>
        </div>

        <div className="my-8 h-px bg-white/10" />

        <div className="flex flex-col justify-between gap-4 text-xs text-[#777d73] sm:flex-row sm:items-center">
       <p>© 2026 Hardik Goel. All rights reserved.</p>
          <div className="flex items-center gap-5">
            <a
              href="https://github.com/HG-26"
              target="_blank"
              rel="noreferrer"
              className="transition-colors hover:text-[#c5ff4a]"
            >
              GitHub <ArrowUpRight className="inline" size={12} />
            </a>
            <a
              href="https://www.linkedin.com/in/hardik-goel-328ab0215/"
              target="_blank"
              rel="noreferrer"
              className="transition-colors hover:text-[#c5ff4a]"
            >
              LinkedIn <ArrowUpRight className="inline" size={12} />
            </a>
            <button
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              aria-label="Back to top"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 transition-colors hover:border-[#c5ff4a] hover:text-[#c5ff4a]"
            >
              <ArrowUp size={15} />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}