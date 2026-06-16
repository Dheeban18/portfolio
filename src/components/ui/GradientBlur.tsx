"use client";

import { motion } from "framer-motion";

interface GradientBlurProps {
  className?: string;
  color?: string;
}

export default function GradientBlur({
  className = "",
  color = "bg-blue-500/20",
}: GradientBlurProps) {
  return (
    <motion.div
      className={`absolute rounded-full blur-3xl opacity-30 pointer-events-none ${color} ${className}`}
      animate={{
        scale: [1, 1.1, 1],
        opacity: [0.2, 0.3, 0.2],
      }}
      transition={{
        duration: 8,
        repeat: Infinity,
        ease: "easeInOut",
      }}
    />
  );
}
