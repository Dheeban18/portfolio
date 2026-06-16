"use client";

import { motion } from "framer-motion";
import { currentFocus } from "@/lib/data";
import SectionHeading from "@/components/ui/SectionHeading";

const statusStyles = {
  active: {
    dot: "bg-emerald-400",
    label: "Active",
    badge: "text-emerald-400 border-emerald-400/20",
  },
  exploring: {
    dot: "bg-amber-400",
    label: "Exploring",
    badge: "text-amber-400 border-amber-400/20",
  },
  ongoing: {
    dot: "bg-blue-400",
    label: "Ongoing",
    badge: "text-blue-400 border-blue-400/20",
  },
} as const;

export default function CurrentFocus() {
  return (
    <section id="focus" className="relative px-6 py-24 md:py-32">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          label="Right Now"
          title="Current Focus"
          description="What I'm actively working on and exploring."
        />

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {currentFocus.map((item, i) => {
            const style = statusStyles[item.status];
            return (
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
                <div className="mb-4 flex items-center gap-2">
                  <span
                    className={`inline-block h-2 w-2 rounded-full ${style.dot}`}
                  />
                  <span
                    className={`rounded-full border px-2.5 py-0.5 text-xs font-medium ${style.badge}`}
                  >
                    {style.label}
                  </span>
                </div>
                <h3 className="mb-2 text-lg font-semibold text-white">
                  {item.title}
                </h3>
                <p className="text-sm leading-relaxed text-neutral-400">
                  {item.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
