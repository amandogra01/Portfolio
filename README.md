# Aman Dogra — Personal Portfolio

A premium, production-ready portfolio website built with Next.js 15, TypeScript, Tailwind CSS, Framer Motion, GSAP, and Lenis smooth scrolling.

## Tech Stack

- **Next.js 15** (App Router)
- **TypeScript**
- **Tailwind CSS v4**
- **Framer Motion** — UI animations & micro-interactions
- **GSAP + ScrollTrigger** — scroll-triggered animations & parallax
- **Lenis** — buttery smooth scrolling

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Project Structure

```
src/
├── app/                  # Next.js App Router (layout, page, SEO)
├── components/
│   ├── layout/           # Navbar, Footer, SmoothScroll, CustomCursor
│   ├── sections/         # Hero, About, Skills, Projects, etc.
│   └── ui/               # Reusable UI primitives
├── data/                 # Content data (projects, skills, experience)
├── lib/                  # Utilities
└── types/                # TypeScript interfaces
```

## Customization

### Adding Projects

Edit `src/data/projects.ts` — set `featured: true` to show in the main grid.

### Updating Personal Info

Edit `src/data/site.ts` for name, roles, headline, social links, and email.

### Skills

Edit `src/data/skills.ts` to update categories and proficiency levels.

### Resume

Replace `public/resume.pdf` with your actual resume file.

### OG Image

Replace `public/og-image.svg` with a 1200×630 PNG at `public/og-image.png` and update `siteConfig.ogImage`.

## Features

- Dark mode by default with premium color palette
- Custom magnetic cursor (desktop only)
- Lenis smooth scrolling synced with GSAP ScrollTrigger
- Scroll-triggered text reveals and fade-in animations
- Glassmorphism UI elements
- Fully responsive (mobile → desktop)
- SEO optimized with Open Graph, sitemap, robots.txt, JSON-LD
- Accessibility: focus styles, reduced motion support, semantic HTML

## Deploy

Deploy to [Vercel](https://vercel.com) with one click:

```bash
npm run build
```

## License

Private — © Aman Dogra
