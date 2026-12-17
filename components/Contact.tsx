"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Mail, MapPin, Phone, Send } from "lucide-react";
import { useState } from "react";

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });

  const phoneNumber = "+91 8791255754";

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const recipient = "goelhardik26@gmail.com";
    const subject = encodeURIComponent(`Portfolio Contact - ${form.name}`);
    const body = encodeURIComponent(
      `Name: ${form.name}\nEmail: ${form.email}\n\nMessage:\n${form.message}`
    );

    window.location.href = `mailto:${recipient}?subject=${subject}&body=${body}`;
  };

  return (
    <section id="contact" className="section-padding">
      <div className="container-main">
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-14"
        >
          <p className="mb-4 text-sm font-medium uppercase tracking-[0.25em] text-[#c5ff4a]">
            Get In Touch
          </p>
          <h2 className="text-4xl font-semibold tracking-tight sm:text-5xl">
            Have a project in
            <br />
            <span className="text-[#c5ff4a]">mind? Let's talk.</span>
          </h2>
        </motion.div>

        <div className="grid gap-12 lg:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, x: -25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <p className="max-w-md text-base leading-8 text-[#92978e]">
              I'm always open to discussing new opportunities, interesting
              projects, and ideas. Feel free to reach out.
            </p>

            <div className="mt-10 space-y-7">
              {/* Email */}
              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#c5ff4a]/10 text-[#c5ff4a]">
                  <Mail size={20} />
                </div>
                <div>
                  <p className="text-xs text-[#92978e]">Email</p>
                  <a
                    href="mailto:goelhardik26@gmail.com"
                    className="mt-1 text-sm transition-colors hover:text-[#c5ff4a]"
                  >
                    goelhardik26@gmail.com
                  </a>
                </div>
              </div>

              {/* Phone */}
              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#c5ff4a]/10 text-[#c5ff4a]">
                  <Phone size={20} />
                </div>
                <div>
                  <p className="text-xs text-[#92978e]">Phone</p>
                  <a
                    href={`tel:${+918791255754}`}
                    className="mt-1 text-sm transition-colors hover:text-[#c5ff4a]"
                  >
                    +91 8791255754
                  </a>
                </div>
              </div>

              {/* Location */}
              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#c5ff4a]/10 text-[#c5ff4a]">
                  <MapPin size={20} />
                </div>
                <div>
                  <p className="text-xs text-[#92978e]">Location</p>
                  <p className="mt-1 text-sm">India</p>
                </div>
              </div>
            </div>

            {/* Social Links */}
            <div className="mt-10 flex gap-6 text-sm text-[#92978e]">
              <a
                href="https://github.com/HG-26"
                target="_blank"
                rel="noreferrer"
                className="transition-colors hover:text-[#c5ff4a]"
              >
                GitHub ↗
              </a>
              <a
                href="https://www.linkedin.com/in/hardik-goel-328ab0215/"
                target="_blank"
                rel="noreferrer"
                className="transition-colors hover:text-[#c5ff4a]"
              >
                LinkedIn ↗
              </a>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.form
            onSubmit={handleSubmit}
            initial={{ opacity: 0, x: 25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-5 rounded-2xl border border-white/10 bg-white/[0.025] p-6 sm:p-8"
          >
            <div>
              <label htmlFor="name" className="mb-2 block text-sm text-[#c6cbc0]">
                Your Name
              </label>
              <input
                id="name"
                required
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="Enter your name"
                className="w-full rounded-xl border border-white/10 bg-[#090b0a] px-4 py-3 text-sm outline-none transition-colors placeholder:text-[#666b63] focus:border-[#c5ff4a]"
              />
            </div>

            <div>
              <label htmlFor="email" className="mb-2 block text-sm text-[#c6cbc0]">
                Your Email
              </label>
              <input
                id="email"
                type="email"
                required
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                placeholder="Enter your email"
                className="w-full rounded-xl border border-white/10 bg-[#090b0a] px-4 py-3 text-sm outline-none transition-colors placeholder:text-[#666b63] focus:border-[#c5ff4a]"
              />
            </div>

            <div>
              <label htmlFor="message" className="mb-2 block text-sm text-[#c6cbc0]">
                Your Message
              </label>
              <textarea
                id="message"
                required
                rows={5}
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                placeholder="Tell me about your project..."
                className="w-full resize-none rounded-xl border border-white/10 bg-[#090b0a] px-4 py-3 text-sm outline-none transition-colors placeholder:text-[#666b63] focus:border-[#c5ff4a]"
              />
            </div>

            <button
              type="submit"
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#c5ff4a] px-6 py-3.5 text-sm font-semibold text-black transition-all hover:bg-white"
            >
              Send Message
              <Send size={16} />
            </button>

            <p className="text-center text-xs text-[#777d73]">
              This form opens your email application to send the message.
            </p>
          </motion.form>
        </div>
      </div>
    </section>
  );
}