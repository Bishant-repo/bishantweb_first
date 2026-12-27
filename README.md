# Bishant Prasad Bidari — Personal Portfolio (Cloudscape)

Personal technology portfolio for **Bishant Prasad Bidari** ([bishantprasadbidari.com.np](https://bishantprasadbidari.com.np)), built with React, Vite, TypeScript, Tailwind CSS, Framer Motion, Three.js, and Lucide Icons.

## Architecture & Content Management

- **Static-first deployment**: Built for **Cloudflare Workers / Pages** with zero database, server, or paid API dependencies (`wrangler.jsonc` configures `not_found_handling: "single-page-application"` for `/blog/:slug` routes).
- **Centralized content config**:
  - `src/data/portfolioData.ts` — Hero copy, Technology Orbit nodes, About Me, Experience Timeline, Featured Projects, Expertise domains, Achievements, Research showcase, Certifications, Collaboration categories, and Contact details.
  - `src/data/blogPosts.ts` — Static blog articles with SEO-friendly slugs; add or edit articles without changing any React components.
- **Structured Assets (`public/assets/`)**:
  - `/profile/` — `hero-portrait.jpg`, `about-portrait.jpg`, `kathmandu-portrait.jpg`
  - `/certificates/` — Verified credential images
  - `/experience/` — Event and internship evidence visuals
  - `/projects/` — Project cover images and GreenTrack UI screenshots
  - `/research/` — `GreenTrack_Journal_Final.pdf` and extracted manuscript figures
  - `/achievements/` — Certificates, medals, trophies, and hackathon photos
  - `/leadership/` — Hult Prize podium/committee & Sports Captain documentation
  - `/branding/` — `favicon.svg`
  - `/documents/` — Place `Bishant-Prasad-Bidari-CV.pdf` here to activate instant CV download across the site.

## Local Development

```bash
npm install
npm run dev
```

## Production Build (Cloudflare Pages)

- **Build command**: `npm run build`
- **Build output directory**: `dist`
- **Node.js version**: `20` or `22`
