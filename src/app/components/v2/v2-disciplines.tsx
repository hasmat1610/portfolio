"use client";

import { ArrowRight } from "lucide-react";
import { useState } from "react";
import { OrangeAsterisk } from "./v2-header";

const DISCIPLINES = [
  {
    num: "01",
    title: "React & Next.js",
    bestFor: "SaaS dashboards, web apps, and component systems",
    summary:
      "Modular TypeScript frontends with App Router, clean state patterns, and reusable UI libraries built to scale across teams.",
    chips: ["React.js", "Next.js", "TypeScript", "TanStack Query", "shadcn/ui"],
    accent: "#e85526",
  },
  {
    num: "02",
    title: "Custom WordPress",
    bestFor: "Editorial corporate sites and client-editable marketing flagships",
    summary:
      "Lean custom themes, reusable Gutenberg blocks, and ACF Pro systems without heavy plugin bloat—easy for teams to update safely.",
    chips: ["Custom Themes", "Gutenberg", "ACF Pro", "Elementor", "Headless WP"],
    accent: "#f4b740",
  },
  {
    num: "03",
    title: "UI Engineering",
    bestFor: "Pixel-accurate Figma-to-code delivery and motion polish",
    summary:
      "Responsive CSS architecture, design tokens, and restrained GSAP, Lenis, or Lottie animations tuned for clarity and feel.",
    chips: ["Tailwind CSS", "SCSS", "GSAP", "Framer Motion", "Lottie"],
    accent: "#e85526",
  },
  {
    num: "04",
    title: "AI & MCP Workflow",
    bestFor: "Faster prototyping and 1–2 day design handoffs",
    summary:
      "Pairing Figma MCP, Claude Code, and Antigravity IDE under strict AGENTS.md rules—while manually owning architecture and QA.",
    chips: ["Figma MCP", "Claude Code", "Antigravity IDE", "AGENTS.md", "Lovable.dev"],
    accent: "#f4b740",
  },
  {
    num: "05",
    title: "Perf & WCAG 2.2",
    bestFor: "Core Web Vitals audits and accessible production launches",
    summary:
      "Semantic HTML, keyboard navigation, contrast checks, asset optimization, and cross-browser testing before every release.",
    chips: ["PageSpeed 90+", "Core Web Vitals", "WCAG 2.2", "Playwright", "WAVE"],
    accent: "#e85526",
  },
] as const;

