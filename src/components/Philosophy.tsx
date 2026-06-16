"use client";

import { motion } from "framer-motion";
import { philosophy } from "@/lib/data";
import SectionHeading from "@/components/ui/SectionHeading";

export default function Philosophy() {
  return (
    <section id="philosophy" className="relative px-6 py-24 md:py-32">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          label="What I Believe"
          title="Personal Philosophy"
          description="The principles that guide how I work, lead, and create."
        />

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {philosophy.map((item, i) => (
            <motion.div
              key={item.title}
              className="group rounded-2xl border border-white/5 bg-neutral-900/50 p-8 transition-colors hover:border-white/10"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{
                duration: 0.5,
                delay: i * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              <h3 className="mb-3 text-lg font-semibold text-white">
                {item.title}
              </h3>
              <p className="text-sm leading-relaxed text-neutral-400">
                {item.belief}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
