"use client";

import { motion } from "framer-motion";
import { testimonialsContent } from "@/lib/content";
import { sectionVariants, staggerContainer, staggerItem, drawLine } from "@/lib/animations";
import SectionHeading from "@/components/ui/SectionHeading";
import Card from "@/components/ui/Card";

export default function Testimonials() {
  return (
    <motion.section
      id="testimonials"
      className="fullpage-section relative flex min-h-screen items-center px-6 py-24"
      variants={sectionVariants}
      initial="hidden"
      animate="visible"
    >
      <div className="mx-auto w-full max-w-6xl">
        <SectionHeading title={testimonialsContent.heading} />

        <motion.div className="grid gap-6 md:grid-cols-3" variants={staggerContainer}>
          {testimonialsContent.testimonials.map((testimonial, i) => (
            <motion.div key={i} variants={staggerItem}>
              <Card className="flex h-full flex-col">
                <div className="mb-4 flex gap-1" aria-label={`${testimonial.rating} out of 5 stars`}>
                  {Array.from({ length: testimonial.rating }).map((_, j) => (
                    <svg key={j} className="h-4 w-4 text-yellow-500" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>

                <blockquote className="flex-1 text-text-secondary leading-relaxed">
                  &ldquo;{testimonial.quote}&rdquo;
                </blockquote>

                <div className="mt-6 border-t border-glass-border pt-4">
                  <p className="font-display font-semibold text-text-primary">{testimonial.name}</p>
                  <p className="text-sm text-text-muted">{testimonial.role}, {testimonial.company}</p>
                </div>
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
