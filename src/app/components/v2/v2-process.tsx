"use client";

import { useState } from "react";

const STOPS = [
  {
    num: "01",
    name: "Understand",
    time: "Day 1",
    summary:
      "Align on product goals, users, edge cases, and what success looks like before writing code.",
    deliverable: "Scoped component checklist & open questions",
  },
  {
    num: "02",
    name: "Audit Design",
    time: "Day 1–2",
    summary:
      "Break Figma frames into reusable patterns, responsive breakpoints, tokens, and CMS blocks.",
    deliverable: "System plan + responsive layout map",
  },
  {
    num: "03",
    name: "Build",
    time: "Days 2–5",
    summary:
      "Implement semantic HTML, React/Next.js components, or custom WordPress + ACF Pro templates.",
    deliverable: "Clean, reusable production components",
  },
  {
    num: "04",
    name: "Refine",
    time: "Pre-launch",
    summary:
      "Tighten spacing, typography rhythm, micro-interactions, GSAP/Lottie states, and mobile UX.",
    deliverable: "Pixel-checked staging preview",
  },
  {
    num: "05",
    name: "Verify & Ship",
    time: "Launch",
    summary:
      "Test cross-browser rendering, keyboard accessibility, WCAG 2.2 contrast, and Core Web Vitals.",
    deliverable: "Accessible, fast handoff ready for prod",
  },
] as const;

export const V2Process = () => {
  const [active, setActive] = useState(0);
  const current = STOPS[active];

  return (
    <section
      id="v2-process"
      aria-labelledby="v2-process-heading"
      className="bg-[#e5dfd0] text-[#161513] py-20 md:py-28 px-5 md:px-10 mt-6 md:mt-10"
    >
      <div className="w-full max-w-[1520px] mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 md:mb-14">
          <div>
            <p className="v2-mono inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.14em] text-[#6f685c] mb-4">
              <span className="w-1.5 h-1.5 rounded-full bg-[#d9481c]" aria-hidden="true" />
              <span>How I Work</span>
            </p>
            <h2
              id="v2-process-heading"
              className="text-[clamp(2.4rem,5vw,4.5rem)] font-bold tracking-[-0.035em] leading-[1.0] text-[#161513]"
            >
              One line, five{" "}
              <em className="v2-serif italic font-normal text-[#d9481c]">stops</em>.
            </h2>
          </div>
          <p className="max-w-sm text-sm sm:text-base text-[#4d483f] leading-relaxed">
            Every project rides the same clear track—so designers, founders, and
            backend teams always know what comes next.
          </p>
        </div>

        {/* Transit-Style Horizontal Track */}
        <div className="relative mb-8">
          <div
            aria-hidden="true"
            className="hidden md:block absolute top-5 inset-x-6 h-[2px] bg-[#161513]/15"
          />
          <div
            aria-hidden="true"
            className="hidden md:block absolute top-5 left-6 h-[2px] bg-[#d9481c] transition-all duration-300"
            style={{ width: `calc(${(active / (STOPS.length - 1)) * 100}% - 12px)` }}
          />

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
            {STOPS.map((stop, idx) => {
              const isSelected = idx === active;
              const isDone = idx <= active;
              return (
                <button
                  key={stop.num}
                  type="button"
                  onClick={() => setActive(idx)}
                  className="group relative flex flex-col items-start md:items-center text-left md:text-center p-2 cursor-pointer focus:outline-none"
                >
                  <span
                    className={`relative z-10 w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all mb-3 ${
                      isSelected
                        ? "border-[#d9481c] bg-[#d9481c] scale-110"
                        : isDone
                          ? "border-[#d9481c] bg-[#fbf9f4]"
                          : "border-[#161513]/25 bg-[#e5dfd0] group-hover:border-[#d9481c]"
                    }`}
                  >
                    <span
                      className={`w-1.5 h-1.5 rounded-full ${
                        isSelected ? "bg-[#fbf9f4]" : isDone ? "bg-[#d9481c]" : "bg-transparent"
                      }`}
                    />
                  </span>
                  <span className="v2-mono text-[10px] uppercase tracking-[0.12em] text-[#bd3a10]">
                    {stop.num} · {stop.time}
                  </span>
                  <span
                    className={`mt-1 text-base font-bold tracking-[-0.02em] ${
                      isSelected ? "text-[#161513]" : "text-[#4d483f]"
                    }`}
                  >
                    {stop.name}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Active Station Card ("YOU GET") */}
        <div className="rounded-[26px] border border-[#161513]/10 bg-[#fbf9f4] p-7 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7">
            <span className="v2-mono inline-block rounded-full bg-[#efeadd] px-3 py-1 text-[10px] font-bold uppercase tracking-[0.12em] text-[#bd3a10] mb-4">
              Stop {current.num} · {current.time}
            </span>
            <h3 className="text-3xl sm:text-4xl font-bold tracking-[-0.03em] text-[#161513]">
              {current.name}
            </h3>
            <p className="mt-3 text-base sm:text-lg text-[#4d483f] leading-relaxed max-w-xl">
              {current.summary}
            </p>
          </div>
          <div className="lg:col-span-5 rounded-[20px] border border-[#e5dfd0] bg-[#f6f3ec] p-6">
            <span className="v2-mono text-[10px] font-bold uppercase tracking-[0.14em] text-[#6f685c]">
              You get
            </span>
            <p className="mt-2 text-lg sm:text-xl font-bold tracking-[-0.02em] text-[#161513]">
              {current.deliverable}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
