"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useRef, useState } from "react";
import { PortraitParticles } from "./portrait-particles";

gsap.registerPlugin(ScrollTrigger);

const JOURNEY_STEPS = [
  {
    tabLabel: "01 · Craft First",
    portrait: "/images/home/about-me/about-portrait-smile.webp",
    alt: "Hasmat Patel smiling",
    text: (
      <>
        I started in 2018 hand-coding responsive layouts from scratch—no bloated
        templates, no shortcuts. That obsession with{" "}
        <span className="text-[#111111] font-semibold">
          semantic HTML, clean CSS, and pixel accuracy
        </span>{" "}
        still shapes every interface I ship today.
      </>
    ),
  },
  {
    tabLabel: "02 · WordPress",
    portrait: "/images/home/about-me/about-portrait-curious.webp",
    alt: "Hasmat Patel curious expression",
    text: (
      <>
        I build{" "}
        <span className="text-[#111111] font-semibold">
          custom WordPress themes, Gutenberg blocks, and ACF Pro
        </span>{" "}
        systems that clients can actually manage—fast, SEO-clean, and engineered
        without heavy plugin bloat.
      </>
    ),
  },
  {
    tabLabel: "03 · React & Next.js",
    portrait: "/images/home/about-me/about-portrait-excited.webp",
    alt: "Hasmat Patel excited expression",
    text: (
      <>
        In{" "}
        <span className="text-[#111111] font-semibold">
          React.js, Next.js, and TypeScript
        </span>
        , I turn complex SaaS workflows into calm, intuitive interfaces—built on
        modular components and{" "}
        <span className="text-[#d9380b] font-semibold">90+ PageSpeed</span>{" "}
        performance.
      </>
    ),
  },
  {
    tabLabel: "04 · Delivery",
    portrait: "/images/home/about-me/about-portrait-wink.webp",
    alt: "Hasmat Patel winking",
    text: (
      <>
        I pair{" "}
        <span className="text-[#111111] font-semibold">
          Figma MCP, Claude Code, and Antigravity IDE
        </span>{" "}
        with strict coding rules to cut handoff time to{" "}
        <span className="text-[#d9380b] font-semibold">1–2 days</span>—while I
        personally own every layout detail, WCAG 2.2 check, and line of code.
      </>
    ),
  },
] as const;

const PORTRAIT_ITEMS = JOURNEY_STEPS.map((s) => ({
  src: s.portrait,
  alt: s.alt,
}));

