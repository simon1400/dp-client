"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { sectionIds } from "@/lib/content";

export default function ScrollProgress() {
  const [progress, setProgress] = useState(0);
  const total = sectionIds.length;

  useEffect(() => {
    const interval = setInterval(() => {
      const idx = (window as unknown as Record<string, unknown>).__fullpageCurrentIndex;
      if (typeof idx === "number") {
        setProgress((idx + 1) / total);
      }
    }, 100);
    return () => clearInterval(interval);
  }, [total]);

  return (
    <motion.div
      className="fixed top-0 left-0 right-0 z-100 h-0.5 origin-left bg-linear-to-r from-primary via-secondary to-tertiary"
      animate={{ scaleX: progress }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
    />
  );
}
