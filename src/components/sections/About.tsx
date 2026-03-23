"use client";

import { motion } from "framer-motion";
import { aboutContent } from "@/lib/content";
import { sectionVariants, fadeInUp, staggerContainer, staggerItem, drawLine } from "@/lib/animations";
import SectionHeading from "@/components/ui/SectionHeading";
import Card from "@/components/ui/Card";

const icons: Record<string, React.ReactNode> = {
  globe: (
    <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 21a9.004 9.004 0 008.716-6.747M12 21a9.004 9.004 0 01-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m0 0a8.997 8.997 0 017.843 4.582M12 3a8.997 8.997 0 00-7.843 4.582m15.686 0A11.953 11.953 0 0112 10.5c-2.998 0-5.74-1.1-7.843-2.918m15.686 0A8.959 8.959 0 0121 12c0 .778-.099 1.533-.284 2.253m0 0A17.919 17.919 0 0112 16.5c-3.162 0-6.133-.815-8.716-2.247m0 0A9.015 9.015 0 013 12c0-1.605.42-3.113 1.157-4.418" />
    </svg>
  ),
  clock: (
    <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
  ),
  zap: (
    <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z" />
    </svg>
  ),
};

export default function About() {
  return (
    <motion.section
      id="about"
      className="fullpage-section relative flex min-h-screen items-center px-6 py-24"
      variants={sectionVariants}
      initial="hidden"
      animate="visible"
    >
      <div className="mx-auto w-full max-w-6xl">
        <SectionHeading title={aboutContent.heading} />

        <motion.div className="grid gap-12 md:grid-cols-[1fr_1.2fr]" variants={fadeInUp}>
          <div className="flex flex-col items-center gap-6 md:items-start">
            <div className="flex h-32 w-32 items-center justify-center rounded-2xl bg-linear-to-br from-primary via-secondary to-tertiary">
              <span className="font-display text-4xl font-bold text-white">DP</span>
            </div>
            <blockquote className="border-l-2 border-primary pl-4 text-lg italic text-text-secondary">
              {aboutContent.philosophy}
            </blockquote>
          </div>

          <div className="space-y-4">
            {aboutContent.paragraphs.map((p, i) => (
              <p key={i} className="text-text-secondary leading-relaxed">
                {p}
              </p>
            ))}
          </div>
        </motion.div>

        <motion.div className="mt-16 grid gap-4 sm:grid-cols-3" variants={staggerContainer}>
          {aboutContent.highlights.map((item) => (
            <motion.div key={item.title} variants={staggerItem}>
              <Card className="text-center">
                <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  {icons[item.icon]}
                </div>
                <h3 className="font-display text-lg font-semibold text-text-primary">
                  {item.title}
                </h3>
                <p className="mt-1 text-sm text-text-muted">{item.description}</p>
              </Card>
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
