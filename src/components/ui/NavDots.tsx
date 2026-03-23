"use client";

import { useEffect, useState, useCallback } from "react";
import { motion } from "framer-motion";
import { sectionIds, type SectionId } from "@/lib/content";

export default function NavDots() {
  const [activeIndex, setActiveIndex] = useState(0);

  // Poll for section changes from FullpageController
  useEffect(() => {
    const interval = setInterval(() => {
      const idx = (window as unknown as Record<string, unknown>).__fullpageCurrentIndex;
      if (typeof idx === "number" && idx !== activeIndex) {
        setActiveIndex(idx);
      }
    }, 100);
    return () => clearInterval(interval);
  }, [activeIndex]);

  const scrollTo = useCallback((index: number) => {
    const goTo = (window as unknown as Record<string, unknown>).__fullpageGoTo;
    if (typeof goTo === "function") {
      (goTo as (i: number) => void)(index);
    } else {
      // Mobile fallback
      const id = sectionIds[index];
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    }
  }, []);

  return (
    <nav
      className="fixed right-6 top-1/2 z-50 hidden -translate-y-1/2 flex-col gap-3 md:flex"
      aria-label="Section navigation"
    >
      {sectionIds.map((id, i) => (
        <button
          key={id}
          onClick={() => scrollTo(i)}
          className="group relative flex h-3 w-3 items-center justify-center"
          aria-label={`Navigate to ${id} section`}
          aria-current={activeIndex === i ? "true" : undefined}
        >
          <motion.div
            className="h-2 w-2 rounded-full bg-text-muted transition-colors group-hover:bg-primary"
            animate={{
              scale: activeIndex === i ? 1.5 : 1,
              backgroundColor: activeIndex === i ? "#6366f1" : "#64748b",
            }}
            transition={{ duration: 0.3 }}
          />
          <span className="absolute right-6 whitespace-nowrap rounded-md bg-surface px-2 py-1 text-xs text-text-secondary opacity-0 transition-opacity group-hover:opacity-100">
            {id.charAt(0).toUpperCase() + id.slice(1)}
          </span>
        </button>
      ))}
    </nav>
  );
}
