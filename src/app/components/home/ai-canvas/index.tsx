"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useRef } from "react";

gsap.registerPlugin(ScrollTrigger);

const WORKFLOW_CASES = [
  {
    num: "01",
    label: "Prototyping",
    impact: "Hours, not days",
    title: "Rapid UI exploration",
    description:
      "I use Lovable.dev and ChatGPT to test layout directions and responsive states in hours instead of days before writing production code.",
    tools: ["Lovable.dev", "ChatGPT"],
  },
  {
    num: "02",
    label: "Figma MCP + Claude Code",
    impact: "1–2 day handoff",
    title: "Direct design-to-code",
    description:
      "From UI layout to production—Claude Code + Figma MCP turns Figma designs into semantic HTML, React.js / Next.js components, and backend-ready WordPress + ACF Pro templates.",
    tools: ["Figma MCP", "Claude Code", "React · Next · WP"],
  },
  {
    num: "03",
    label: "Antigravity IDE + MCP",
    impact: "Faster QA & release",
    title: "Multi-file build & checks",
    description:
      "Guided by AGENTS.md, SKILL.md, and standard.md rules, Antigravity IDE follows my architecture and UI standards while running refactoring, TypeScript fixes, and browser checks.",
    tools: ["Antigravity IDE", "MCP Tools", "AGENTS.md & Rules"],
  },
] as const;

const OWNERSHIP_PILLARS = [
  "Component Architecture",
  "Design Decisions",
  "Accessibility",
  "Final Code Quality",
] as const;

const AiCanvas = () => {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".ai-header-reveal",
        { y: 20, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          ease: "power3.out",
          clearProps: "transform",
          scrollTrigger: {
            trigger: el,
            start: "top 80%",
            once: true,
          },
        }
      );

      gsap.fromTo(
        ".ai-canvas-card",
        { y: 20, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.55,
          stagger: 0.07,
          ease: "power3.out",
          clearProps: "transform",
          scrollTrigger: {
            trigger: el,
            start: "top 76%",
            once: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="ai-canvas"
      aria-labelledby="ai-workflow-heading"
      className="bg-white text-[#0c0c0c] border-t border-black/10 py-20 md:py-28"
    >
      <div className="w-full px-5 md:px-8 max-w-[1800px] mx-auto">
        {/* Editorial Header */}
        <div className="ai-header-reveal grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-end pb-8 mb-10 md:mb-14 border-b border-black/10">
          <div className="lg:col-span-7">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-none border border-black/45 text-[10px] font-medium uppercase tracking-[0.06em] leading-none text-[#0c0c0c] mb-4">
              <span className="w-1.5 h-1.5 rounded-full bg-[#ff4d1c]" aria-hidden="true" />
              <span>AI &amp; MCP Workflow</span>
            </span>
            <h2
              id="ai-workflow-heading"
              className="text-4xl sm:text-5xl md:text-[56px] font-semibold tracking-[-0.04em] leading-[1.03] text-[#0c0c0c]"
            >
              AI in my workflow.{" "}
              <span className="text-[#737373]">Faster drafts, human-owned code.</span>
            </h2>
          </div>

          <div className="lg:col-span-5">
            <p className="text-sm sm:text-[15px] text-[#525252] leading-relaxed">
              MCP (Model Context Protocol) connects AI directly to my live Figma
              files, codebase, and browser—eliminating manual copy-pasting and
              cutting delivery timelines while I own every architecture and UI
              decision.
            </p>
          </div>
        </div>

        {/* 3 Aligned Workflow Stages */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {WORKFLOW_CASES.map((item) => (
            <div
              key={item.num}
              className="ai-canvas-card rounded-none border border-black/10 bg-[#faf9f6] p-6 sm:p-7 flex flex-col justify-between transition-colors hover:border-black/25"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <span className="text-[11px] font-mono font-semibold text-[#d9380b]">
                    {item.num} · {item.impact}
                  </span>
                  <span className="text-[10px] font-mono uppercase tracking-[0.06em] text-[#525252]">
                    {item.label}
                  </span>
                </div>
                <h3 className="text-lg sm:text-xl font-semibold tracking-[-0.02em] text-[#0c0c0c]">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm text-[#525252] leading-relaxed">
                  {item.description}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-black/10 flex flex-wrap gap-2">
                {item.tools.map((tool) => (
                  <span
                    key={tool}
                    className="px-2.5 py-1 rounded-none border border-black/45 text-[10px] font-medium uppercase tracking-[0.06em] leading-none text-[#0c0c0c]"
                  >
                    {tool}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Human Responsibility Strip */}
        <div className="ai-canvas-card mt-5 rounded-none border border-black/10 bg-[#faf9f6] px-6 py-4 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center gap-2.5 text-xs sm:text-sm font-medium text-[#0c0c0c]">
            <span className="w-2 h-2 rounded-full bg-[#ff4d1c] shrink-0" aria-hidden="true" />
            <span>Owned and verified manually before every release:</span>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            {OWNERSHIP_PILLARS.map((pillar) => (
              <span
                key={pillar}
                className="px-3 py-1 rounded-none border border-black/45 text-[10px] font-medium uppercase tracking-[0.06em] leading-none text-[#0c0c0c]"
              >
                {pillar}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AiCanvas;
