# Project: Dmytro Pechunka — Developer Portfolio

## Overview
Production-ready developer portfolio / freelancer landing page. NOT a demo, NOT a template — a real site for client acquisition, deployed on Ubuntu server with pm2 + nginx.

## Stack
- **Framework:** Next.js 15 (App Router, TypeScript strict mode)
- **Styling:** Tailwind CSS 4
- **Animations:** Framer Motion 12+
- **Architecture:** Single-page with section-based navigation (fullpage scroll)
- **Deployment:** Self-hosted Ubuntu, pm2, nginx reverse proxy
- **No CMS** — all content hardcoded (static site, maximum performance)

## Available Tools & Skills — How to Use Them

### MCP Servers

**Magic MCP (@21st-dev/magic)**
- USE for: ALL UI components and effects — hero sections, cards, buttons, testimonial blocks, navigation bars, modals, pricing tables, AND animated backgrounds, particles, marquee, blur fade, shimmer effects, text animations, scroll-triggered reveals, gradient meshes, spotlight effects, animated borders, glow effects
- HOW: before building ANY component or effect, ALWAYS check Magic first. Magic components are crafted by top design engineers and are production-tested. If Magic has it — use it, then customize to match our aesthetic. Only build from scratch if Magic genuinely doesn't have an equivalent
- STRATEGY: search Magic for each component/effect in this order:
  1. Search for the exact component ("hero section", "testimonial card", "particle background")
  2. If found → pull it, then adapt colors/fonts/spacing to match our Cyberpunk Editorial theme
  3. If not found → build manually, using frontend-design skill for guidance
- Priority components: Navbar, Hero layout, Button variants, Card components with hover effects, Badge, Footer, Contact form, Testimonial cards, Animated text, Background effects, Particle systems, Scroll animations, Spotlight/glow effects, Marquee, Shimmer, Blur transitions

**Context7**
- USE for: looking up current API docs when writing code for Next.js 15, Framer Motion 12, Tailwind CSS 4
- HOW: before writing any code that uses a library API, verify the syntax is current via Context7. Do NOT rely on training data for API calls
- CRITICAL for: Next.js App Router APIs (they change between versions), Tailwind CSS 4 syntax (new @theme directive), Framer Motion 12 API

### Skills

**frontend-design**
- ACTIVATE at the start of the project before writing any component code
- USE for: choosing typography, color application, animation philosophy, layout decisions
- This skill should guide ALL visual decisions — commit to the "Cyberpunk Editorial" aesthetic defined below and execute with precision
- AVOID: generic AI aesthetics, safe color choices, predictable layouts

**nextjs-skills**
- USE for: App Router architecture, Server Components vs Client Components decisions, data fetching patterns, SEO optimization, Core Web Vitals
- CRITICAL: every page/layout component must be Server Component by default. Only add 'use client' when needed (interactivity, hooks, browser APIs)
- Verify: proper use of next/image, next/font, metadata API, generateStaticParams

**strapi-plugin-dev**
- NOT USED in this project (no CMS). Skip.

**designer-skills (Owl-Listener)**
- USE for: color palette validation, accessibility checks, design system consistency
- Helpful for: verifying contrast ratios, ensuring cohesive spacing system, checking responsive breakpoints

**marketing-skills / seo-audit**
- USE in final phase: run SEO audit on completed site
- Check: meta tags completeness, heading hierarchy, structured data validity, sitemap, robots.txt, OG tags
- Verify: page load performance, Core Web Vitals targets

### Workflow Order

1. **Init** → frontend-design skill activates → commit to aesthetic direction
2. **Scaffold** → nextjs-skills guides App Router structure, TypeScript config
3. **Components** → Magic MCP pulls UI components (Navbar, Button, Card, Badge, Footer)
4. **Effects** → Magic MCP first for animated backgrounds, particles, glow, shimmer, blur, marquee, text animations → only build from scratch what Magic doesn't cover
5. **Sections** → assemble sections using Magic components + effects + content from `/lib/content.ts`
6. **Context7** → verify all library API calls are current (Next.js 15, Framer Motion 12, Tailwind 4)
7. **SEO** → marketing-skills / seo-audit validates meta, schema, sitemap
8. **Accessibility** → designer-skills checks contrast, keyboard nav, ARIA
9. **Build & fix** → `npm run build`, fix all TypeScript errors, zero warnings