const AboutMe = () => {
  const [activeStep, setActiveStep] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);
  const stepContentRef = useRef<HTMLDivElement>(null);
  const pinTriggerRef = useRef<ScrollTrigger | null>(null);

  // Entrance reveal + sticky scroll-driven tab & face reaction switching
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".about-reveal",
        { y: 22, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.65,
          stagger: 0.08,
          ease: "power3.out",
          clearProps: "transform",
          scrollTrigger: {
            trigger: el,
            start: "top 80%",
            once: true,
          },
        }
      );

      pinTriggerRef.current = ScrollTrigger.create({
        trigger: el,
        start: "top top",
        end: "+=140%",
        pin: true,
        anticipatePin: 1,
        onUpdate: (self) => {
          const next = Math.min(
            JOURNEY_STEPS.length - 1,
            Math.floor(self.progress * JOURNEY_STEPS.length)
          );
          setActiveStep((prev) => (prev === next ? prev : next));
        },
      });
    }, sectionRef);

    return () => {
      pinTriggerRef.current = null;
      ctx.revert();
    };
  }, []);

  // Subtle blur-to-clear transition when switching journey steps
  useEffect(() => {
    if (!stepContentRef.current) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    gsap.fromTo(
      stepContentRef.current,
      { opacity: 0, y: 8, filter: "blur(3px)" },
      {
        opacity: 1,
        y: 0,
        filter: "blur(0px)",
        duration: 0.44,
        ease: "power2.out",
        clearProps: "transform,filter",
      }
    );
  }, [activeStep]);

  const handleTabClick = (idx: number) => {
    setActiveStep(idx);
    const trigger = pinTriggerRef.current;
    if (trigger) {
      const targetProgress = (idx + 0.5) / JOURNEY_STEPS.length;
      const targetY =
        trigger.start + (trigger.end - trigger.start) * targetProgress;
      window.scrollTo({ top: targetY, behavior: "smooth" });
    }
  };

  const current = JOURNEY_STEPS[activeStep];

  return (
    <section
      ref={sectionRef}
      id="about"
      aria-labelledby="about-heading"
      className="relative overflow-hidden bg-white text-[#1f1f1f] border-t border-black/10 min-h-[100svh] flex flex-col justify-center pt-24 pb-10 md:pt-28 md:pb-12"
    >
      {/* Subtle 2% Opacity Watermark Name Flanking Portrait */}
      <div
        aria-hidden="true"
        className="pointer-events-none select-none hidden md:grid grid-cols-2 items-center gap-[230px] lg:gap-[260px] w-full max-w-[1800px] px-4 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
      >
        <span className="text-right text-[clamp(4rem,9.5vw,8rem)] font-bold tracking-[-0.05em] leading-none text-[#111111] opacity-[0.02]">
          Hasmat
        </span>
        <span className="text-left text-[clamp(4rem,9.5vw,8rem)] font-bold tracking-[-0.05em] leading-none text-[#111111] opacity-[0.02]">
          Patel
        </span>
      </div>

      <div className="relative z-10 w-full max-w-3xl mx-auto px-5 md:px-8 flex flex-col items-center text-center">
        {/* Centered Two-Tone Headline */}
        <h2
          id="about-heading"
          className="about-reveal text-3xl sm:text-5xl md:text-[52px] font-bold tracking-[-0.04em] leading-[1.05]"
        >
          <span className="block text-[#111111]">Senior Frontend Developer.</span>
          <span className="block text-[#737373]">8+ years building for the web.</span>
        </h2>

        {/* Centered Three.js Particle Stipple Portrait */}
        <div
          className="about-reveal mt-5 md:mt-6 relative w-[155px] h-[182px] sm:w-[180px] sm:h-[210px] bg-white flex items-center justify-center overflow-hidden"
          style={{
            maskImage: "linear-gradient(to bottom, black 78%, transparent 100%)",
            WebkitMaskImage:
              "linear-gradient(to bottom, black 78%, transparent 100%)",
          }}
        >
          <PortraitParticles
            portraits={PORTRAIT_ITEMS}
            activeStep={activeStep}
          />
        </div>

        {/* Interactive Journey Step Tabs */}
        <div
          className="about-reveal mt-5 flex flex-wrap items-center justify-center gap-2"
          role="tablist"
          aria-label="Career journey and approach"
        >
          {JOURNEY_STEPS.map((step, idx) => {
            const isActive = idx === activeStep;
            return (
              <button
                key={step.tabLabel}
                id={`about-tab-${idx}`}
                type="button"
                role="tab"
                aria-selected={isActive}
                aria-controls="about-tabpanel"
                onClick={() => handleTabClick(idx)}
                className={`px-3 py-1.5 rounded-none text-xs font-medium transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#ff4d1c] ${
                  isActive
                    ? "bg-[#0c0c0c] text-white"
                    : "bg-[#f2f1ed] text-[#0c0c0c]/75 hover:text-[#0c0c0c] hover:bg-[#e7e5df]"
                }`}
              >
                {step.tabLabel}
              </button>
            );
          })}
        </div>

        {/* Dynamic Journey Copy */}
        <div
          id="about-tabpanel"
          ref={stepContentRef}
          role="tabpanel"
          aria-labelledby={`about-tab-${activeStep}`}
          className="mt-4 min-h-[84px] flex flex-col items-center justify-start"
        >
          <p className="max-w-xl text-base sm:text-lg font-medium text-[#525252] leading-relaxed">
            {current.text}
          </p>
        </div>
      </div>
    </section>
  );
};

export default AboutMe;
