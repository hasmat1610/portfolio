import type { ReactNode } from "react";
import { ArrowRight, FileText, Mail } from "lucide-react";
import HomeAnimations, {
  AmbientGridCanvasDynamic,
  HeroCanvasDynamic,
} from "./components/motion/home-animations";
import TiltBentoCard from "./components/work/tilt-bento-card";
import {
  CASE_STUDIES,
  EDUCATION,
  EXPERIENCE,
  SITE_PROFILE,
  SKILL_GROUPS,
} from "@/data/portfolio";

const HERO_FLOATING_TAGS = [
  { index: "01", label: "React & Next.js" },
  { index: "02", label: "TypeScript Systems" },
  { index: "03", label: "Figma MCP -> Code" },
  { index: "04", label: "90+ PageSpeed" },
] as const;

const PROCESS_STEPS = [
  {
    step: "01",
    title: "DISCOVER",
    detail:
      "Audit user flows, WCAG 2.2 accessibility, and Core Web Vitals benchmarks before writing a line of UI.",
  },
  {
    step: "02",
    title: "FIGMA MCP",
    detail:
      "Convert Figma design systems, tokens, and component variants into clean, modular TypeScript in 1-2 days.",
  },
  {
    step: "03",
    title: "PRODUCTION",
    detail:
      "Ship responsive React, Next.js, Astro, and WordPress builds with crisp GSAP motion and 90+ PageSpeed.",
  },
] as const;

function RollingLabel({ children }: { children: ReactNode }) {
  return (
    <span className="ink-btn-roll">
      <span className="ink-btn-primary">{children}</span>
      <span className="ink-btn-clone" aria-hidden="true">
        {children}
      </span>
    </span>
  );
}