## Design Direction

### Aesthetic: "Cyberpunk Editorial" — dark, premium, immersive
This is NOT generic dark theme. Think: awwwards.com winners, linear.app level polish, stripe.com level attention to detail.

- **Background:** #0a0a0f (near-black with subtle blue undertone)
- **Primary accent:** #6366f1 (indigo)
- **Secondary accent:** #a855f7 (purple)
- **Tertiary accent:** #06b6d4 (cyan — for highlights and code snippets)
- **Gradients:** indigo → purple → cyan (mesh gradients, not linear)
- **Text:** #f8fafc (primary), #94a3b8 (secondary), #64748b (muted)
- **Glass:** rgba(255,255,255,0.03) backgrounds with backdrop-blur

### Typography — AVOID Inter, Roboto, Arial, Space Grotesk
- **Display/Headings:** "Cabinet Grotesk" or "Satoshi" or "Clash Display" (from fontsource or CDN)
- **Body:** "General Sans" or "Switzer"
- **Code/Monospace:** "JetBrains Mono" or "Berkeley Mono"
- Headings: bold, large (clamp-based fluid sizing), tight letter-spacing (-0.02em to -0.04em)
- Body: 16-18px, relaxed line-height (1.6-1.7)

### Signature Effects (what makes it UNFORGETTABLE)
**NOTE: For EVERY effect below, check Magic MCP first. If Magic has an equivalent (particles, spotlight, glow, animated text, blur, shimmer) — use the Magic version and customize it. Only build from scratch if Magic doesn't cover it.**

