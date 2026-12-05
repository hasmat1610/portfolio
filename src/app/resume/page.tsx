"use client";

import Link from "next/link";
import { ArrowLeft, Printer } from "lucide-react";
import { CASE_STUDIES, EDUCATION, EXPERIENCE, SITE_PROFILE } from "@/data/portfolio";

export default function ResumePage() {
  return (
    <div className="mx-auto max-w-[850px] px-5 py-8 sm:px-8 print:max-w-full print:p-0">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[var(--border)] bg-[var(--surface)] px-4 py-3 print:hidden">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 rounded-full text-sm font-semibold text-[var(--muted)] transition-colors hover:text-[var(--ink)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)]"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Back to Portfolio</span>
        </Link>

        <div className="flex items-center gap-3">
          <span className="hidden text-xs text-[var(--muted)] sm:inline">
            Print tip: uncheck &quot;Headers and footers&quot;
          </span>
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-[var(--ink)] px-4 py-1.5 text-xs font-semibold text-[var(--bg)] transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
          >
            <Printer className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Print / Save as PDF</span>
          </button>
        </div>
      </div>

      <main className="rounded-2xl border border-[var(--border)] bg-white p-7 text-[#121317] sm:p-10 print:rounded-none print:border-0 print:p-0">
        <header>
          <h1 className="text-2xl font-bold tracking-tight text-[#121317] sm:text-3xl">
            {SITE_PROFILE.name}
          </h1>
          <div className="mt-1 text-sm font-bold text-[#1558b0]">
            Senior Frontend Developer | {SITE_PROFILE.experienceBadge}
          </div>
          <div className="mt-1.5 flex flex-wrap items-center gap-x-1.5 gap-y-0.5 text-xs text-[#45474d]">
            <span>{SITE_PROFILE.location}</span>
            <span aria-hidden="true">&bull;</span>
            <a href={`mailto:${SITE_PROFILE.email}`} className="text-[#121317] no-underline hover:underline">
              {SITE_PROFILE.email}
            </a>
            <span aria-hidden="true">&bull;</span>
            <span>{SITE_PROFILE.phoneDisplay}</span>
            <span aria-hidden="true">&bull;</span>
            <a href={SITE_PROFILE.linkedin} className="text-[#121317] no-underline hover:underline">
              linkedin.com/in/hasmat-patel/
            </a>
            <span aria-hidden="true">&bull;</span>
            <a href="https://hasmat.vercel.app/" className="text-[#121317] no-underline hover:underline">
              hasmat.vercel.app/
            </a>
          </div>
          <p className="mt-3 text-xs leading-relaxed text-[#121317] sm:text-[13px]">
            Senior Frontend Developer with over 8.8 years (8 years, 10 months) of experience building
            fast, scalable, and WCAG-accessible web applications. Skilled in React, React.js, Next.js
            (App Router), Astro, TypeScript, JavaScript (ES6+), and Tailwind CSS, delivering modular
            component architectures, REST API integrations, and 90+ Google PageSpeed scores.
          </p>
        </header>

        <section className="mt-5">
          <h2 className="border-b border-[#d8dee9] pb-1 text-xs font-bold uppercase tracking-wider text-[#1558b0]">
            Technical Skills
          </h2>
          <div className="mt-2.5 space-y-1.5 text-xs leading-relaxed text-[#121317]">
            <div>
              <strong>Frontend Frameworks &amp; Languages:</strong> React, React.js, Next.js (App
              Router), Astro, TypeScript, JavaScript (ES6+), HTML5, CSS3, SCSS
            </div>
            <div>
              <strong>Architecture &amp; Styling:</strong> Reusable Component Libraries, REST APIs,
              React Hooks, Context API, State Management, Dynamic Routing, Tailwind CSS, Bootstrap,
              shadcn/ui
            </div>
            <div>
              <strong>Performance &amp; Quality:</strong> Core Web Vitals, 90+ Google PageSpeed
              Optimization, WCAG 2.2 Accessibility, Semantic HTML, Responsive Web Design,
              Cross-Browser Compatibility, SEO
            </div>
            <div>
              <strong>Workflow, CMS &amp; Mobile:</strong> Figma MCP, Design Tokens, Git, GitHub,
              WordPress, Headless WordPress REST APIs, React Native (Expo)
            </div>
          </div>
        </section>

        <section className="mt-5">
          <h2 className="border-b border-[#d8dee9] pb-1 text-xs font-bold uppercase tracking-wider text-[#1558b0]">
            Work Experience
          </h2>
          <div className="mt-2.5 space-y-3">
            {EXPERIENCE.map((job) => (
              <div key={`${job.company}-${job.period}`} className="break-inside-avoid">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="text-sm font-bold text-[#121317]">
                    {job.role} &mdash; {job.company}
                  </h3>
                  <span className="text-xs font-semibold text-[#45474d]">{job.period}</span>
                </div>
                <ul className="mt-1 list-disc space-y-1 pl-4 text-xs leading-relaxed text-[#121317]">
                  {job.bullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-5">
          <h2 className="border-b border-[#d8dee9] pb-1 text-xs font-bold uppercase tracking-wider text-[#1558b0]">
            Featured Projects
          </h2>
          <div className="mt-2.5 space-y-2.5">
            {CASE_STUDIES.slice(0, 4).map((proj) => (
              <div key={proj.slug} className="break-inside-avoid">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="text-xs font-bold text-[#121317]">
                    {proj.title} &mdash; {proj.category}
                  </h3>
                  <span className="text-xs font-medium text-[#45474d]">
                    {proj.stack.slice(0, 4).join(", ")}
                  </span>
                </div>
                <p className="mt-0.5 text-xs leading-relaxed text-[#121317]">{proj.summary}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-5 break-inside-avoid">
          <h2 className="border-b border-[#d8dee9] pb-1 text-xs font-bold uppercase tracking-wider text-[#1558b0]">
            Education &amp; Languages
          </h2>
          <div className="mt-2 space-y-1 text-xs text-[#121317]">
            {EDUCATION.map((edu) => (
              <p key={edu.title}>
                <strong>{edu.title}</strong> &mdash; {edu.institution} ({edu.period})
              </p>
            ))}
            <p className="pt-1">
              <strong>Languages:</strong> English, Hindi, Gujarati
            </p>
          </div>
        </section>
      </main>
    </div>
  );
}
