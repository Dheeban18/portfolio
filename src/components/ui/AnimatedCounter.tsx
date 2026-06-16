"use client";

import { useEffect, useRef, useState } from "react";
import { useInView, motion } from "framer-motion";

interface AnimatedCounterProps {
  value: number;
  prefix?: string;
  suffix?: string;
  label: string;
  duration?: number;
}

export default function AnimatedCounter({
  value,
  prefix = "",
  suffix = "",
  label,
  duration = 2,
}: AnimatedCounterProps) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-50px" });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView) return;

    let start = 0;
    const end = value;
    const step = end / (duration * 60);
    let frame: number;

    const tick = () => {
      start += step;
      if (start >= end) {
        setDisplay(end);
        return;
      }
      setDisplay(Math.floor(start));
      frame = requestAnimationFrame(tick);
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [inView, value, duration]);

  return (
    <motion.div
      ref={ref}
      className="flex flex-col items-center gap-2 p-6"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
    >
      <span className="text-4xl font-bold tracking-tight text-white sm:text-5xl">
        {prefix}
        {display.toLocaleString()}
        {suffix}
      </span>
      <span className="text-sm font-medium tracking-wide uppercase text-neutral-500">
        {label}
      </span>
    </motion.div>
  );
}
