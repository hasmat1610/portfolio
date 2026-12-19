"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight, Check } from "lucide-react";
import Image from "next/image";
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
    icons: [{ src: "/images/ai/openai.svg", alt: "OpenAI ChatGPT" }],
    preview: {
      kind: "flow" as const,
      steps: ["Brief", "Wireframe", "Responsive Draft"],
      note: "3 layout variants explored before production build",
    },
  },
  {
    num: "02",
    label: "Figma MCP + Claude Code",
    impact: "1–2 day handoff",
    title: "Direct design-to-code",
    description:
      "From UI layout to production—Claude Code + Figma MCP turns Figma designs into semantic HTML, React.js / Next.js components, and backend-ready WordPress + ACF Pro templates.",
    tools: ["Figma MCP", "Claude Code", "React · Next · WP"],
    icons: [
      { src: "/images/home/education-skill/figma-icon.svg", alt: "Figma" },
      { src: "/images/ai/claude.svg", alt: "Claude Code" },
    ],
    preview: {
      kind: "code" as const,
      lines: [
        "figma.get_design_context(nodeId)",
        "→ HeroSection.tsx  (Tailwind + GSAP)",
        "→ acf-fields.json  (WordPress ready)",
      ],
    },
  },
  {
    num: "03",
    label: "Antigravity IDE + MCP",
    impact: "Faster QA & release",
    title: "Multi-file build & checks",
    description:
      "Guided by AGENTS.md, SKILL.md, and standard.md rules, Antigravity IDE follows my architecture and UI standards while running refactoring, TypeScript fixes, and browser checks.",
    tools: ["Antigravity IDE", "MCP Tools", "AGENTS.md & Rules"],
    icons: [
      { src: "/images/ai/antigravity.svg", alt: "Antigravity IDE" },
      { src: "/images/ai/cursor.svg", alt: "AI IDE workflows" },
    ],
    preview: {
      kind: "checks" as const,
      items: [
        "tsc --noEmit · 0 errors",
        "eslint · 0 warnings",
        "next build · static routes ok",
      ],
    },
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

                {/* Compact Editorial Visual Artifact */}
                <div
                  aria-hidden="true"
                  className="mt-5 border border-black/10 bg-white p-3.5 font-mono text-[11px] text-[#0c0c0c]"
                >
                  {item.preview.kind === "flow" && (() => {
                    const steps = item.preview.steps;
                    return (
                      <div className="space-y-2">
                        <div className="flex flex-wrap items-center gap-1.5">
                          {steps.map((step, i) => (
                            <span key={step} className="inline-flex items-center gap-1.5">
                              <span
                                className={`px-2 py-0.5 border text-[10px] ${
                                  i === steps.length - 1
                                    ? "border-[#ff4d1c] bg-[#ff4d1c]/[0.08] text-[#d9380b]"
                                    : "border-black/15 bg-[#faf9f6] text-[#0c0c0c]"
                                }`}
                              >
                                {step}
                              </span>
                              {i < steps.length - 1 && (
                                <ArrowRight className="w-3 h-3 text-black/35" />
                              )}
                            </span>
                          ))}
                        </div>
                        <div className="text-[10px] text-[#737373]">
                          {item.preview.note}
                        </div>
                      </div>
                    );
                  })()}

                  {item.preview.kind === "code" && (
                    <div className="space-y-1 text-[10.5px] leading-relaxed">
                      {item.preview.lines.map((line, i) => (
                        <div
                          key={line}
                          className={`truncate ${
                            i === 0 ? "text-[#d9380b]" : "text-[#404040]"
                          }`}
                        >
                          {line}
                        </div>
                      ))}
                    </div>
                  )}

                  {item.preview.kind === "checks" && (
                    <div className="space-y-1 text-[10.5px] leading-relaxed">
                      {item.preview.items.map((check) => (
                        <div
                          key={check}
                          className="flex items-center gap-1.5 text-[#404040]"
                        >
                          <Check className="w-3 h-3 text-[#d9380b] shrink-0" />
                          <span className="truncate">{check}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-black/10 flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap gap-2">
                  {item.tools.map((tool) => (
                    <span
                      key={tool}
                      className="px-2.5 py-1 rounded-none border border-black/45 text-[10px] font-medium uppercase tracking-[0.06em] leading-none text-[#0c0c0c]"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  {item.icons.map((icon) => (
                    <Image
                      key={icon.src}
                      src={icon.src}
                      alt={icon.alt}
                      width={20}
                      height={20}
                      className="w-5 h-5 object-contain opacity-85"
                    />
                  ))}
                </div>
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
