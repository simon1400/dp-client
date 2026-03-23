"use client";

import { motion } from "framer-motion";
import { projectsContent } from "@/lib/content";
import { sectionVariants, staggerContainer, staggerItem, drawLine } from "@/lib/animations";
import SectionHeading from "@/components/ui/SectionHeading";
import Badge from "@/components/ui/Badge";
import TiltCard from "@/components/effects/TiltCard";

export default function Projects() {
  return (
    <motion.section
      id="projects"
      className="fullpage-section relative flex min-h-screen items-center px-6 py-24"
      variants={sectionVariants}
      initial="hidden"
      animate="visible"
    >
      <div className="mx-auto w-full max-w-6xl">
        <SectionHeading title={projectsContent.heading} />

        <motion.div className="grid gap-6 sm:grid-cols-2" variants={staggerContainer}>
          {projectsContent.projects.map((project) => (
            <motion.div key={project.title} variants={staggerItem}>
              <TiltCard
                className="group h-full rounded-xl border border-glass-border bg-glass backdrop-blur-sm transition-all duration-300 hover:border-primary/30"
                glowColor={`${project.color}30`}
              >
                <div
                  className="relative flex h-48 items-center justify-center overflow-hidden rounded-t-xl"
                  style={{
                    background: `linear-gradient(135deg, ${project.color}20, ${project.color}05)`,
                  }}
                >
                  <span
                    className="font-display text-2xl font-bold opacity-30"
                    style={{ color: project.color }}
                  >
                    {project.title}
                  </span>
                  <div
                    className="absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                    style={{
                      background: `radial-gradient(circle at center, ${project.color}15, transparent 70%)`,
                    }}
                  />
                </div>

                <div className="p-6">
                  <h3 className="font-display text-xl font-semibold text-text-primary">
                    {project.title}
                  </h3>
                  <p className="mt-2 text-sm text-text-secondary">
                    {project.description}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-2">
                    {project.tech.map((tech) => (
                      <Badge key={tech} variant="outline">
                        {tech}
                      </Badge>
                    ))}
                  </div>

                  <a
                    href={project.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-flex items-center gap-1 text-sm text-primary transition-colors hover:text-primary/80"
                  >
                    Visit site
                    <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 19.5l15-15m0 0H8.25m11.25 0v11.25" />
                    </svg>
                  </a>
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
