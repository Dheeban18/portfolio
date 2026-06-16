"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { caseStudies } from "@/lib/data";
import type { CaseStudy } from "@/lib/data";
import SectionHeading from "@/components/ui/SectionHeading";

function CaseStudyCard({
  study,
  index,
  onClick,
}: {
  study: CaseStudy;
  index: number;
  onClick: () => void;
}) {
  const gradientMap: Record<string, string> = {
    storytelling: "from-amber-500/10 to-orange-600/10",
    community: "from-emerald-500/10 to-teal-600/10",
    data: "from-blue-500/10 to-indigo-600/10",
    leadership: "from-violet-500/10 to-purple-600/10",
  };

  const borderMap: Record<string, string> = {
    storytelling: "hover:border-amber-500/20",
    community: "hover:border-emerald-500/20",
    data: "hover:border-blue-500/20",
    leadership: "hover:border-violet-500/20",
  };

  return (
    <motion.button
      className={`group relative w-full overflow-hidden rounded-2xl border border-white/5 bg-neutral-900/50 p-8 text-left transition-colors ${borderMap[study.pillar] ?? ""} lg:p-10`}
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{
        duration: 0.6,
        delay: index * 0.08,
        ease: [0.22, 1, 0.36, 1],
      }}
      onClick={onClick}
    >
      <div
        className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${gradientMap[study.pillar] ?? ""} opacity-0 transition-opacity duration-500 group-hover:opacity-100`}
      />
      <div className="relative z-10">
        <div className="mb-4 flex flex-wrap gap-2">
          {study.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full bg-white/5 px-3 py-1 text-xs font-medium text-neutral-400"
            >
              {tag}
            </span>
          ))}
        </div>
        <h3 className="mb-2 text-xl font-semibold tracking-tight text-white sm:text-2xl">
          {study.title}
        </h3>
        <p className="text-sm leading-relaxed text-neutral-400 sm:text-base">
          {study.summary}
        </p>
        <span className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-neutral-500 transition-colors group-hover:text-white">
          Read case study
          <svg
            className="h-4 w-4 transition-transform group-hover:translate-x-1"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M17 8l4 4m0 0l-4 4m4-4H3"
            />
          </svg>
        </span>
      </div>
    </motion.button>
  );
}

function CaseStudyModal({
  study,
  onClose,
}: {
  study: CaseStudy;
  onClose: () => void;
}) {
  const sections = [
    { label: "Context", content: study.context },
    { label: "Challenge", content: study.challenge },
    { label: "Approach", content: study.approach },
    { label: "Execution", content: study.execution },
    { label: "Results", content: study.results },
    { label: "Key Learnings", content: study.keyLearnings },
  ];

  return (
    <motion.div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
    >
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/80 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Content */}
      <motion.div
        className="relative z-10 max-h-[85vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-white/10 bg-neutral-950 p-8 lg:p-10"
        initial={{ opacity: 0, y: 40, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 40, scale: 0.96 }}
        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
      >
        <button
          onClick={onClose}
          className="absolute top-6 right-6 flex h-8 w-8 items-center justify-center rounded-full bg-white/5 text-neutral-400 transition-colors hover:bg-white/10 hover:text-white"
          aria-label="Close"
        >
          <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        <div className="mb-6 flex flex-wrap gap-2">
          {study.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full bg-white/5 px-3 py-1 text-xs font-medium text-neutral-400"
            >
              {tag}
            </span>
          ))}
        </div>
        <h2 className="mb-2 text-3xl font-bold tracking-tight text-white">
          {study.title}
        </h2>
        <p className="mb-8 text-base leading-relaxed text-neutral-400">
          {study.summary}
        </p>

        <div className="space-y-6">
          {sections.map(({ label, content }) => (
            <div key={label}>
              <h3 className="mb-2 text-sm font-semibold uppercase tracking-widest text-neutral-500">
                {label}
              </h3>
              <p className="text-base leading-relaxed text-neutral-300">
                {content}
              </p>
            </div>
          ))}
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function CaseStudies() {
  const [active, setActive] = useState<CaseStudy | null>(null);

  return (
    <section id="case-studies" className="relative px-6 py-24 md:py-32">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          label="Featured Work"
          title="Case Studies"
          description="A closer look at projects that demonstrate how storytelling, community, data, and leadership come together to create impact."
        />

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {caseStudies.map((study, i) => (
            <CaseStudyCard
              key={study.id}
              study={study}
              index={i}
              onClick={() => setActive(study)}
            />
          ))}
        </div>
      </div>

      <AnimatePresence>
        {active && (
          <CaseStudyModal study={active} onClose={() => setActive(null)} />
        )}
      </AnimatePresence>
    </section>
  );
}
