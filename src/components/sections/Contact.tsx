"use client";

import { useState, type FormEvent } from "react";
import { motion } from "framer-motion";
import { contactContent, siteConfig } from "@/lib/content";
import { sectionVariants, fadeInUp, staggerContainer, staggerItem } from "@/lib/animations";
import SectionHeading from "@/components/ui/SectionHeading";
import Button from "@/components/ui/Button";
import Badge from "@/components/ui/Badge";

export default function Contact() {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    console.log("Form submitted:", formData);
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
    setFormData({ name: "", email: "", message: "" });
  };

  return (
    <motion.section
      id="contact"
      className="fullpage-section relative flex min-h-screen items-center px-6 py-24"
      variants={sectionVariants}
      initial="hidden"
      animate="visible"
    >
      <div className="mx-auto w-full max-w-6xl">
        <SectionHeading title={contactContent.heading} subtitle={contactContent.subheading} />

        <motion.div className="grid gap-12 md:grid-cols-2" variants={staggerContainer}>
          <motion.div variants={staggerItem} className="space-y-6">
            <div>
              <Badge className="mb-6">{contactContent.locationBadge}</Badge>
            </div>

            <div className="space-y-4">
              <a href={`mailto:${siteConfig.email}`} className="flex items-center gap-3 text-text-secondary transition-colors hover:text-primary">
                <svg className="h-5 w-5 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
                </svg>
                {siteConfig.email}
              </a>
              <a href={`tel:${siteConfig.phone.replace(/\s/g, "")}`} className="flex items-center gap-3 text-text-secondary transition-colors hover:text-primary">
                <svg className="h-5 w-5 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
                </svg>
                {siteConfig.phone}
              </a>
            </div>

            <div className="flex gap-4 pt-4">
              {Object.entries(siteConfig.socials).map(([name, url]) => (
                <a key={name} href={url} target="_blank" rel="noopener noreferrer" className="flex h-10 w-10 items-center justify-center rounded-lg border border-glass-border bg-glass text-text-muted transition-all hover:border-primary/30 hover:text-primary" aria-label={name}>
                  <span className="font-mono text-xs uppercase">{name.slice(0, 2)}</span>
                </a>
              ))}
            </div>
          </motion.div>

          <motion.form variants={staggerItem} onSubmit={handleSubmit} className="space-y-4" noValidate>
            <div>
              <label htmlFor="name" className="mb-2 block text-sm text-text-secondary">{contactContent.form.name}</label>
              <input id="name" type="text" required minLength={2} value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} className="w-full rounded-lg border border-glass-border bg-glass px-4 py-3 text-text-primary placeholder-text-muted transition-colors focus:border-primary/50 focus:outline-none focus:ring-1 focus:ring-primary/50" placeholder="John Doe" />
            </div>
            <div>
              <label htmlFor="email" className="mb-2 block text-sm text-text-secondary">{contactContent.form.email}</label>
              <input id="email" type="email" required value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} className="w-full rounded-lg border border-glass-border bg-glass px-4 py-3 text-text-primary placeholder-text-muted transition-colors focus:border-primary/50 focus:outline-none focus:ring-1 focus:ring-primary/50" placeholder="john@example.com" />
            </div>
            <div>
              <label htmlFor="message" className="mb-2 block text-sm text-text-secondary">{contactContent.form.message}</label>
              <textarea id="message" required minLength={10} rows={5} value={formData.message} onChange={(e) => setFormData({ ...formData, message: e.target.value })} className="w-full resize-none rounded-lg border border-glass-border bg-glass px-4 py-3 text-text-primary placeholder-text-muted transition-colors focus:border-primary/50 focus:outline-none focus:ring-1 focus:ring-primary/50" placeholder="Tell me about your project..." />
            </div>
            <Button type="submit" variant="primary" size="lg" className="w-full">
              {submitted ? "Message Sent!" : contactContent.form.submit}
            </Button>
          </motion.form>
        </motion.div>
      </div>
    </motion.section>
  );
}
