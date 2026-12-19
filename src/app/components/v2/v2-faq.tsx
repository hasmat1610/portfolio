"use client";

import { Minus, Plus } from "lucide-react";
import { useState } from "react";

const FAQS = [
  {
    num: "01",
    q: "Are you currently open to senior frontend roles?",
    a: "Yes — I'm based in Ahmedabad, India (IST) and open to full-time senior frontend or UI engineering roles, including remote teams with IST/EU/US overlap.",
  },
  {
    num: "02",
    q: "When should we choose React/Next.js vs. custom WordPress?",
    a: "Use React or Next.js for interactive SaaS dashboards, complex state, and custom web apps. Use custom WordPress + Gutenberg / ACF Pro when marketing teams need effortless page editing without plugin bloat.",
  },
  {
    num: "03",
    q: "How fast can you turn Figma designs into responsive code?",
    a: "With Figma MCP and reusable component patterns, typical landing pages and modular UI screens move from design handoff to staging-ready code in 1–2 days, depending on scope.",
  },
  {
    num: "04",
    q: "How do you use AI tools without sacrificing code quality?",
    a: "I pair Claude Code, Figma MCP, and Antigravity IDE with strict AGENTS.md rules for faster drafts and checks — then personally review every layout detail, component boundary, TypeScript error, and WCAG 2.2 check before delivery.",
  },
  {
    num: "05",
    q: "Can non-technical teams easily edit the WordPress sites you build?",
    a: "Yes. I build structured Gutenberg blocks and ACF Pro fields so teams can update copy, images, and case studies safely without breaking spacing or responsive layouts.",
  },
  {
    num: "06",
    q: "Do you handle performance and accessibility audits?",
    a: "Every build includes semantic HTML, keyboard focus handling, contrast verification, optimized WebP imagery, and Core Web Vitals checks targeting 90+ PageSpeed scores.",
  },
] as const;

export const V2Faq = () => {
  const [openIdx, setOpenIdx] = useState<number>(0);

  return (
    <section
      id="v2-faq"
      aria-labelledby="v2-faq-heading"
      className="bg-[#161513] text-[#f3ede1] py-20 md:py-28 px-5 md:px-10"
    >
      <div className="w-full max-w-[1520px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        {/* Left Sticky Header */}
        <div className="lg:col-span-5 lg:sticky lg:top-28">
          <p className="v2-mono inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.14em] text-[#a39b8c] mb-4">
            <span className="w-1.5 h-1.5 rounded-full bg-[#e85526]" aria-hidden="true" />
            <span>FAQ</span>
          </p>
          <h2
            id="v2-faq-heading"
            className="text-[clamp(2.4rem,5vw,4.5rem)] font-bold tracking-[-0.035em] leading-[1.0] text-[#f3ede1]"
          >
            Before you{" "}
            <em className="v2-serif italic font-normal text-[#e85526]">ask</em>.
          </h2>
          <p className="mt-4 text-sm sm:text-base text-[#f3ede1]/68 leading-relaxed max-w-sm">
            Straight answers to the questions recruiters, designers, and founders
            usually ask first.
          </p>
          <a
            href="mailto:hasmat1610@gmail.com"
            className="mt-6 inline-flex items-center gap-2 v2-mono text-[11px] font-bold uppercase tracking-[0.12em] text-[#e85526] hover:text-[#f4b740] transition-colors"
          >
            <span>Ask me directly — same-day reply →</span>
          </a>
        </div>

        {/* Right Numbered Accordions */}
        <div className="lg:col-span-7 divide-y divide-[#f3ede1]/14 border-t border-b border-[#f3ede1]/14">
          {FAQS.map((item, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div key={item.num} className="py-5 sm:py-6">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenIdx(isOpen ? -1 : idx)}
                  className="w-full flex items-center justify-between gap-4 text-left cursor-pointer focus:outline-none group"
                >
                  <div className="flex items-baseline gap-4 sm:gap-6">
                    <span className="v2-mono text-xs text-[#e85526] tabular-nums">
                      {item.num}
                    </span>
                    <span className="text-lg sm:text-xl font-semibold tracking-[-0.02em] text-[#f3ede1] group-hover:text-[#e85526] transition-colors">
                      {item.q}
                    </span>
                  </div>
                  <span
                    className={`w-9 h-9 rounded-full border inline-flex items-center justify-center shrink-0 transition-colors ${
                      isOpen
                        ? "border-[#e85526] bg-[#e85526] text-[#161513]"
                        : "border-[#f3ede1]/20 text-[#f3ede1] group-hover:border-[#e85526]"
                    }`}
                  >
                    {isOpen ? (
                      <Minus className="w-4 h-4" aria-hidden="true" />
                    ) : (
                      <Plus className="w-4 h-4" aria-hidden="true" />
                    )}
                  </span>
                </button>
                {isOpen && (
                  <p className="mt-3 pl-9 sm:pl-11 pr-10 text-sm sm:text-[15px] text-[#f3ede1]/72 leading-relaxed">
                    {item.a}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
