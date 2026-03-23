export const siteConfig = {
  name: "Dmytro Pechunka",
  title: "Dmytro Pechunka — Fullstack Developer & Strapi Expert",
  description:
    "Fullstack developer with 10+ years of experience building production systems. Specializing in Strapi, Next.js, React, and Node.js. Available for freelance work worldwide.",
  url: "https://pechunka.dev",
  email: "pechunka11@gmail.com",
  phone: "+420 774 048 983",
  location: "Czech Republic",
  socials: {
    github: "https://github.com/pechunka",
    linkedin: "https://linkedin.com/in/pechunka",
    twitter: "https://x.com/pechunka",
    telegram: "https://t.me/pechunka",
  },
};

export const heroContent = {
  headline: "Crafting Digital Experiences",
  subheadline: "Fullstack Developer · 10+ Years · Strapi Expert",
  badge: "Available for freelance",
  cta: {
    primary: "View My Work",
    secondary: "Get In Touch",
  },
  stats: [
    { value: 10, suffix: "+", label: "Years Experience" },
    { value: 40, suffix: "+", label: "Projects Delivered" },
    { value: 25, suffix: "+", label: "Happy Clients" },
  ],
};

export const aboutContent = {
  heading: "About Me",
  paragraphs: [
    "I'm a fullstack developer with over a decade of experience turning complex requirements into elegant, performant web applications. From startups racing to launch their MVP to enterprises modernizing legacy systems — I've been in the trenches.",
    "My core expertise lies in headless CMS architecture, particularly Strapi, paired with modern frontend frameworks like Next.js and React. I don't just write code — I architect solutions that scale.",
    "Based in the Czech Republic, working remotely with clients worldwide. I bring European precision with startup speed.",
  ],
  highlights: [
    { icon: "globe", title: "Remote Worldwide", description: "Working with clients across all time zones" },
    { icon: "clock", title: "Available Weekends", description: "Flexible schedule for urgent projects" },
    { icon: "zap", title: "Fast Turnaround", description: "From concept to production, rapidly" },
  ],
  philosophy: "I don't just write code — I architect solutions that scale.",
};

export const skillsContent = {
  heading: "What I Do",
  categories: [
    {
      title: "Strapi & CMS",
      description: "Building headless content architectures that empower teams",
      icon: "database",
      tags: ["Strapi 5", "Plugin Development", "REST API", "GraphQL", "Headless CMS", "Content Modeling"],
    },
    {
      title: "Frontend",
      description: "Pixel-perfect interfaces with modern frameworks",
      icon: "code",
      tags: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Vue.js", "Framer Motion"],
    },
    {
      title: "Backend & Infrastructure",
      description: "Robust server-side systems built for production",
      icon: "server",
      tags: ["Node.js", "PostgreSQL", "Docker", "Linux", "CI/CD", "Nginx", "PM2"],
    },
    {
      title: "Services",
      description: "End-to-end project delivery and consulting",
      icon: "tool",
      tags: ["CRM Systems", "Data Migrations", "Performance Optimization", "Git", "Agile", "Consulting"],
    },
  ],
};

export const projectsContent = {
  heading: "Selected Work",
  projects: [
    {
      title: "Burger Street Festival",
      url: "https://burgerstreetfestival.cz",
      tech: ["Strapi", "Next.js", "Node.js"],
      description: "Food festival platform with dynamic content management",
      color: "#f97316",
    },
    {
      title: "ShuffleKing",
      url: "https://shuffleking.com",
      tech: ["Strapi", "React", "PostgreSQL"],
      description: "Interactive card game platform with real-time features",
      color: "#6366f1",
    },
    {
      title: "Barbitch",
      url: "https://barbitch.cz",
      tech: ["Strapi", "Tailwind CSS", "Docker"],
      description: "Beauty salon brand with booking system integration",
      color: "#ec4899",
    },
    {
      title: "DD Sirup",
      url: "https://ddsirup.co",
      tech: ["Strapi", "Next.js", "SEO"],
      description: "E-commerce product showcase with SEO optimization",
      color: "#06b6d4",
    },
  ],
};

export const testimonialsContent = {
  heading: "What Clients Say",
  testimonials: [
    {
      quote:
        "Dmytro delivered our platform ahead of schedule with exceptional quality. His Strapi expertise saved us months of development time.",
      name: "Martin Novak",
      role: "CTO",
      company: "TechFlow Solutions",
      rating: 5,
    },
    {
      quote:
        "Working with Dmytro was a game-changer. He understood our vision immediately and translated it into a performant, beautiful application.",
      name: "Sarah Chen",
      role: "Product Manager",
      company: "Digital Ventures",
      rating: 5,
    },
    {
      quote:
        "Rare combination of deep technical skill and great communication. Dmytro made our complex migration feel effortless.",
      name: "Jakub Dvorak",
      role: "Founder",
      company: "StartupLab CZ",
      rating: 5,
    },
  ],
};

export const blogContent = {
  heading: "From the Blog",
  posts: [
    {
      title: "Building Production-Ready Strapi 5 Plugins",
      excerpt: "A deep dive into custom plugin architecture, lifecycle hooks, and deployment strategies for enterprise Strapi installations.",
      date: "2026-03-15",
      readTime: "8 min read",
      slug: "strapi-5-plugins",
    },
    {
      title: "Next.js 15 App Router: Lessons from Production",
      excerpt: "Real-world patterns and pitfalls from deploying Next.js 15 applications at scale with server components and streaming.",
      date: "2026-02-28",
      readTime: "6 min read",
      slug: "nextjs-15-production",
    },
    {
      title: "The Art of Headless CMS Architecture",
      excerpt: "How to design content models that scale, strategies for multi-channel delivery, and avoiding common headless CMS pitfalls.",
      date: "2026-02-10",
      readTime: "10 min read",
      slug: "headless-cms-architecture",
    },
  ],
};

export const ctaContent = {
  headline: "Let's Build Something Great Together",
  subtext: "Have a project in mind? I'm currently available for freelance work.",
  button: "Start a Conversation",
};

export const contactContent = {
  heading: "Get In Touch",
  subheading: "Ready to start your next project? Drop me a message.",
  form: {
    name: "Your Name",
    email: "Your Email",
    message: "Your Message",
    submit: "Send Message",
  },
  locationBadge: "Czech Republic · Remote Worldwide",
};

export const footerContent = {
  copyright: `© ${new Date().getFullYear()} Dmytro Pechunka. Built with Next.js`,
  backToTop: "Back to top",
};

export const navItems = [
  { label: "Home", href: "#hero" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Testimonials", href: "#testimonials" },
  { label: "Blog", href: "#blog" },
  { label: "Contact", href: "#contact" },
];

export const sectionIds = [
  "hero",
  "about",
  "skills",
  "projects",
  "testimonials",
  "blog",
  "cta",
  "contact",
] as const;

export type SectionId = (typeof sectionIds)[number];
