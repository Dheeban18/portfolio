"use client";

import { impactMetrics } from "@/lib/data";
import SectionHeading from "@/components/ui/SectionHeading";
import AnimatedCounter from "@/components/ui/AnimatedCounter";

export default function ImpactDashboard() {
  return (
    <section id="impact" className="relative px-6 py-24 md:py-32">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          label="Impact at a Glance"
          title="Numbers That Tell a Story"
          description="A snapshot of the communities built, leaders developed, and systems created across professional and social impact work."
        />

        <div className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-white/5 bg-white/5 sm:grid-cols-4">
          {impactMetrics.map((metric) => (
            <div
              key={metric.label}
              className="bg-neutral-950 transition-colors hover:bg-neutral-900/80"
            >
              <AnimatedCounter
                value={metric.value}
                prefix={metric.prefix}
                suffix={metric.suffix}
                label={metric.label}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
