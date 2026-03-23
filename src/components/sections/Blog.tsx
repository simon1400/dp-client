"use client";

import { motion } from "framer-motion";
import { blogContent } from "@/lib/content";
import { sectionVariants, staggerContainer, staggerItem, drawLine } from "@/lib/animations";
import SectionHeading from "@/components/ui/SectionHeading";

export default function Blog() {
  return (
    <motion.section
      id="blog"
      className="fullpage-section relative flex min-h-screen items-center px-6 py-24"
      variants={sectionVariants}
      initial="hidden"
      animate="visible"
    >
      <div className="mx-auto w-full max-w-6xl">
        <SectionHeading title={blogContent.heading} />

        <motion.div className="grid gap-6 md:grid-cols-3" variants={staggerContainer}>
          {blogContent.posts.map((post) => (
            <motion.article
              key={post.slug}
              variants={staggerItem}
              className="group cursor-pointer rounded-xl border border-glass-border bg-glass p-6 backdrop-blur-sm transition-all duration-300 hover:border-primary/20 hover:bg-surface-hover"
            >
              <div className="mb-4 flex h-40 items-center justify-center overflow-hidden rounded-lg bg-linear-to-br from-primary/10 via-secondary/5 to-tertiary/10">
                <svg className="h-10 w-10 text-text-muted/30 transition-transform duration-300 group-hover:scale-110" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1} aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 7.5h1.5m-1.5 3h1.5m-7.5 3h7.5m-7.5 3h7.5m3-9h3.375c.621 0 1.125.504 1.125 1.125V18a2.25 2.25 0 01-2.25 2.25M16.5 7.5V18a2.25 2.25 0 002.25 2.25M16.5 7.5V4.875c0-.621-.504-1.125-1.125-1.125H4.125C3.504 3.75 3 4.254 3 4.875V18a2.25 2.25 0 002.25 2.25h13.5M6 7.5h3v3H6v-3z" />
                </svg>
              </div>

              <div className="flex items-center gap-3 text-xs text-text-muted">
                <time dateTime={post.date}>
                  {new Date(post.date).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}
                </time>
                <span>·</span>
                <span>{post.readTime}</span>
              </div>

              <h3 className="mt-3 font-display text-lg font-semibold text-text-primary transition-colors group-hover:text-primary">
                {post.title}
              </h3>

              <p className="mt-2 text-sm text-text-secondary leading-relaxed">
                {post.excerpt}
              </p>
            </motion.article>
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
