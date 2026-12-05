---
name: portfolio-design-system
description: >-
  Editorial, high-craft portfolio design skill and build workflow for Next.js 15,
  Tailwind CSS v4, and motion/CSS micro-interactions, modeled on Jan Decker,
  Beau Kelsey, Nelty, Shortscut, Patrick Tischendorf, and Digital Artisan Dude.
  Use whenever designing, refactoring, or reviewing portfolio pages, hero sections,
  case studies, typography, or performance in C:\MyProjects\portfolio.
---

# Portfolio Design System Skill

Use this skill when building or upgrading `C:\MyProjects\portfolio` (`hasmat.vercel.app`) so every section matches an editorial, recruiter-friendly, award-grade standard without sacrificing Core Web Vitals.

## 1. Required Reading Before Editing UI

1. Read [design-standard.md](references/design-standard.md) for layout rules, typography scale, motion budget, accessibility, and case-study structure.
2. Read [reference-sites.md](references/reference-sites.md) for the exact visual patterns borrowed from your 6 selected reference websites.

## 2. Build & Review Workflow

1. **Above-the-Fold Positioning:** Lead with role (`Senior Frontend & UI Developer`), years (`8.8+ Years`), crisp value proposition, and 1 primary CTA (`View Selected Work` / `Contact`)—no bloated hero carousels.
2. **Case Studies (`Context → Decision → Outcome`):** Every project card/page must state:
   - What the product/client needed (**Context**)
   - What UI, component, or WordPress/React architecture you built (**Decision**)
   - Concrete impact (`~30% faster load`, `90+ PageSpeed`, `40% faster turnaround`) (**Outcome**)
3. **Typography & Whitespace:** Use generous vertical rhythm, disciplined 12-column / bento grids, and high-contrast ink/surface tokens (Light + Dark mode via `next-themes`).
4. **Motion With Performance:** Keep animations GPU-composited (`transform`, `opacity`), respect `prefers-reduced-motion`, and maintain **90+ Google PageSpeed** scores.
5. **Accessibility & Verification:** Ensure WCAG 2.2 AA contrast (`>= 4.5:1`), semantic headings, keyboard focus rings, and run `npx tsc --noEmit` + `npm run build` after UI edits.
