"use client";

import { motion } from "framer-motion";
import { heroContent } from "@/lib/content";
import { sectionVariants, fadeInUp } from "@/lib/animations";
import GlitchText from "@/components/effects/GlitchText";
import CountUp from "@/components/effects/CountUp";
import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";
import MagneticButton from "@/components/effects/MagneticButton";

export default function Hero() {
  return (
    <motion.section
      id="hero"
      className="fullpage-section relative flex min-h-screen items-center justify-center overflow-hidden px-6"
      variants={sectionVariants}
      initial="hidden"
      animate="visible"
    >
      <div className="relative z-20 mx-auto max-w-4xl text-center">
        <motion.div variants={fadeInUp}>
          <Badge variant="pulse" className="mb-8">
            {heroContent.badge}
          </Badge>
        </motion.div>

        <motion.h1
          variants={fadeInUp}
          className="font-display text-[clamp(2.5rem,8vw,6rem)] font-bold leading-[0.95] tracking-[-0.04em]"
        >
          <GlitchText className="bg-linear-to-r from-primary via-secondary to-tertiary bg-clip-text text-transparent animate-gradient">
            {heroContent.headline}
          </GlitchText>
        </motion.h1>

        <motion.p
          variants={fadeInUp}
          className="mt-6 font-mono text-base text-text-secondary sm:text-lg"
        >
          {heroContent.subheadline}
        </motion.p>

        <motion.div
          variants={fadeInUp}
          className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center"
        >
          <MagneticButton>
            <Button
              variant="primary"
              size="lg"
              onClick={() => {
                const goTo = (window as unknown as Record<string, unknown>).__fullpageGoTo;
                if (typeof goTo === "function") (goTo as (i: number) => void)(3);
                else document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" });
              }}
            >
              {heroContent.cta.primary}
            </Button>
          </MagneticButton>
          <div className="md:hidden">
            <Button
              variant="primary"
              size="lg"
              onClick={() => document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" })}
            >
              {heroContent.cta.primary}
            </Button>
          </div>
          <MagneticButton>
            <Button
              variant="secondary"
              size="lg"
              onClick={() => {
                const goTo = (window as unknown as Record<string, unknown>).__fullpageGoTo;
                if (typeof goTo === "function") (goTo as (i: number) => void)(7);
                else document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
              }}
            >
              {heroContent.cta.secondary}
            </Button>
          </MagneticButton>
          <div className="md:hidden">
            <Button
              variant="secondary"
              size="lg"
              onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
            >
              {heroContent.cta.secondary}
            </Button>
          </div>
        </motion.div>

        <motion.div
          variants={fadeInUp}
          className="mt-16 flex flex-wrap items-center justify-center gap-8 sm:gap-12"
        >
          {heroContent.stats.map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="font-display text-3xl font-bold text-text-primary sm:text-4xl">
                <CountUp end={stat.value} suffix={stat.suffix} />
              </div>
              <div className="mt-1 text-sm text-text-muted">{stat.label}</div>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Decorative gradient orbs */}
      <div className="pointer-events-none absolute top-1/4 -left-32 h-96 w-96 rounded-full bg-primary/10 blur-[128px]" aria-hidden="true" />
      <div className="pointer-events-none absolute bottom-1/4 -right-32 h-96 w-96 rounded-full bg-secondary/10 blur-[128px]" aria-hidden="true" />
    </motion.section>
  );
}
