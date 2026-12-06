"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";

gsap.registerPlugin(ScrollTrigger);

const PORTRAIT_EMOTIONS = [
  { src: "/images/home/about-me/about-portrait.png", alt: "Hasmat Patel — focused" },
  { src: "/images/home/about-me/about-portrait-smile.png", alt: "Hasmat Patel — smiling" },
  { src: "/images/home/about-me/about-portrait-curious.png", alt: "Hasmat Patel — curious" },
  { src: "/images/home/about-me/about-portrait-wink.png", alt: "Hasmat Patel — winking" },
  { src: "/images/home/about-me/about-portrait-excited.png", alt: "Hasmat Patel — excited" },
];

const SCROLL_STEPS = [
  {
    index: "01 / WHO I AM",
    headline: "Senior Frontend Developer",
    text: (
      <>
        I&apos;m <span className="text-[#111111] font-semibold">Hasmat Patel</span>, a{" "}
        <span className="text-[#ff4d1c] font-semibold">
          Senior Frontend Developer &amp; UI Designer
        </span>{" "}
        in{" "}
        <span className="text-[#111111] font-semibold">
          Ahmedabad, Gujarat, India
        </span>
        , with <span className="text-[#111111] font-semibold">8.8+ years</span> building
        fast, responsive web apps.
      </>
    ),
  },
  {
    index: "02 / HOW I DESIGN & BUILD",
    headline: "Design-to-Code Precision",
    text: (
      <>
        Turning <span className="text-[#111111] font-semibold">Figma &amp; Sketch</span>{" "}
        designs into clean{" "}
        <span className="text-[#111111] font-semibold">React.js, Next.js &amp; WordPress</span>{" "}
        code, cutting frontend delivery time by{" "}
        <span className="text-[#ff4d1c] font-semibold">40%</span>.
      </>
    ),
  },
  {
    index: "03 / AI-POWERED WORKFLOW",
    headline: "AI-Accelerated Craft",
    text: (
      <>
        Using{" "}
        <span className="text-[#ff4d1c] font-semibold">
          Google Antigravity, Claude, ChatGPT &amp; MCP
        </span>{" "}
        to link design specs with code, prototype faster, and ship clean UI.
      </>
    ),
  },
  {
    index: "04 / MOTION & PERFORMANCE",
    headline: "60fps Interactions",
    text: (
      <>
        Building smooth scroll interactions with{" "}
        <span className="text-[#111111] font-semibold">GSAP, Framer Motion &amp; Lenis</span>{" "}
        while tuning Core Web Vitals, accessibility, and technical SEO.
      </>
    ),
  },
  {
    index: "05 / TRACK RECORD",
    headline: "Proven Impact",
    text: (
      <>
        <span className="text-[#ff4d1c] font-semibold">100+ shipped projects</span> for{" "}
        <span className="text-[#111111] font-semibold">50+ clients</span> across
        Techuz, Nyusoft &amp; Citrusbug, turning complex requirements into fast,
        usable websites.
      </>
    ),
  },
];

const AboutMe = () => {
  const [activeEmotion, setActiveEmotion] = useState(0);
  const [activeStep, setActiveStep] = useState(0);

  const sectionRef = useRef<HTMLElement>(null);
  const pinRef = useRef<HTMLDivElement>(null);
  const stepContentRef = useRef<HTMLDivElement>(null);

  // Infinite 5-emotion portrait loop
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveEmotion((prev) => (prev + 1) % PORTRAIT_EMOTIONS.length);
    }, 1800);
    return () => clearInterval(interval);
  }, []);

  // GSAP ScrollTrigger sticky pin + scroll-driven step progression
  useEffect(() => {
    const pinEl = pinRef.current;
    if (!pinEl) return;

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: pinEl,
        start: "top top",
        end: "+=2000",
        pin: true,
        scrub: true,
        anticipatePin: 1,
        onUpdate: (self) => {
          const nextStep = Math.min(
            SCROLL_STEPS.length - 1,
            Math.floor(self.progress * SCROLL_STEPS.length)
          );
          setActiveStep((prev) => (prev !== nextStep ? nextStep : prev));
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  // Animate step content when activeStep changes
  useEffect(() => {
    if (!stepContentRef.current) return;
    gsap.fromTo(
      stepContentRef.current,
      { opacity: 0, y: 12 },
      { opacity: 1, y: 0, duration: 0.35, ease: "power2.out" }
    );
  }, [activeStep]);

  const current = SCROLL_STEPS[activeStep];

  return (
    <section
      ref={sectionRef}
      id="about"
      className="about-me-section bg-white text-[#1f1f1f] border-t border-black/10"
    >
      <div
        ref={pinRef}
        className="relative overflow-hidden w-full min-h-dvh px-5 md:px-8 flex flex-col items-center justify-center py-14 md:py-20"
      >
        {/* Subtle 2% Opacity Watermark Name Flanking Portrait (Equal Left/Right Spacing) */}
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

        <div className="relative z-10 w-full max-w-3xl mx-auto flex flex-col items-center text-center">
          {/* Centered Two-Tone Headline */}
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-[-0.04em] leading-[1.05]">
            <span className="block text-[#111111]">That&apos;s me.</span>
            <span className="block text-[#999999]">Here&apos;s how I work.</span>
          </h2>

          {/* Centered Stipple Portrait — Infinite 5-Emotion Loop */}
          <div
            className="mt-8 md:mt-10 relative w-[160px] h-[188px] sm:w-[180px] sm:h-[210px] flex items-center justify-center overflow-hidden animate-portrait-float motion-reduce:animate-none transition-transform duration-500 ease-out hover:scale-[1.03]"
            style={{
              maskImage:
                "linear-gradient(to bottom, black 78%, transparent 100%)",
              WebkitMaskImage:
                "linear-gradient(to bottom, black 78%, transparent 100%)",
            }}
          >
            {PORTRAIT_EMOTIONS.map((item, idx) => (
              <Image
                key={item.src}
                src={item.src}
                alt={item.alt}
                fill
                sizes="(max-width: 640px) 160px, 180px"
                priority={idx === 0}
                className={`object-contain mix-blend-multiply transition-opacity duration-500 ease-in-out ${
                  idx === activeEmotion ? "opacity-100" : "opacity-0"
                }`}
              />
            ))}
          </div>

          {/* Scroll-Driven Dynamic Info */}
          <div
            ref={stepContentRef}
            className="mt-6 md:mt-8 min-h-[115px] flex flex-col items-center justify-start"
          >
            <span className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#ff4d1c]">
              {current.index}
            </span>
            <p className="mt-2 max-w-xl text-base sm:text-lg font-medium text-[#525252] leading-relaxed">
              {current.text}
            </p>
          </div>

          {/* Step Progress Indicator */}
          <div
            className="mt-6 flex items-center gap-2"
            aria-label="About section scroll progress"
          >
            {SCROLL_STEPS.map((step, idx) => (
              <span
                key={step.index}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  idx === activeStep
                    ? "w-7 bg-[#ff4d1c]"
                    : "w-1.5 bg-black/15"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutMe;
