"use client";

import { motion } from "framer-motion";
import { siteConfig } from "@/lib/data";
import GradientBlur from "@/components/ui/GradientBlur";

export default function Contact() {
  return (
    <section
      id="contact"
      className="relative overflow-hidden px-6 py-24 md:py-32"
    >
      <GradientBlur
        className="left-1/2 top-1/2 h-96 w-96 -translate-x-1/2 -translate-y-1/2"
        color="bg-violet-600/10"
      />

      <div className="relative z-10 mx-auto max-w-3xl text-center">
        <motion.h2
          className="text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl"
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          Let&rsquo;s build something meaningful.
        </motion.h2>
        <motion.p
          className="mx-auto mt-4 max-w-xl text-lg leading-relaxed text-neutral-400"
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
        >
          Whether you&rsquo;re working on social impact, building a team, or
          solving a hard problem with data — I&rsquo;d love to hear from you.
        </motion.p>

        <motion.div
          className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row"
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
        >
          <a
            href={`mailto:${siteConfig.email}`}
            className="inline-flex h-12 items-center justify-center rounded-full bg-white px-8 text-sm font-semibold text-neutral-950 transition-all hover:bg-neutral-200 hover:scale-[1.02] active:scale-[0.98]"
          >
            Get In Touch
          </a>
          <div className="flex items-center gap-6">
            <a
              href={siteConfig.socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm font-medium text-neutral-400 transition-colors hover:text-white"
            >
              LinkedIn
            </a>
            <a
              href={siteConfig.socials.github}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm font-medium text-neutral-400 transition-colors hover:text-white"
            >
              GitHub
            </a>
            <a
              href={siteConfig.socials.twitter}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm font-medium text-neutral-400 transition-colors hover:text-white"
            >
              Twitter
            </a>
          </div>
        </motion.div>
      </div>

      {/* Footer */}
      <div className="relative z-10 mx-auto mt-24 max-w-7xl border-t border-white/5 pt-8">
        <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
          <span className="text-sm text-neutral-500">
            © {new Date().getFullYear()} {siteConfig.name}. All rights reserved.
          </span>
          <span className="text-sm text-neutral-600">
            Built with intention.
          </span>
        </div>
      </div>
    </section>
  );
}
