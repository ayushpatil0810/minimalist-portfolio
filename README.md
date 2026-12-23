# Modern Redesigned Portfolio Website

A sleek, content-driven modern portfolio built with **Next.js 16 (App Router)**, **React 19**, and **Framer Motion**. It steps away from generic purple gradients and heavy glassmorphism, opting for a clean, editorial-geometric aesthetic.

## Features

- **Geometric & Readable Typography**: Powered by **Syne** for bold headlines and **Plus Jakarta Sans** for legible body text, with **JetBrains Mono** reserved for code snippets and system tags.
- **Wider Layout & Bento Grid**: Upgraded from restricted sizing to `max-w-4xl` for general layouts and project deep-dives. Projects are structured in an asymmetric bento grid.
- **Dedicated Project Route Deep-Dives**: Dynamic routing at `/projects/[slug]` with project summaries, tech tags, screenshots, and MDX case studies.
- **Unified About & Skills Space**: Merged into an elegant two-column layout showing professional milestones/bio alongside structured proficiency grids.
- **Smart GitHub Activity Heatmap**: Clean warm-stone design highlighting contribution statistics (total, streak, most active days) without relying on token keys.
- **Framer Motion Micro-Animations**:
  - Floating pill navigation with interactive layout sliding indicators.
  - Character-level staggered entrance animation on name wordmarks.
  - Gentle mouse-interactive 3D tilt on the avatar.
- **Faint Dot-Grid Background Texturing** in the Hero.
- **SEO & Social Previews**: Dynamic Sitemap generation for dynamic routes, fully optimized SEO metadata, and dynamic social preview Open Graph (`opengraph-image.tsx`) generation using `next/og`.

## Tech Stack

- **Framework**: Next.js 16.5.2 (Turbopack, App Router)
- **Runtime logic**: React 19.3.1
- **Styling**: Tailwind CSS v4 + Vanilla CSS Design Tokens
- **Animations**: Framer Motion 12
- **Icons**: Phosphor Icons

## Project Structure

- `app/` - Routing segments
  - `page.tsx` - Homepage with Hero, Heatmap, Teaser grid, and Contact sections
  - `projects/page.tsx` - Bento grid showing all creations
  - `projects/[slug]/page.tsx` - Project case studies
  - `about/page.tsx` - Structured biography, credentials, and skills
  - `resume/page.tsx` - PDF container for resume view
  - `opengraph-image.tsx` - Dynamic OG card generator (`next/og`)
  - `sitemap.ts` - Dynamic sitemap including project slugs
  - `globals.css` - Custom styling theme and keyframes
- `components/` - Interactive layouts (navigation, activity calendar, and project controls)
- `config/` - Data sources (projects, skills, socials)
- `public/` - Public assets and tech icons

## Getting started

Use Node 20.9 or later with Bun. Install from the checked-in lockfile.

```bash
bun install --frozen-lockfile
bun run dev
```

Open [localhost:3000](http://localhost:3000). The build downloads the configured Google Fonts through `next/font`, so the build environment needs access to Google Fonts.

For the contact form, set `NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY` in `.env.local` and in the deployment's build environment. Web3Forms access keys are public form routing identifiers. Use a test recipient and check the provider's spam and domain settings before sending a verification message. Without a key, the page displays direct email and copy-email actions. Analytics and Speed Insights load when Vercel's `VERCEL` environment variable is set to `1`.

Run the production checks before deploying.

```bash
bun run lint
bun run build
bun audit --production
bun run start
```