1. **Fullpage scroll** — each section = full viewport, smooth snap scrolling with CSS `scroll-snap-type: y mandatory` + Framer Motion page transitions
2. **Custom cursor** — small dot (#6366f1) + larger glow ring, expands on interactive elements, hidden on mobile/touch
3. **Mouse spotlight** — large radial gradient (rgba of accent color, ~600px radius) follows cursor on dark background, creates depth
4. **3D tilt** on project cards — perspective transform on mousemove, subtle but noticeable (max 5-8deg)
5. **Magnetic buttons** — CTA buttons slightly pull toward cursor within proximity zone (~100px)
6. **Floating particles** — subtle, sparse (20-30 particles), slow movement, low opacity, indigo/purple/cyan mix
7. **Gradient text shift** — hero headline with animated gradient (indigo → purple → cyan, slow shift via CSS animation or Framer Motion)
8. **Staggered reveals** — sections animate in with slide-up + fade, children stagger with 50-80ms delays
9. **Count-up** — statistics animate from 0 to final value on viewport enter
10. **Nav dots** — right side, vertical, show active section, click to navigate
11. **Noise texture overlay** — subtle grain on background (CSS SVG filter or tiny PNG), adds analog feel
12. **Glitch effect** — subtle text glitch on hero name on hover (CSS clip-path animation)
13. **Scroll progress indicator** — thin accent-colored bar at top of viewport
14. **Section transition lines** — animated horizontal line separators between sections that draw in on scroll
15. **Easter egg** — Konami code or click sequence triggers brief matrix rain / terminal animation

## Content (English only)

### Section 1: Hero
- Headline: animated gradient text, something like "I build things for the web" or "Crafting Digital Experiences"
- Subheadline: "Fullstack Developer · 10+ Years · Strapi Expert"
- Badge: pulsing "Available for freelance" with green dot
- CTA buttons: "View My Work" (scroll to projects) + "Get In Touch" (scroll to contact)
- Stats row: "10+ Years Experience" · "40+ Projects Delivered" · "25+ Happy Clients" (count-up animation)
- Background: particle field + mouse spotlight

### Section 2: About
- Short, punchy paragraphs (3-4 sentences max)
- Key message: 10+ years building production systems, from startups to enterprise
- Photo placeholder: gradient avatar with initials "DP" (stylized, not boring circle)
- Highlight cards (3): "Remote Worldwide" · "Available Weekends" · "Fast Turnaround"
- Tech philosophy: "I don't just write code — I architect solutions that scale"

### Section 3: Skills
4 cards with 3D tilt effect:

**Strapi & CMS**
Tags: Strapi 5, Plugin Development, REST API, GraphQL, Headless CMS, Content Modeling
Icon: database/cms themed

**Frontend**
Tags: React, Next.js, TypeScript, Tailwind CSS, Vue.js, Framer Motion
Icon: code/browser themed

**Backend & Infrastructure**
Tags: Node.js, PostgreSQL, Docker, Linux, CI/CD, Nginx, PM2
Icon: server/terminal themed

**Services**
Tags: CRM Systems, Data Migrations, Performance Optimization, Git, Agile, Consulting
Icon: tools/gear themed

### Section 4: Projects
4 real projects, each card with:
- Screenshot placeholder (gradient + project name)
- Tech tags
- External link button
- Hover: card lifts, glow border appears

1. **Burger Street Festival** — burgerstreetfestival.cz
   Tech: Strapi, Next.js, Node.js
   Description: "Food festival platform with dynamic content management"

2. **ShuffleKing** — shuffleking.com
   Tech: Strapi, React, PostgreSQL
   Description: "Interactive card game platform with real-time features"

3. **Barbitch** — barbitch.cz
   Tech: Strapi, Tailwind CSS, Docker
   Description: "Beauty salon brand with booking system integration"

4. **DD Sirup** — ddsirup.co
   Tech: Strapi, Next.js, SEO
   Description: "E-commerce product showcase with SEO optimization"

### Section 5: Testimonials
3 placeholder testimonials with:
- Quote text
- Client name, role, company (placeholder)
- Star rating (5/5)
- Carousel or staggered cards layout

### Section 6: Blog
3 placeholder article cards:
- Title, excerpt, date, read time
- "Coming soon" or placeholder content
- Hover: image zoom, title color shift

### Section 7: CTA
- Big headline: "Let's Build Something Great Together"
- Subtext: "Have a project in mind? I'm currently available for freelance work."
- Single button: "Start a Conversation" → scrolls to contact

### Section 8: Contact
- Contact info: pechunka11@gmail.com, +420 774 048 983
- Social links: GitHub, LinkedIn, X (Twitter), Telegram — placeholder URLs for now
- Contact form: Name, Email, Message, Submit button
- Form: client-side validation, submit handler (console.log for now, ready for API route)
- Location badge: "Czech Republic 🇨🇿 · Remote Worldwide 🌍"

### Footer
- Minimal: "© 2026 Dmytro Pechunka. Built with Next.js" + social icons
- "Back to top" button

## Technical Requirements

### Performance
- Lighthouse score target: 95+ across all metrics
- Core Web Vitals: LCP < 2.5s, FID < 100ms, CLS < 0.1
- Images: next/image with priority on hero, lazy load rest
- Fonts: `next/font` with display: swap, preload critical fonts
- Bundle: dynamic imports for heavy sections (particles, 3D effects)
- No layout shift from animations

### SEO
- Full meta tags: title, description, keywords, author
- Open Graph tags (og:title, og:description, og:image, og:url)
- Twitter Card tags
- Structured data: Person schema (JSON-LD)
- Canonical URL
- Robots meta
- Sitemap.xml (static)
- Proper heading hierarchy (single h1, logical h2-h6)
- Semantic HTML throughout

### Accessibility
- WCAG 2.1 AA compliance
- Keyboard navigation for all interactive elements
- Skip to content link
- ARIA labels on icons and interactive elements
- Reduced motion media query — disable particles, tilt, magnetic effects
- Focus visible styles (accent color ring)
- Alt text on all images
- Color contrast ratios: minimum 4.5:1

### Responsive
- Breakpoints: mobile (< 768px), tablet (768-1024px), desktop (> 1024px)
- Mobile: hide custom cursor, hamburger menu, stack cards vertically, disable 3D tilt, disable magnetic buttons
- Fullpage scroll: disable on mobile (use normal scroll), enable on desktop only
- Touch-friendly: minimum 44px tap targets

### Code Quality
- TypeScript strict mode, no `any`
- ESLint + Prettier configured
- Component structure: `/components/sections/`, `/components/ui/`, `/components/effects/`
- CSS: Tailwind utility-first, custom CSS only for complex animations
- Framer Motion: separate animation variants in constants file
- All text content in a single `/lib/content.ts` file (easy to update later)
- Environment-ready: `.env.example` with any needed vars
- **API verification:** before using ANY library API (Next.js, Framer Motion, Tailwind), verify via Context7 that the syntax matches the installed version. Do NOT guess or use outdated patterns from training data

### Deployment Prep
- `next.config.ts`: output: 'standalone' (for pm2)
- Include `ecosystem.config.js` for pm2
- Include nginx config snippet as `nginx.conf.example`
- Build command: `npm run build`
- Start command: `pm2 start ecosystem.config.js`

## File Structure
```
/
├── CLAUDE.md
├── package.json
├── next.config.ts
├── tailwind.config.ts
├── tsconfig.json
├── ecosystem.config.js          # pm2 config
├── nginx.conf.example            # nginx reverse proxy config
├── public/
│   ├── favicon.ico
│   ├── og-image.png              # placeholder
│   └── robots.txt
├── src/
│   ├── app/
│   │   ├── layout.tsx            # root layout, fonts, metadata
│   │   ├── page.tsx              # main page, assembles sections
│   │   └── sitemap.ts            # dynamic sitemap generation
│   ├── components/
│   │   ├── sections/
│   │   │   ├── Hero.tsx
│   │   │   ├── About.tsx
│   │   │   ├── Skills.tsx
│   │   │   ├── Projects.tsx
│   │   │   ├── Testimonials.tsx
│   │   │   ├── Blog.tsx
│   │   │   ├── CTA.tsx
│   │   │   └── Contact.tsx
│   │   ├── ui/
│   │   │   ├── Button.tsx
│   │   │   ├── Card.tsx
│   │   │   ├── Badge.tsx
│   │   │   ├── SectionHeading.tsx
│   │   │   ├── NavDots.tsx
│   │   │   ├── Navbar.tsx
│   │   │   ├── Footer.tsx
│   │   │   └── ScrollProgress.tsx
│   │   └── effects/
│   │       ├── CustomCursor.tsx
│   │       ├── MouseSpotlight.tsx
│   │       ├── FloatingParticles.tsx
│   │       ├── TiltCard.tsx
│   │       ├── MagneticButton.tsx
│   │       ├── CountUp.tsx
│   │       ├── GradientText.tsx
│   │       └── GlitchText.tsx
│   ├── lib/
│   │   ├── content.ts            # all site content in one place
│   │   ├── animations.ts         # framer motion variants
│   │   └── utils.ts              # helpers (cn, debounce, etc.)
│   └── styles/
│       └── globals.css           # tailwind imports + custom CSS
└── .env.example
```

## What NOT to do
- No placeholder "Lorem ipsum" — write real, concise copy
- No stock photos — use gradients, icons, patterns instead
- No generic Inter/Roboto/Arial fonts
- No purple-on-white "AI slop" aesthetic
- No unnecessary dependencies — keep bundle lean
- No client-side data fetching — everything is static
- No .env secrets needed for build
- No half-working animations — every effect must be polished or removed
- **No guessing library APIs** — always verify via Context7 for Next.js 15, Tailwind 4, Framer Motion 12
- **No building anything from scratch** without first checking Magic MCP — this includes effects, animations, particles, glows, not just basic UI components
- **No ignoring the frontend-design skill** — every visual decision must go through it, no defaulting to safe/generic choices
- **No skipping SEO audit** — run marketing-skills seo-audit before considering the project done