export default function HomePage() {
  return (
    <HomeAnimations>
      {/* 100svh Editorial Hero */}
      <section className="relative isolate flex min-h-[calc(100svh-4.5rem)] flex-col justify-between overflow-hidden border-b border-[var(--border)]">
        <HeroCanvasDynamic />

        {/* Oversized subtle HASMAT watermark */}
        <div
          aria-hidden="true"
          data-hero-item
          className="pointer-events-none absolute inset-x-0 top-1/2 -z-20 -translate-y-1/2 select-none overflow-hidden text-center"
        >
          <span className="block text-[clamp(5.25rem,21vw,18.5rem)] font-bold leading-none tracking-[-0.06em] text-[var(--ink)]/[0.04] dark:text-[var(--ink)]/[0.05]">
            HASMAT
          </span>
        </div>

        <div className="mx-auto flex w-full max-w-[1200px] flex-1 flex-col justify-between px-5 pt-10 pb-10 sm:px-8 sm:pt-14 sm:pb-12">
          {/* Top availability row */}
          <div
            data-hero-item
            className="flex flex-wrap items-center justify-between gap-3"
          >
            <div className="inline-flex items-center gap-2.5 rounded-full border border-[var(--border)] bg-[var(--surface)]/90 px-3.5 py-1.5 text-xs font-semibold tracking-wide text-[var(--muted)] backdrop-blur-sm">
              <span
                className="h-2 w-2 rounded-full bg-emerald-600 dark:bg-emerald-400"
                aria-hidden="true"
              />
              <span>{SITE_PROFILE.availability}</span>
            </div>

            <span className="hidden font-mono text-[11px] uppercase tracking-[0.18em] text-[var(--muted)] sm:inline">
              {SITE_PROFILE.location}
            </span>
          </div>

          {/* Centerpiece Headline & Rolling CTAs */}
          <div className="my-auto py-10 sm:py-12">
            <h1
              data-hero-lcp
              className="max-w-4xl text-4xl font-semibold tracking-[-0.035em] text-[var(--ink)] sm:text-6xl lg:text-[4.25rem] lg:leading-[1.03]"
            >
              {SITE_PROFILE.headline}
            </h1>

            <p
              data-hero-lcp
              className="mt-5 max-w-[60ch] text-base leading-[1.65] text-[var(--muted)] sm:text-lg"
            >
              {SITE_PROFILE.subheadline}
            </p>

            <div
              data-hero-item
              className="mt-8 flex flex-wrap items-center gap-3"
            >
              <a
                href="#work"
                className="ink-btn rounded-full bg-[var(--ink)] px-6 py-3 text-sm font-semibold text-[var(--bg)] hover:bg-[#f55b37] hover:text-white"
              >
                <RollingLabel>
                  <span>View Selected Work</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </RollingLabel>
              </a>

              <a
                href={SITE_PROFILE.resumePdf}
                target="_blank"
                rel="noopener noreferrer"
                className="ink-btn rounded-full border border-[var(--border)] bg-[var(--surface)]/90 px-5 py-3 text-sm font-semibold text-[var(--ink)] backdrop-blur-sm hover:border-[var(--ink)]"
              >
                <RollingLabel>
                  <FileText className="h-4 w-4" aria-hidden="true" />
                  <span>Resume PDF</span>
                </RollingLabel>
              </a>

              <a
                href={`mailto:${SITE_PROFILE.email}`}
                className="ink-btn rounded-full border border-[var(--border)] bg-transparent px-5 py-3 text-sm font-semibold text-[var(--ink)] backdrop-blur-sm hover:border-[var(--ink)] hover:bg-[var(--surface)]/70"
              >
                <RollingLabel>
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  <span>Email Me</span>
                </RollingLabel>
              </a>
            </div>
          </div>

          {/* 4 Floating Skill Tags */}
          <div
            data-hero-item
            className="grid grid-cols-2 gap-3 pt-4 sm:grid-cols-4"
          >
            {HERO_FLOATING_TAGS.map((tag) => (
              <div
                key={tag.label}
                className="corner-ticks flex items-center justify-between gap-2 rounded-2xl border border-[var(--border)] bg-[var(--surface-card)]/85 px-4 py-3 backdrop-blur-md transition-colors duration-200 hover:border-[#f55b37]/50"
              >
                <span className="text-xs font-semibold tracking-tight text-[var(--ink)] sm:text-sm">
                  {tag.label}
                </span>
                <span className="font-mono text-[11px] text-[var(--muted)]">
                  {tag.index}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        {/* Selected Work Bento Grid */}
        <section id="work" className="scroll-mt-20 py-16 sm:py-24">
          <div className="mb-10 flex flex-col justify-between gap-4 border-b border-[var(--border)] pb-8 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.16em] text-[var(--muted)]">
                01 / Selected Work
              </p>
              <h2 className="ink-reveal mt-2 text-3xl font-semibold tracking-[-0.03em] sm:text-4xl">
                Featured Case Studies
              </h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-[var(--muted)]">
              Inspect the context, architecture decisions, and measurable
              outcomes behind each production build.
            </p>
          </div>

          <div className="corner-ticks rounded-[2rem] border border-[var(--border)] bg-[var(--surface)]/45 p-3 sm:p-5">
            <div className="grid grid-cols-1 gap-5 md:grid-cols-12 md:gap-6">
              {CASE_STUDIES.map((project, index) => {
                const pairStart = index % 2 === 0 ? index : index - 1;
                const pairHasWide =
                  CASE_STUDIES[pairStart]?.bentoSpan === "wide" ||
                  CASE_STUDIES[pairStart + 1]?.bentoSpan === "wide";
                const colClass =
                  project.bentoSpan === "wide"
                    ? "md:col-span-7"
                    : pairHasWide
                      ? "md:col-span-5"
                      : "md:col-span-6";
                const imageSizes =
                  project.bentoSpan === "wide"
                    ? "(max-width: 768px) 100vw, 58vw"
                    : pairHasWide
                      ? "(max-width: 768px) 100vw, 42vw"
                      : "(max-width: 768px) 100vw, 50vw";

                return (
                  <TiltBentoCard
                    key={project.slug}
                    slug={project.slug}
                    title={project.title}
                    category={project.category}
                    image={project.image}
                    summary={project.summary}
                    outcomeBadge={project.outcomeBadge}
                    stack={project.stack}
                    backdropColor={project.backdropColor}
                    darkBackdropColor={project.darkBackdropColor}
                    priority={index < 2}
                    sizes={imageSizes}
                    className={colClass}
                  />
                );
              })}
            </div>
          </div>
        </section>

        {/* Sticky 2-Column Skills & Process Section (d-a-d.gr inspired) */}
        <section
          id="skills"
          className="scroll-mt-20 border-t border-[var(--border)] py-16 sm:py-24"
        >
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left Sticky Column: Water-Ripple Canvas + DISCOVER -> FIGMA MCP -> PRODUCTION */}
            <div className="lg:sticky lg:top-24 lg:col-span-5 lg:self-start">
              <p className="font-mono text-xs uppercase tracking-[0.16em] text-[var(--muted)]">
                02 / Process &amp; Craft
              </p>
              <h2 className="ink-reveal mt-2 text-3xl font-semibold tracking-[-0.03em] sm:text-4xl">
                Design-to-Code Workflow
              </h2>

              <div className="corner-ticks relative mt-6 h-64 overflow-hidden rounded-3xl border border-[var(--border)] bg-[var(--surface)] sm:h-72">
                <AmbientGridCanvasDynamic />
                <div className="pointer-events-none relative z-10 flex h-full flex-col justify-between p-5">
                  <div className="flex items-center justify-between">
                    <span className="rounded-full border border-[var(--border)] bg-[var(--bg)]/85 px-3 py-1 font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--ink)] backdrop-blur-sm">
                      Interactive Ripple Field
                    </span>
                    <span
                      className="h-2.5 w-2.5 rounded-full bg-[#f55b37]"
                      aria-hidden="true"
                    />
                  </div>
                  <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--muted)]">
                    Move or click to disturb the surface
                  </p>
                </div>
              </div>

              <div
                data-reveal
                className="corner-ticks mt-5 divide-y divide-[var(--border)] rounded-3xl border border-[var(--border)] bg-[var(--surface)]"
              >
                {PROCESS_STEPS.map((item) => (
                  <div key={item.step} className="p-5">
                    <div className="flex items-center justify-between gap-3">
                      <span className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#f55b37]">
                        {item.step} &mdash; {item.title}
                      </span>
                    </div>
                    <p className="mt-1.5 text-sm leading-relaxed text-[var(--muted)]">
                      {item.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Column: 4 Structured Capability Groups + Education */}
            <div className="lg:col-span-7">
              <div className="mb-6">
                <p className="font-mono text-xs uppercase tracking-[0.16em] text-[var(--muted)]">
                  Capabilities &amp; Background
                </p>
                <h3 className="mt-1.5 text-2xl font-semibold tracking-[-0.02em] text-[var(--ink)]">
                  Technical Stack &amp; Education
                </h3>
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                {SKILL_GROUPS.map((group, idx) => (
                  <div
                    key={group.title}
                    data-reveal
                    className="corner-ticks rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-6"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <h4 className="text-base font-semibold text-[var(--ink)]">
                        {group.title}
                      </h4>
                      <span className="font-mono text-xs text-[var(--muted)]">
                        0{idx + 1}
                      </span>
                    </div>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {group.items.map((skill) => (
                        <span
                          key={skill}
                          className="rounded-full border border-[var(--border)] bg-[var(--bg)] px-3 py-1 text-xs font-medium text-[var(--ink)]"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2">
                {EDUCATION.map((edu) => (
                  <div
                    key={edu.title}
                    data-reveal
                    className="corner-ticks rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-6"
                  >
                    <div className="flex items-baseline justify-between gap-3">
                      <h4 className="text-base font-semibold text-[var(--ink)]">
                        {edu.title}
                      </h4>
                      <span className="font-mono text-xs font-semibold text-[var(--muted)]">
                        {edu.period}
                      </span>
                    </div>
                    <p className="mt-1.5 text-sm font-medium text-[#f55b37]">
                      {edu.institution}
                    </p>
                    <p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">
                      {edu.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Career Experience Section */}
        <section
          id="experience"
          className="scroll-mt-20 border-t border-[var(--border)] py-16 sm:py-24"
        >
          <div className="mb-10 flex flex-col justify-between gap-6 border-b border-[var(--border)] pb-8 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.16em] text-[var(--muted)]">
                03 / Career Timeline
              </p>
              <h2 className="ink-reveal mt-2 text-3xl font-semibold tracking-[-0.03em] sm:text-4xl">
                Production Experience
              </h2>
            </div>

            <div data-reveal className="flex items-baseline gap-3.5">
              <span className="text-5xl font-semibold tracking-[-0.05em] text-[var(--ink)] sm:text-6xl">
                8.8<span className="text-[#f55b37]">+</span>
              </span>
              <span className="max-w-[15ch] font-mono text-xs uppercase leading-snug tracking-[0.12em] text-[var(--muted)]">
                Years of UI &amp; Frontend Craft
              </span>
            </div>
          </div>

          <div className="corner-ticks divide-y divide-[var(--border)] rounded-3xl border border-[var(--border)] bg-[var(--surface)]">
            {EXPERIENCE.map((job) => (
              <article
                key={`${job.company}-${job.period}`}
                data-timeline-item
                className="p-6 sm:p-8"
              >
                <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-baseline">
                  <h3 className="text-lg font-semibold tracking-tight text-[var(--ink)] sm:text-xl">
                    {job.role} &mdash; {job.company}
                  </h3>
                  <span className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.1em] text-[var(--muted)]">
                    {job.current ? (
                      <span
                        className="h-2 w-2 rounded-full bg-[#f55b37]"
                        aria-hidden="true"
                      />
                    ) : null}
                    {job.period}
                  </span>
                </div>

                <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-[var(--muted)]">
                  {job.bullets.map((bullet) => (
                    <li key={bullet} className="flex gap-3">
                      <span
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#f55b37]/75"
                        aria-hidden="true"
                      />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>
      </div>
    </HomeAnimations>
  );
}
