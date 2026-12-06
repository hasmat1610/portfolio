"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";

gsap.registerPlugin(ScrollTrigger);

const UI_TABS = ["Header", "Hero", "Cards"] as const;
const PR_STEPS = ["Design", "Code", "Ship", "Approved"] as const;

const AI_STACK_CARDS = [
  {
    name: "Google Antigravity",
    role: "Agentic IDE",
    icon: "/images/ai/antigravity.svg",
    detail:
      "Agentic workspace for multi-file React/Next.js builds, refactoring, and live browser verification.",
  },
  {
    name: "Claude (Claude Code)",
    role: "Architecture",
    icon: "/images/ai/claude.svg",
    detail:
      "Component architecture, TypeScript/UI logic, accessibility checks, and code review.",
  },
  {
    name: "ChatGPT",
    role: "Ideation",
    icon: "/images/ai/openai.svg",
    detail:
      "Fast UX copy exploration, layout ideation, and quick problem-solving.",
  },
  {
    name: "MCP (Model Context Protocol)",
    role: "Live Context",
    icon: null,
    detail:
      "Connecting agents directly to Figma specs, live browser state, and documentation so code matches design tokens instead of guesswork.",
  },
] as const;

const AiCanvas = () => {
  const sectionRef = useRef<HTMLElement>(null);

  // Card 01: Interactive UI tab cycle
  const [activeTab, setActiveTab] = useState(0);

  // Card 02: Independent WordPress toggle state
  const [wpToggled, setWpToggled] = useState(false);

  // Card 03: Animated PR pipeline step
  const [prStep, setPrStep] = useState(3);

  // Card 04: Hold-to-ship state
  const [holdProgress, setHoldProgress] = useState(0);
  const [isHolding, setIsHolding] = useState(false);
  const [shipped, setShipped] = useState(false);
  const holdTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const resetTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const tabTimer = setInterval(() => {
      setActiveTab((prev) => (prev + 1) % UI_TABS.length);
    }, 1800);

    const prTimer = setInterval(() => {
      setPrStep((prev) => (prev + 1) % PR_STEPS.length);
    }, 1500);

    return () => {
      clearInterval(tabTimer);
      clearInterval(prTimer);
    };
  }, []);

  // GSAP scroll-triggered staggered entrance for cards
  useEffect(() => {
    const sectionEl = sectionRef.current;
    if (!sectionEl) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".ai-canvas-card",
        { opacity: 0, y: 28 },
        {
          opacity: 1,
          y: 0,
          duration: 0.65,
          stagger: 0.1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionEl,
            start: "top 75%",
            once: true,
          },
        }
      );

      gsap.fromTo(
        ".ai-float-badge",
        { y: -3 },
        {
          y: 3,
          duration: 2.2,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
          stagger: 0.35,
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleHoldStart = () => {
    if (holdTimerRef.current) clearTimeout(holdTimerRef.current);
    if (resetTimerRef.current) clearTimeout(resetTimerRef.current);
    setIsHolding(true);
    setShipped(false);
    setHoldProgress(100);
    holdTimerRef.current = setTimeout(() => {
      setShipped(true);
    }, 520);
  };

  const handleHoldEnd = () => {
    if (holdTimerRef.current) clearTimeout(holdTimerRef.current);
    if (resetTimerRef.current) clearTimeout(resetTimerRef.current);
    setIsHolding(false);
    setHoldProgress(0);
    resetTimerRef.current = setTimeout(() => setShipped(false), 1200);
  };

  useEffect(() => {
    return () => {
      if (holdTimerRef.current) clearTimeout(holdTimerRef.current);
      if (resetTimerRef.current) clearTimeout(resetTimerRef.current);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="ai-canvas"
      className="bg-white text-[#111111] border-t border-black/10 py-20 md:py-28"
    >
      <div className="w-full px-5 md:px-8 max-w-[1800px] mx-auto">
        {/* Top Editorial Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-start mb-12 md:mb-16">
          <div className="lg:col-span-7">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-black/30 text-[10px] font-medium tracking-[0.06em] uppercase text-[#0c0c0c] mb-4">
              <span className="w-1.5 h-1.5 rounded-full bg-[#ff4d1c]" aria-hidden="true" />
              <span>AI &amp; MCP Workflow</span>
            </span>
            <h2 className="text-4xl sm:text-5xl md:text-[56px] font-bold tracking-[-0.04em] leading-[1.03]">
              <span className="block text-[#111111]">Using AI to improve</span>
              <span className="block text-[#999999]">my development workflow.</span>
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-sm sm:text-[15px] text-[#525252] leading-relaxed">
              I use tools like{" "}
              <span className="font-semibold text-[#111111]">
                Claude, ChatGPT, Google Antigravity &amp; Figma MCP
              </span>{" "}
              to explore ideas, speed up development, and handle repetitive tasks.
              I remain responsible for component architecture, code quality,
              accessibility, and the final user experience.
            </p>
          </div>
        </div>

        {/* 2x2 Interactive Showcase Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Card 01: UI & Design Systems (iPhone-style Interactive Frame) */}
          <div className="ai-canvas-card group rounded-2xl border border-black/10 bg-[#faf9f6] p-3 flex flex-col transition-all duration-300 hover:border-black/20 hover:shadow-[0_18px_40px_-20px_rgba(0,0,0,0.14)]">
            <div className="relative rounded-xl bg-white border border-black/5 h-[270px] sm:h-[300px] flex items-center justify-center overflow-hidden p-4">
              <span className="ai-float-badge absolute top-4 left-4 px-3 py-1 rounded-full border border-black/25 bg-white text-[10px] font-medium uppercase tracking-[0.04em] text-[#0c0c0c] z-10">
                Next.js / Tailwind
              </span>

              {/* iPhone-style Frame */}
              <div className="relative w-[178px] h-[235px] rounded-[26px] border-[3px] border-[#e8e8e6] bg-white shadow-[0_18px_40px_-14px_rgba(0,0,0,0.16)] p-3 flex flex-col justify-between transition-transform duration-300 group-hover:-translate-y-1">
                {/* Status Bar */}
                <div className="flex items-center justify-between text-[9px] font-bold text-[#111111] px-1">
                  <span>9:41</span>
                  <span className="w-4 h-2 rounded-[2px] border border-[#111111] inline-flex items-center p-[1px]">
                    <span className="w-full h-full bg-[#111111] rounded-[1px]" />
                  </span>
                </div>

                {/* Screen Content */}
                <div className="px-1">
                  <div className="flex items-center justify-between">
                    <span className="text-base font-bold tracking-tight text-[#111111]">
                      Saved
                    </span>
                    <span className="text-[9px] font-medium text-black/40">
                      Components
                    </span>
                  </div>
                  <div className="text-[9px] text-black/45 mb-2">
                    {activeTab + 1} active · {UI_TABS[activeTab]}
                  </div>
                  <div className="grid grid-cols-2 gap-1.5">
                    <div className="h-12 rounded-lg bg-[#f4f3ef] border border-black/5 flex items-center justify-center text-[9px] font-semibold text-[#111111]">
                      {UI_TABS[activeTab]}
                    </div>
                    <div className="h-12 rounded-lg bg-[#faf9f6] border border-black/5 flex items-center justify-center text-[9px] text-black/40">
                      99 Score
                    </div>
                  </div>
                </div>

                {/* Bottom Glass Tab Bar + Animated Tap */}
                <div className="relative rounded-full border border-black/10 bg-[#faf9f6]/90 backdrop-blur-sm px-2 py-1.5 grid grid-cols-3 gap-1">
                  {UI_TABS.map((label, idx) => {
                    const isSelected = idx === activeTab;
                    return (
                      <button
                        key={label}
                        type="button"
                        onClick={() => setActiveTab(idx)}
                        className={`rounded-full py-1 text-[8px] font-semibold transition-all duration-300 cursor-pointer ${
                          isSelected
                            ? "bg-[#111111] text-white shadow-sm"
                            : "text-black/55 hover:text-[#111111]"
                        }`}
                      >
                        {label}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
            <div className="px-3 pt-4 pb-2 flex items-start justify-between gap-4">
              <div>
                <h3 className="text-base font-bold tracking-tight text-[#111111]">
                  Clean UI in React &amp; Next.js.
                </h3>
                <p className="mt-1 text-xs sm:text-sm text-[#525252]">
                  Responsive layouts, design tokens, and accessible components tested
                  on real phones and desktops before launch.
                </p>
              </div>
              <span className="text-xs font-mono text-black/35 shrink-0">01</span>
            </div>
          </div>

          {/* Card 02: WordPress & CMS Craft (Interactive Toggle) */}
          <div className="ai-canvas-card group rounded-2xl border border-black/10 bg-[#faf9f6] p-3 flex flex-col transition-all duration-300 hover:border-black/20 hover:shadow-[0_18px_40px_-20px_rgba(0,0,0,0.14)]">
            <div className="relative rounded-xl bg-white border border-black/5 h-[270px] sm:h-[300px] flex flex-col items-center justify-center overflow-hidden p-6">
              <span className="ai-float-badge absolute top-4 left-4 px-3 py-1 rounded-full border border-black/25 bg-white text-[10px] font-medium uppercase tracking-[0.04em] text-[#0c0c0c]">
                {wpToggled ? "Headless WP" : "WordPress & ACF"}
              </span>

              <div className="text-center font-bold tracking-[-0.04em] leading-[1.12] text-2xl sm:text-3xl text-[#111111]">
                <div>
                  Every{" "}
                  <span className="ai-float-badge inline-block px-2.5 py-0.5 rounded-lg bg-[#0c0c0c] text-white text-sm align-middle">
                    {wpToggled ? "headless" : "block"}
                  </span>{" "}
                  layout
                </div>
                <div className="mt-1.5 flex items-center justify-center gap-2">
                  <span>here</span>
                  {/* Interactive Pill Toggle Switch */}
                  <button
                    type="button"
                    aria-pressed={wpToggled}
                    aria-label="Toggle custom WordPress build"
                    onClick={() => setWpToggled((prev) => !prev)}
                    className={`inline-flex items-center w-12 h-7 rounded-full p-1 transition-colors duration-300 cursor-pointer shadow-inner ${
                      wpToggled ? "bg-[#ff4d1c]" : "bg-[#e5e5e3]"
                    }`}
                  >
                    <span
                      className={`w-5 h-5 rounded-full bg-white shadow transition-transform duration-300 ${
                        wpToggled ? "translate-x-5" : "translate-x-0"
                      }`}
                    />
                  </button>
                  <span>is</span>
                </div>
                <div className="mt-1.5">
                  {wpToggled ? "99" : "custom"}{" "}
                  <span
                    className={`ai-float-badge inline-block px-2.5 py-0.5 rounded-lg text-white text-sm align-middle transition-colors duration-300 ${
                      wpToggled ? "bg-[#16a34a]" : "bg-[#ff4d1c]"
                    }`}
                  >
                    {wpToggled ? "score" : "fast"}
                  </span>
                </div>
              </div>

              <div className="mt-6 text-[10px] font-mono tracking-wider text-black/40">
                {wpToggled
                  ? "headless wp · wpgraphql · next.js · 99 pagespeed"
                  : "gutenberg · elementor · acf pro · wp rocket"}
              </div>
            </div>
            <div className="px-3 pt-4 pb-2 flex items-start justify-between gap-4">
              <div>
                <h3 className="text-base font-bold tracking-tight text-[#111111]">
                  Custom WordPress ecosystems.
                </h3>
                <p className="mt-1 text-xs sm:text-sm text-[#525252]">
                  Gutenberg, Elementor, ACF Pro, and WooCommerce builds tuned for
                  clean SEO, WebP speed, and easy editing.
                </p>
              </div>
              <span className="text-xs font-mono text-black/35 shrink-0">02</span>
            </div>
          </div>

          {/* Card 03: From Frame to Merged PR */}
          <div className="ai-canvas-card group rounded-2xl border border-black/10 bg-[#faf9f6] p-3 flex flex-col transition-all duration-300 hover:border-black/20 hover:shadow-[0_18px_40px_-20px_rgba(0,0,0,0.14)]">
            <div className="relative rounded-xl bg-white border border-black/5 h-[260px] sm:h-[290px] flex flex-col items-center justify-center overflow-hidden p-5">
              <span className="ai-float-badge absolute top-4 left-4 px-3 py-1 rounded-full border border-black/25 bg-white text-[10px] font-medium uppercase tracking-[0.04em] text-[#0c0c0c]">
                React · Git
              </span>

              {/* Pull Request Card */}
              <div className="relative w-full max-w-[300px] rounded-xl border border-black/10 bg-white shadow-[0_12px_30px_-10px_rgba(0,0,0,0.12)] p-4 transition-transform duration-300 group-hover:-translate-y-1">
                <div className="flex items-center justify-between border-b border-black/5 pb-2 mb-2.5">
                  <div className="flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-black/15" />
                    <span className="w-2 h-2 rounded-full bg-black/15" />
                    <span className="w-2 h-2 rounded-full bg-black/15" />
                  </div>
                  <span className="text-[10px] font-mono text-black/45">
                    Pull request #482
                  </span>
                </div>
                <div className="text-xs font-bold text-[#111111]">
                  feat(ui): hero &amp; motion{" "}
                  <span className="font-normal text-black/40">#482</span>
                </div>
                <div className="mt-1.5 flex items-center gap-1.5 text-[10px] text-black/55">
                  <span className="px-1.5 py-0.5 rounded-full bg-[#111111] text-white font-bold text-[8px]">
                    HP
                  </span>
                  <span>Approved · ready to merge</span>
                </div>
                <div className="mt-3 space-y-1.5 text-[11px] text-[#111111]/80">
                  <div className="flex items-center gap-2">
                    <span className="text-[#16a34a] font-bold">✓</span>
                    <span>Build &amp; TypeScript</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-[#16a34a] font-bold">✓</span>
                    <span>Visual &amp; responsive</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-[#16a34a] font-bold">✓</span>
                    <span>Accessibility &amp; SEO</span>
                  </div>
                </div>
                <span
                  className={`absolute -bottom-2 -right-2 -rotate-6 px-3.5 py-1.5 rounded-full bg-[#22c55e] text-white text-xs font-bold shadow-md transition-transform duration-300 ${
                    prStep === 3 ? "scale-105" : "scale-95 opacity-80"
                  }`}
                >
                  ✓ Approved
                </span>
              </div>

              {/* Animated Pipeline Stepper */}
              <div className="mt-4 flex items-center gap-1.5 text-[10px] font-medium">
                {PR_STEPS.map((label, idx) => {
                  const isActive = idx === prStep;
                  return (
                    <span
                      key={label}
                      className={`px-2.5 py-1 rounded-full border transition-all duration-300 ${
                        isActive
                          ? "border-[#2563eb] bg-[#2563eb] text-white font-semibold scale-105"
                          : "border-black/10 bg-white text-[#111111]"
                      }`}
                    >
                      {label}
                    </span>
                  );
                })}
              </div>
            </div>
            <div className="px-3 pt-4 pb-2 flex items-start justify-between gap-4">
              <div>
                <h3 className="text-base font-bold tracking-tight text-[#111111]">
                  From Figma to production code.
                </h3>
                <p className="mt-1 text-xs sm:text-sm text-[#525252]">
                  I build reusable UI sections from Figma specs, verify responsive
                  states, and open clean, review-ready pull requests.
                </p>
              </div>
              <span className="text-xs font-mono text-black/35 shrink-0">03</span>
            </div>
          </div>

          {/* Card 04: Interactive Hold-to-Ship Motion */}
          <div className="ai-canvas-card group rounded-2xl border border-black/10 bg-[#faf9f6] p-3 flex flex-col transition-all duration-300 hover:border-black/20 hover:shadow-[0_18px_40px_-20px_rgba(0,0,0,0.14)]">
            <div
              className="relative rounded-xl bg-white border border-black/5 h-[260px] sm:h-[290px] flex flex-col items-center justify-center overflow-hidden p-6"
              style={{
                backgroundImage:
                  "radial-gradient(rgba(0,0,0,0.12) 1px, transparent 1px)",
                backgroundSize: "18px 18px",
              }}
            >
              <span className="ai-float-badge absolute top-4 left-4 px-3 py-1 rounded-full border border-black/25 bg-white text-[10px] font-medium uppercase tracking-[0.04em] text-[#0c0c0c]">
                Motion
              </span>

              <div className="relative flex items-center justify-center">
                {isHolding && (
                  <span className="absolute -inset-4 rounded-full border border-[#ff4d1c]/40 animate-ping" />
                )}
                <button
                  type="button"
                  onMouseDown={handleHoldStart}
                  onMouseUp={handleHoldEnd}
                  onMouseLeave={handleHoldEnd}
                  onTouchStart={handleHoldStart}
                  onTouchEnd={handleHoldEnd}
                  onKeyDown={(e) => {
                    if ((e.key === " " || e.key === "Enter") && !e.repeat) {
                      e.preventDefault();
                      handleHoldStart();
                    }
                  }}
                  onKeyUp={(e) => {
                    if (e.key === " " || e.key === "Enter") {
                      e.preventDefault();
                      handleHoldEnd();
                    }
                  }}
                  className={`relative overflow-hidden px-7 py-3.5 rounded-[6px] bg-[#0c0c0c] text-white text-sm font-medium shadow-[0_14px_30px_-8px_rgba(0,0,0,0.4)] cursor-pointer transition-transform duration-200 select-none ${
                    isHolding ? "scale-95" : "hover:scale-[1.03]"
                  }`}
                >
                  <span
                    className="absolute inset-y-0 left-0 bg-[#ff4d1c] transition-all duration-500 ease-out"
                    style={{ width: `${holdProgress}%` }}
                  />
                  <span className="relative z-10 inline-flex items-center gap-2">
                    <span>{shipped ? "✓ Shipped!" : "↑ Hold to ship"}</span>
                  </span>
                </button>
              </div>

              <span className="absolute bottom-4 text-[10px] font-mono text-black/45">
                press &amp; hold, the interface answers
              </span>
            </div>
            <div className="px-3 pt-4 pb-2 flex items-start justify-between gap-4">
              <div>
                <h3 className="text-base font-bold tracking-tight text-[#111111]">
                  Adding motion where it improves the experience.
                </h3>
                <p className="mt-1 text-xs sm:text-sm text-[#525252]">
                  I use GSAP and Framer Motion to create smooth transitions, scroll
                  effects, and interactive elements without hurting usability or
                  performance.
                </p>
              </div>
              <span className="text-xs font-mono text-black/35 shrink-0">04</span>
            </div>
          </div>
        </div>

        {/* Bottom 3-Column AI Principles */}
        <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Principle 1 */}
          <div className="ai-canvas-card group rounded-2xl border border-black/10 bg-[#f5f4f0] p-6 flex flex-col justify-between">
            <div className="h-[130px] flex flex-col items-center justify-center">
              <div className="relative w-full max-w-[230px]">
                <span className="ai-float-badge absolute -top-7 right-0 rotate-3 px-2.5 py-0.5 rounded-full bg-[#ff4d1c] text-white text-[10px] font-bold shadow-sm">
                  not past here
                </span>
                <div className="h-7 w-full rounded-full border-2 border-[#0c0c0c] overflow-hidden flex bg-white">
                  <div className="w-[62%] h-full bg-[#0c0c0c] transition-all duration-500 group-hover:w-[70%]" />
                  <div
                    className="flex-1 h-full opacity-35"
                    style={{
                      backgroundImage:
                        "repeating-linear-gradient(45deg, #ff4d1c 0, #ff4d1c 3px, transparent 3px, transparent 7px)",
                    }}
                  />
                </div>
                <div className="mt-2 flex items-center justify-between text-[9px] font-mono text-black/50">
                  <span>context window</span>
                  <span className="text-[#ff4d1c]">verify output</span>
                </div>
                <div className="mt-2.5 flex flex-wrap justify-center gap-1.5 text-[9px] font-mono">
                  {["Claude Code", "Antigravity IDE", "ChatGPT", "Lovable.dev", "Cursor"].map((tag) => (
                    <span
                      key={tag}
                      className="px-2 py-0.5 rounded border border-black/10 bg-white text-[#111111]"
                    >
                      · {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
            <div className="mt-5">
              <span className="inline-block px-3 py-1 rounded-full border border-black/25 bg-white text-[10px] font-medium uppercase tracking-[0.04em] text-[#0c0c0c]">
                Workflow Limits
              </span>
              <h3 className="mt-3 text-base font-bold tracking-tight text-[#111111]">
                Knowing where AI helps.
              </h3>
              <p className="mt-1 text-xs sm:text-sm text-[#525252] leading-relaxed">
                I use AI for scaffolding and quick iterations, then manually verify
                layout spacing, edge cases, and keyboard accessibility.
              </p>
            </div>
          </div>

          {/* Principle 2 */}
          <div className="ai-canvas-card group rounded-2xl border border-black/10 bg-[#f5f4f0] p-6 flex flex-col justify-between">
            <div className="h-[130px] flex flex-col items-center justify-center">
              <div className="relative flex items-center justify-center gap-3">
                <div className="flex flex-col gap-1.5 text-[10px] font-semibold">
                  <span className="px-2.5 py-1 rounded-full border border-[#111111] bg-white transition-transform duration-300 group-hover:-translate-x-1">
                    Figma
                  </span>
                  <span className="px-2.5 py-1 rounded-full border border-[#111111] bg-white transition-transform duration-300 group-hover:-translate-x-1.5">
                    React
                  </span>
                  <span className="px-2.5 py-1 rounded-full border border-[#111111] bg-white transition-transform duration-300 group-hover:-translate-x-1">
                    WordPress
                  </span>
                </div>
                <div className="w-12 h-12 rounded-full bg-[#0c0c0c] text-white flex items-center justify-center text-xs font-bold shadow-md transition-transform duration-300 group-hover:scale-110">
                  hub
                </div>
                <div className="flex flex-col gap-1.5 items-start">
                  <span className="ai-float-badge -rotate-2 px-2.5 py-1 rounded-full border border-[#16a34a] bg-[#16a34a] text-white text-[10px] font-bold">
                    pixel-checked ✓
                  </span>
                  <span className="px-2.5 py-1 rounded-full border border-[#111111] bg-white text-[10px] font-semibold">
                    production
                  </span>
                </div>
              </div>
            </div>
            <div className="mt-5">
              <span className="inline-block px-3 py-1 rounded-full border border-black/25 bg-white text-[10px] font-medium uppercase tracking-[0.04em] text-[#0c0c0c]">
                Code Ownership
              </span>
              <h3 className="mt-3 text-base font-bold tracking-tight text-[#111111]">
                Human review before shipping.
              </h3>
              <p className="mt-1 text-xs sm:text-sm text-[#525252] leading-relaxed">
                AI can draft boilerplate, but I own the component structure, CSS
                consistency, and every line committed to the repo.
              </p>
            </div>
          </div>

          {/* Principle 3 */}
          <div className="ai-canvas-card group rounded-2xl border border-black/10 bg-[#f5f4f0] p-6 flex flex-col justify-between">
            <div className="h-[130px] flex flex-col items-center justify-center">
              <div className="relative w-full max-w-[200px] flex flex-col items-center">
                <span className="ai-float-badge self-end -rotate-3 px-3 py-1 rounded-full bg-[#16a34a] border border-[#16a34a] text-white text-[11px] font-bold mb-2 shadow-sm transition-transform duration-300 group-hover:-translate-y-1">
                  ✓ crafted
                </span>
                <div className="w-full flex items-center justify-between">
                  <span className="w-0.5 h-6 bg-[#111111]" />
                  <span className="flex-1 h-0.5 bg-[#111111]" />
                  <span className="w-0.5 h-6 bg-[#111111]" />
                </div>
                <span className="mt-2 rotate-2 px-3 py-1 rounded-full bg-white border border-black/15 text-[11px] font-medium text-black/45 transition-transform duration-300 group-hover:translate-y-1">
                  × looks AI-made
                </span>
              </div>
            </div>
            <div className="mt-5">
              <span className="inline-block px-3 py-1 rounded-full border border-black/25 bg-white text-[10px] font-medium uppercase tracking-[0.04em] text-[#0c0c0c]">
                UI Standards
              </span>
              <h3 className="mt-3 text-base font-bold tracking-tight text-[#111111]">
                Consistent quality standards.
              </h3>
              <p className="mt-1 text-xs sm:text-sm text-[#525252] leading-relaxed">
                Faster iteration never replaces clean spacing, readable typography,
                responsive breakpoints, or cross-browser testing.
              </p>
            </div>
          </div>
        </div>

        {/* Bottom 4-Column AI Tools & MCP Workflow */}
        <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {AI_STACK_CARDS.map((tool) => (
            <div
              key={tool.name}
              className="ai-canvas-card group rounded-2xl border border-black/10 bg-[#faf9f6] p-5 flex flex-col justify-between transition-all duration-300 hover:border-black/20 hover:shadow-[0_14px_30px_-18px_rgba(0,0,0,0.16)]"
            >
              <div className="flex items-center justify-between gap-3">
                <div className="w-10 h-10 rounded-xl border border-black/10 bg-white flex items-center justify-center p-2 shadow-xs">
                  {tool.icon ? (
                    <Image
                      src={tool.icon}
                      alt={tool.name}
                      width={24}
                      height={24}
                      className="w-6 h-6 object-contain"
                    />
                  ) : (
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      className="w-5 h-5 text-[#111111]"
                      aria-hidden="true"
                    >
                      <circle cx="6" cy="7" r="2.5" stroke="currentColor" strokeWidth="1.8" />
                      <circle cx="18" cy="7" r="2.5" stroke="currentColor" strokeWidth="1.8" />
                      <circle cx="12" cy="17" r="2.5" stroke="currentColor" strokeWidth="1.8" />
                      <path
                        d="M8.2 8.2L10.8 14.8M15.8 8.2L13.2 14.8M8.5 7H15.5"
                        stroke="currentColor"
                        strokeWidth="1.7"
                        strokeLinecap="round"
                      />
                    </svg>
                  )}
                </div>
                <span className="px-2.5 py-0.5 rounded-full border border-black/15 bg-white text-[10px] font-mono font-semibold text-[#111111]">
                  {tool.role}
                </span>
              </div>

              <div className="mt-4">
                <h3 className="text-sm sm:text-base font-bold tracking-tight text-[#111111]">
                  {tool.name}
                </h3>
                <p className="mt-1 text-xs text-[#525252] leading-relaxed">
                  {tool.detail}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AiCanvas;
