"use client";

import { motion } from "framer-motion";
import { skillsContent } from "@/lib/content";
import { sectionVariants, staggerContainer, staggerItem, drawLine } from "@/lib/animations";
import SectionHeading from "@/components/ui/SectionHeading";
import Badge from "@/components/ui/Badge";
import TiltCard from "@/components/effects/TiltCard";

const icons: Record<string, React.ReactNode> = {
  database: (
    <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" d="M20.25 6.375c0 2.278-3.694 4.125-8.25 4.125S3.75 8.653 3.75 6.375m16.5 0c0-2.278-3.694-4.125-8.25-4.125S3.75 4.097 3.75 6.375m16.5 0v11.25c0 2.278-3.694 4.125-8.25 4.125s-8.25-1.847-8.25-4.125V6.375m16.5 0v3.75m-16.5-3.75v3.75m16.5 0v3.75C20.25 16.153 16.556 18 12 18s-8.25-1.847-8.25-4.125v-3.75m16.5 0c0 2.278-3.694 4.125-8.25 4.125s-8.25-1.847-8.25-4.125" />
    </svg>
  ),
  code: (
    <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" d="M17.25 6.75L22.5 12l-5.25 5.25m-10.5 0L1.5 12l5.25-5.25m7.5-3l-4.5 16.5" />
    </svg>
  ),
  server: (
    <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" d="M5.25 14.25h13.5m-13.5 0a3 3 0 01-3-3m3 3a3 3 0 100 6h13.5a3 3 0 100-6m-16.5-3a3 3 0 013-3h13.5a3 3 0 013 3m-19.5 0a4.5 4.5 0 01.9-2.7L5.737 5.1a3.375 3.375 0 012.7-1.35h7.126c1.062 0 2.062.5 2.7 1.35l2.587 3.45a4.5 4.5 0 01.9 2.7m0 0a3 3 0 01-3 3m0 3h.008v.008h-.008v-.008zm0-6h.008v.008h-.008v-.008zm-3 6h.008v.008h-.008v-.008zm0-6h.008v.008h-.008v-.008z" />
    </svg>
  ),
  tool: (
    <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" d="M11.42 15.17l-5.3 5.3a2.121 2.121 0 01-3-3l5.3-5.3m3-3l5.3-5.3a2.121 2.121 0 013 3l-5.3 5.3m-3 3l3-3m-3 3l-3 3m3-3l3-3" />
    </svg>
  ),
};

const glowColors: Record<string, string> = {
  database: "rgba(99, 102, 241, 0.15)",
  code: "rgba(6, 182, 212, 0.15)",
  server: "rgba(168, 85, 247, 0.15)",
  tool: "rgba(99, 102, 241, 0.15)",
};

export default function Skills() {
  return (
    <motion.section
      id="skills"
      className="fullpage-section relative flex min-h-screen items-center px-6 py-24"
      variants={sectionVariants}
      initial="hidden"
      animate="visible"
    >
      <div className="mx-auto w-full max-w-6xl">
        <SectionHeading title={skillsContent.heading} />

        <motion.div className="grid gap-6 sm:grid-cols-2" variants={staggerContainer}>
          {skillsContent.categories.map((category) => (
            <motion.div key={category.title} variants={staggerItem}>
              <TiltCard
                className="h-full rounded-xl border border-glass-border bg-glass p-6 backdrop-blur-sm"
                glowColor={glowColors[category.icon]}
              >
                <div className="mb-4 flex items-center gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-primary">
                    {icons[category.icon]}
                  </div>
                  <div>
                    <h3 className="font-display text-xl font-semibold text-text-primary">
                      {category.title}
                    </h3>
                    <p className="text-sm text-text-muted">{category.description}</p>
                  </div>
                </div>
                <div className="flex flex-wrap gap-2">
                  {category.tags.map((tag) => (
                    <Badge key={tag} variant="outline">
                      {tag}
                    </Badge>
                  ))}
                </div>
              </TiltCard>
            </motion.div>
          ))}
        </motion.div>
      </div>

      <motion.div
        className="absolute bottom-0 left-1/2 h-px w-1/2 -translate-x-1/2 origin-center bg-linear-to-r from-transparent via-glass-border to-transparent"
        variants={drawLine}
      />
    </motion.section>
  );
}
