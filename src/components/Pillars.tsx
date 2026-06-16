"use client";

import { motion } from "framer-motion";
import { pillars } from "@/lib/data";
import SectionHeading from "@/components/ui/SectionHeading";

export default function Pillars() {
  return (
    <section id="pillars" className="relative px-6 py-24 md:py-32">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          label="How I Create Impact"
          title="Four Pillars"
          description="Every project I take on — whether professional, social, or creative — is guided by four interconnected pillars."
        />

        <div className="grid gap-6 md:grid-cols-2">
          {pillars.map((pillar, i) => (
            <motion.div
              key={pillar.id}
              className="group relative overflow-hidden rounded-2xl border border-white/5 bg-neutral-900/50 p-8 transition-colors hover:border-white/10 lg:p-10"
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{
                duration: 0.6,
                delay: i * 0.1,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              {/* Gradient hover glow */}
              <div
                className={`pointer-events-none absolute -top-24 -right-24 h-48 w-48 rounded-full bg-gradient-to-br ${pillar.gradient} opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-20`}
              />

              <div className="relative z-10">
                <span className="mb-4 inline-block text-3xl">{pillar.icon}</span>
                <h3 className="mb-2 text-2xl font-semibold tracking-tight text-white">
                  {pillar.title}
                </h3>
                <p className="mb-4 text-base leading-relaxed text-neutral-400">
                  {pillar.theme}
                </p>
                <p className="mb-6 text-sm leading-relaxed text-neutral-500 italic">
                  &ldquo;{pillar.narrative}&rdquo;
                </p>

                {/* Framework */}
                <div className="mb-6 flex flex-wrap items-center gap-2">
                  {pillar.framework.map((step, stepIdx) => (
                    <span key={step} className="flex items-center gap-2">
                      <span className="rounded-full bg-white/5 px-3 py-1 text-xs font-medium text-neutral-300">
                        {step}
                      </span>
                      {stepIdx < pillar.framework.length - 1 && (
                        <span className="text-neutral-600">→</span>
                      )}
                    </span>
                  ))}
                </div>

                {/* Showcase items */}
                <div className="flex flex-wrap gap-2">
                  {pillar.showcaseItems.map((item) => (
                    <span
                      key={item}
                      className="rounded-full border border-white/5 px-3 py-1 text-xs text-neutral-500 transition-colors hover:border-white/10 hover:text-neutral-300"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
