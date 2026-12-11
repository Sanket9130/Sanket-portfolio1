# Sanket Shelke — Creative Developer Portfolio

Editorial black, signal-red, and off-white portfolio built with **Next.js (App Router)**, **TypeScript**, **Tailwind CSS v4**, **GSAP + ScrollTrigger**, **Motion**, **Lenis**, and selective **Three.js / React Three Fiber**.

## Local Development

```bash
npm install
npm run dev
```

## Quality Checks

```bash
npm run typecheck
npm run lint
npm run build
```

## Content Updates

All personal information, projects, skills, and journey milestones live in typed files under `src/content/`:
- `src/content/profile.ts` — contact email, LinkedIn, résumé link, personal statement quote
- `src/content/projects.ts` — verified features, tech stacks, deployment URLs, and screenshots (`public/projects/<slug>/`)
- `src/content/skills.ts` — verified technologies per category
- `src/content/journey.ts` — BCA & MCA graduation years

## Deployment (Vercel)

1. Push the repository to GitHub (after review).
2. Import the repository in Vercel (Next.js framework preset is auto-detected).
3. Optional environment variables:
   - `NEXT_PUBLIC_SITE_URL` — production canonical URL (used for `sitemap.xml`, `robots.txt`, and OpenGraph metadata).
   - `GITHUB_TOKEN` — optional read-only personal access token to increase GitHub API rate limits for `Sanket9130`.