export const V2Disciplines = () => {
  const [active, setActive] = useState(0);
  const current = DISCIPLINES[active];
  const progressPct = ((active + 1) / DISCIPLINES.length) * 100;

  return (
    <section
      id="v2-disciplines"
      aria-labelledby="v2-disciplines-heading"
      className="bg-[#161513] text-[#f3ede1] border-t border-[#f3ede1]/10 py-20 md:py-28 px-5 md:px-10 overflow-hidden"
    >
      <div className="w-full max-w-[1520px] mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 md:mb-16">
          <div>
            <p className="v2-mono inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.14em] text-[#a39b8c] mb-4">
              <span className="w-1.5 h-1.5 rounded-full bg-[#e85526]" aria-hidden="true" />
              <span>What I Build</span>
            </p>
            <h2
              id="v2-disciplines-heading"
              className="text-[clamp(2.4rem,5vw,4.5rem)] font-bold tracking-[-0.035em] leading-[1.0] text-[#f3ede1]"
            >
              Five disciplines. One{" "}
              <em className="v2-serif italic font-normal text-[#e85526]">craft</em>.
            </h2>
          </div>
          <p className="max-w-sm text-sm sm:text-base text-[#f3ede1]/68 leading-relaxed">
            Pick a card to inspect where I add the most leverage—from lean WordPress
            flagships to modular React products.
          </p>
        </div>

        {/* Interactive Deck */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
          {/* Featured Center Card */}
          <div className="lg:col-span-7 rounded-[28px] border border-[#f3ede1]/16 bg-[#221f1b] p-7 sm:p-10 flex flex-col justify-between min-h-[360px] shadow-[0_32px_70px_-38px_rgba(0,0,0,0.75)]">
            <div>
              <div className="flex items-center justify-between gap-4 mb-8">
                <span className="inline-flex items-center gap-2 v2-mono text-[11px] uppercase tracking-[0.14em] text-[#e85526]">
                  <OrangeAsterisk className="w-3.5 h-3.5" />
                  <span>Discipline {current.num}</span>
                </span>
                <span
                  className="w-2.5 h-2.5 rounded-full"
                  style={{ backgroundColor: current.accent }}
                  aria-hidden="true"
                />
              </div>

              <h3 className="text-3xl sm:text-5xl font-bold tracking-[-0.035em] leading-[1.04] text-[#f3ede1]">
                {current.title}
              </h3>

              <div className="mt-5 rounded-[16px] border border-[#f3ede1]/10 bg-[#161513]/70 px-4 py-3">
                <span className="block v2-mono text-[10px] uppercase tracking-[0.12em] text-[#a39b8c]">
                  Best for
                </span>
                <span className="mt-1 block text-sm font-medium text-[#f3ede1]">
                  {current.bestFor}
                </span>
              </div>

              <p className="mt-5 text-sm sm:text-base text-[#f3ede1]/75 leading-relaxed max-w-xl">
                {current.summary}
              </p>
            </div>

            <div className="mt-8 pt-6 border-t border-[#f3ede1]/12 flex flex-wrap items-center justify-between gap-4">
              <div className="flex flex-wrap gap-1.5">
                {current.chips.map((chip) => (
                  <span
                    key={chip}
                    className="rounded-full border border-[#f3ede1]/18 bg-[#161513]/60 px-3 py-1 v2-mono text-[10px] uppercase tracking-[0.06em] text-[#f3ede1]/85"
                  >
                    {chip}
                  </span>
                ))}
              </div>
              <a
                href="#v2-work"
                className="group inline-flex items-center gap-1.5 v2-mono text-[11px] font-bold uppercase tracking-[0.1em] text-[#e85526] hover:text-[#f4b740] transition-colors shrink-0"
              >
                <span>Explore work</span>
                <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
              </a>
            </div>
          </div>

          {/* Right: Tilted Index Card Stack Selector */}
          <div className="lg:col-span-5 flex flex-col gap-3">
            {DISCIPLINES.map((item, idx) => {
              const isSelected = idx === active;
              return (
                <button
                  key={item.num}
                  type="button"
                  onClick={() => setActive(idx)}
                  className={`group w-full text-left rounded-[20px] border px-5 py-4 flex items-center justify-between gap-4 transition-all duration-300 cursor-pointer ${
                    isSelected
                      ? "border-[#e85526] bg-[#2e2a24] translate-x-1"
                      : "border-[#f3ede1]/12 bg-[#1c1916] hover:border-[#f3ede1]/30 hover:-rotate-[0.6deg]"
                  }`}
                >
                  <div className="flex items-center gap-4 min-w-0">
                    <span
                      className={`v2-mono text-xs tabular-nums ${
                        isSelected ? "text-[#e85526]" : "text-[#a39b8c]"
                      }`}
                    >
                      {item.num}
                    </span>
                    <span
                      className={`text-base sm:text-lg font-semibold tracking-[-0.02em] truncate ${
                        isSelected ? "text-[#f3ede1]" : "text-[#f3ede1]/75 group-hover:text-[#f3ede1]"
                      }`}
                    >
                      {item.title}
                    </span>
                  </div>
                  <ArrowRight
                    className={`w-4 h-4 shrink-0 transition-transform ${
                      isSelected
                        ? "text-[#e85526] translate-x-0.5"
                        : "text-[#a39b8c] group-hover:translate-x-1"
                    }`}
                    aria-hidden="true"
                  />
                </button>
              );
            })}
          </div>
        </div>

        {/* Bottom Progress Bar */}
        <div className="mt-10 flex items-center gap-5">
          <span className="v2-mono text-xs text-[#f3ede1] tabular-nums shrink-0">
            {current.num} / {String(DISCIPLINES.length).padStart(2, "0")}
          </span>
          <div className="relative h-[2px] flex-1 bg-[#f3ede1]/15 rounded-full overflow-hidden">
            <div
              className="absolute inset-y-0 left-0 bg-[#e85526] transition-all duration-300"
              style={{ width: `${progressPct}%` }}
            />
          </div>
        </div>
      </div>
    </section>
  );
};
