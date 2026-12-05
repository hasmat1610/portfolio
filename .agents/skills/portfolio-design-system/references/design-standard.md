# Portfolio Design Standard (`C:\MyProjects\portfolio`)

## 1. Stack & Architecture
- **Framework:** Next.js 15 (`App Router`, `React 19`, `TypeScript`)
- **Styling:** Tailwind CSS v4 + CSS custom property design tokens (`--bg`, `--surface`, `--ink`, `--muted`, `--accent`, `--border`)
- **Smooth Scrolling:** `Lenis` synced with `GSAP ScrollTrigger` (`gsap.ticker`)
- **Animation & Visuals:** `GSAP` (`ScrollTrigger`) + custom **Three.js WebGL** hero geometry + **HTML5 2D Canvas** interactive dot-matrix animations
- **Theming:** `next-themes` supporting crisp Light (editorial paper/white) and Dark (deep charcoal) modes with `>= 4.5:1` WCAG 2.2 AA text contrast
- **Icons:** `lucide-react`

## 2. Layout & Grid Rules
- **Container Width:** `max-width: 1120px` to `1200px` centered with responsive side padding (`20px` mobile, `32px–48px` desktop)
- **Section Spacing:** `80px–120px` vertical separation between major sections on desktop (`56px–72px` mobile)
- **Navigation:** Sticky minimal single-row header (`Work`, `Experience`, `About`, `Resume / Contact`, Theme Toggle)
- **Cards & Radii:** Clean `1px` subtle borders, generous `16px–24px` card padding, `12px–20px` card radius, and `9999px` pill badges/buttons

## 3. Typography Hierarchy
- **Display / Hero H1:** Tight tracking (`-0.03em`), strong line-height (`1.05–1.15`), short scannable headline (`6–10 words`)
- **Section Headings (H2):** Clear uppercase eyebrow label or crisp editorial heading (`-0.02em`)
- **Body Copy:** `16px–18px`, `line-height: 1.6`, max measure `65ch` for effortless reading

## 4. Case-Study Format (`Context → Decision → Outcome`)
Structure featured work (**CollegeEase**, **DivorceX.ai**, **LTC Strategies Group**, **modenX**, **Cecilia Feliciano Portfolio**, **Mukand Sumi Special Steel Ltd.**) consistently:
1. **Header:** Project title, role, year/client type, and stack pills
2. **Context:** 1–2 sentences on the user or business problem
3. **Decision:** Component architecture, Figma-to-code, WordPress/Elementor, or GSAP/AOS implementation choices
4. **Outcome:** Quantified or concrete engineering result (load speed, PageSpeed, engagement, or build turnaround)

## 5. Motion & Performance Guardrails
- Animate only `transform` and `opacity` (smooth `200ms–450ms` cubic-bezier transitions)
- Honor `@media (prefers-reduced-motion: reduce)`
- Optimize all images via `next/image` (WebP/AVIF, explicit dimensions, zero layout shift `CLS = 0`)
- Target **90+ Lighthouse / PageSpeed** across Performance, Accessibility, Best Practices, and SEO
