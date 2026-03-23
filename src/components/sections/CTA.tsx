"use client";

import { motion } from "framer-motion";
import { ctaContent } from "@/lib/content";
import { sectionVariants, fadeInUp } from "@/lib/animations";
import Button from "@/components/ui/Button";
import GradientText from "@/components/effects/GradientText";
import MagneticButton from "@/components/effects/MagneticButton";

export default function CTA() {
  return (
    <motion.section
      id="cta"
      className="fullpage-section relative flex min-h-screen items-center justify-center px-6 py-24"
      variants={sectionVariants}
      initial="hidden"
      animate="visible"
    >
      <div className="pointer-events-none absolute inset-0 bg-linear-to-b from-transparent via-primary/2 to-transparent" aria-hidden="true" />

      <div className="relative z-10 mx-auto max-w-3xl text-center">
        <motion.h2
          variants={fadeInUp}
          className="font-display text-[clamp(2rem,5vw,4rem)] font-bold leading-tight tracking-[-0.03em]"
        >
          <GradientText>{ctaContent.headline}</GradientText>
        </motion.h2>

        <motion.p variants={fadeInUp} className="mt-6 text-lg text-text-secondary">
          {ctaContent.subtext}
        </motion.p>

        <motion.div variants={fadeInUp} className="mt-10">
          <MagneticButton>
            <Button
              variant="primary"
              size="lg"
              onClick={() => {
                const goTo = (window as unknown as Record<string, unknown>).__fullpageGoTo;
                if (typeof goTo === "function") (goTo as (i: number) => void)(7);
              }}
            >
              {ctaContent.button}
            </Button>
          </MagneticButton>
          <div className="md:hidden">
            <Button
              variant="primary"
              size="lg"
              onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
            >
              {ctaContent.button}
            </Button>
          </div>
        </motion.div>
      </div>

      <div className="pointer-events-none absolute top-1/3 left-1/4 h-64 w-64 rounded-full bg-primary/5 blur-[100px]" aria-hidden="true" />
      <div className="pointer-events-none absolute bottom-1/3 right-1/4 h-64 w-64 rounded-full bg-secondary/5 blur-[100px]" aria-hidden="true" />
    </motion.section>
  );
}
