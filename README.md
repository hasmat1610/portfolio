# Hasmat Patel — Portfolio

Personal portfolio for **Hasmat Patel**, Senior Frontend Developer based in Ahmedabad, India (8+ years building React.js, Next.js, TypeScript, and WordPress interfaces).

Live site: https://hasmat.vercel.app

## Stack

- **Framework:** Next.js 15 (App Router) & React 19
- **Styling:** Tailwind CSS v4 with `Bricolage Grotesque` via `next/font/google`
- **Motion & Visuals:** GSAP + ScrollTrigger, Lenis smooth scroll, Three.js particle portraits/icons, HTML5 canvas dot grid
- **Analytics:** Vercel Web Analytics

## Structure

- `src/app/page.tsx` — Landing page (Hero, Featured Projects, About, Process, AI & MCP Workflow, Experience, Skills & Education)
- `src/app/works/[slug]/page.tsx` — Statically generated case study pages
- `src/app/opengraph-image.tsx` / `twitter-image.tsx` — Dynamic Open Graph and Twitter card images
- `src/app/sitemap.ts` / `robots.ts` — SEO sitemap and crawler rules
- `src/data/work-data.ts` & `src/data/case-studies.ts` — Project metadata and case study content

## Scripts

```bash
npm run dev      # Start local development server
npm run build    # Production build
npm run start    # Start production server
npm run lint     # Run ESLint
npx tsc --noEmit # TypeScript type check
```
