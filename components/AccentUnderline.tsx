"use client";

import { motion } from "framer-motion";

interface AccentUnderlineProps {
  className?: string;
  delay?: number;
}

// The brand's one recurring motif: a clay stroke that draws itself in.
// Reused under hero headlines, section titles, and the listing index marks.
export function AccentUnderline({ className = "", delay = 0 }: AccentUnderlineProps) {
  return (
    <motion.span
      className={`block h-[3px] origin-left bg-clay ${className}`}
      initial={{ scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay, ease: "easeOut" }}
    />
  );
}
