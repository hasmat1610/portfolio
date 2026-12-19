"use client";

import gsap from "gsap";
import { ArrowDownRight, ArrowUpRight, FileText, Pause, Play } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { workData } from "@/data/work-data";
import { TechLogo } from "../../shared/tech-logo";
import { RollingText } from "../../shared/rolling-text";
import { ImageWithLoader } from "../../shared/image-with-loader";
import { HeroCanvas } from "./hero-canvas";

const PILL_TAGS_TOP = [
  { label: "UI ENGINEERING", slideIndex: 0, filter: "all" as const },
];
const PILL_TAGS_BOTTOM = [
  { label: "REACT.JS & NEXT.JS", slideIndex: 1, filter: "react" as const },
  { label: "WORDPRESS", slideIndex: 2, filter: "wordpress" as const },
];

const PORTFOLIO_REEL_IMAGES = workData.map((w) => ({
  src: w.image,
  alt: `${w.title} portfolio project`,
  title: w.title,
}));

type SkillsTabKey = "react" | "wordpress" | "ui";

type TechItem = {
  name: string;
  icon?: string;
  slug?: string;
  tab: SkillsTabKey;
};

const CORE_TECH_STACK: TechItem[] = [
  { name: "React.js", icon: "/images/home/education-skill/react-icon.svg", tab: "react" },
  { name: "Next.js", icon: "/images/home/education-skill/next-icon.svg", tab: "react" },
  { name: "TypeScript", slug: "typescript", tab: "react" },
  { name: "Astro", slug: "astro", tab: "react" },
  { name: "Tailwind CSS", icon: "/images/home/education-skill/tailwind-icon.svg", tab: "ui" },
  { name: "GSAP", slug: "gsap", tab: "ui" },
  { name: "Framer Motion", icon: "/images/home/education-skill/framer-icon.svg", tab: "ui" },
  { name: "shadcn/ui", slug: "shadcnui", tab: "react" },
  { name: "TanStack Query", slug: "reactquery", tab: "react" },
  { name: "Three.js", slug: "threedotjs", tab: "ui" },
  { name: "WordPress", icon: "/images/home/education-skill/wordpress-icon.svg", tab: "wordpress" },
  { name: "WooCommerce", slug: "woocommerce", tab: "wordpress" },
  { name: "Figma", icon: "/images/home/education-skill/figma-icon.svg", tab: "ui" },
  { name: "SCSS", icon: "/images/home/education-skill/sass-icon.svg", tab: "ui" },
];

const HeroSection = () => {
  const heroRef = useRef<HTMLElement>(null);
  const [activeSlide, setActiveSlide] = useState(0);
  const [isReelHovered, setIsReelHovered] = useState(false);
  const [isReelPaused, setIsReelPaused] = useState(false);

  useEffect(() => {
    if (isReelHovered || isReelPaused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const interval = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % PORTFOLIO_REEL_IMAGES.length);
    }, 650);
    return () => clearInterval(interval);
  }, [isReelHovered, isReelPaused]);

  useEffect(() => {
    const el = heroRef.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".hero-reveal",
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.75,
          delay: 0.12,
          stagger: 0.09,
          ease: "power3.out",
          clearProps: "transform",
        }
      );

      gsap.fromTo(
        ".hero-stack-reveal",
        { y: 18, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.65,
          delay: 0.45,
          ease: "power3.out",
          clearProps: "transform",
        }
      );
    }, heroRef);

    return () => ctx.revert();
  }, []);

  const scrollToSection = (id: string) => {
    const target = document.getElementById(id);
    if (!target) return;
    const headerEl = document.getElementById("header");
    const yOffset = headerEl ? -headerEl.offsetHeight : 0;
    const y = target.getBoundingClientRect().top + window.pageYOffset + yOffset;
    window.scrollTo({ top: y, behavior: "smooth" });
  };

  const handlePillClick = (filter: "all" | "react" | "wordpress") => {
    window.dispatchEvent(new CustomEvent("portfolio:filter-works", { detail: filter }));
    scrollToSection("works");
  };

  const handleTechClick = (tab: SkillsTabKey) => {
    window.dispatchEvent(new CustomEvent("portfolio:select-skills-tab", { detail: tab }));
    scrollToSection("education");
  };

  return (
    <section
      ref={heroRef}
      aria-label="Hero Banner"
      className="relative overflow-hidden bg-[#faf9f6] text-[#0c0c0c] pt-20 md:pt-24 min-h-dvh flex flex-col justify-between"
    >
      <HeroCanvas />

      {/* Main Editorial Centerpiece */}
      <div className="relative z-10 w-full px-5 md:px-8 flex-1 flex flex-col items-center justify-center py-8 md:py-10">
        <div className="w-full max-w-[1800px] mx-auto flex flex-col items-center text-center">
          {/* 3-Line Editorial Headline */}
          <h1 className="w-full flex flex-col items-center font-semibold tracking-[-0.045em] leading-[0.94] text-[#0c0c0c] text-[clamp(1.85rem,7.8vw,6.5rem)] select-none">
            {/* Line 1: I build + Stacked Pill Badges */}
            <span className="hero-reveal inline-flex flex-wrap items-end justify-center gap-x-3 md:gap-x-4 gap-y-2">
              <span>I build</span>
              <span className="inline-flex flex-col items-start gap-1 pb-1.5 md:pb-2.5">
                <span className="inline-flex items-center gap-1">
                  {PILL_TAGS_TOP.map((tag) => (
                    <button
                      key={tag.label}
                      type="button"
                      onMouseEnter={() => {
                        setIsReelHovered(true);
                        setActiveSlide(tag.slideIndex);
                      }}
                      onMouseLeave={() => setIsReelHovered(false)}
                      onClick={() => handlePillClick(tag.filter)}
                      className="px-2.5 py-[3px] rounded-none border border-black/45 text-[9px] md:text-[10px] font-medium tracking-[0.04em] uppercase leading-none text-[#0c0c0c] hover:bg-[#0c0c0c] hover:text-white hover:border-[#0c0c0c] transition-colors cursor-pointer"
                    >
                      {tag.label}
                    </button>
                  ))}
                </span>
                <span className="inline-flex items-center gap-1">
                  {PILL_TAGS_BOTTOM.map((tag) => (
                    <button
                      key={tag.label}
                      type="button"
                      onMouseEnter={() => {
                        setIsReelHovered(true);
                        setActiveSlide(tag.slideIndex);
                      }}
                      onMouseLeave={() => setIsReelHovered(false)}
                      onClick={() => handlePillClick(tag.filter)}
                      className="px-2.5 py-[3px] rounded-none border border-black/45 text-[9px] md:text-[10px] font-medium tracking-[0.04em] uppercase leading-none text-[#0c0c0c] hover:bg-[#0c0c0c] hover:text-white hover:border-[#0c0c0c] transition-colors cursor-pointer"
                    >
                      {tag.label}
                    </button>
                  ))}
                </span>
              </span>
            </span>

            {/* Line 2: interfaces + Inline Portfolio Reel + people */}
            <span className="hero-reveal inline-flex items-center justify-center gap-2 sm:gap-4 md:gap-5 mt-1 md:mt-1.5">
              <span>interfaces</span>
              <span className="group/reel relative inline-block w-[72px] h-[44px] sm:w-[155px] sm:h-[90px] md:w-[196px] md:h-[112px] lg:w-[224px] lg:h-[126px] shrink-0 align-middle">
                <button
                  type="button"
                  onClick={() => scrollToSection("works")}
                  onMouseEnter={() => setIsReelHovered(true)}
                  onMouseLeave={() => setIsReelHovered(false)}
                  aria-label={`View ${PORTFOLIO_REEL_IMAGES[activeSlide].title} and latest works`}
                  className="relative block w-full h-full rounded-none overflow-hidden bg-[#141414] shadow-[0_12px_30px_-14px_rgba(0,0,0,0.35)] cursor-pointer transition-transform duration-300 group-hover/reel:scale-[1.04] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#ff4d1c]"
                >
                  {PORTFOLIO_REEL_IMAGES.map((item, idx) => {
                    const isActive = idx === activeSlide;
                    return (
                      <div
                        key={item.src}
                        className={`absolute inset-0 transition-opacity duration-250 ease-out ${
                          isActive ? "opacity-100" : "opacity-0"
                        }`}
                      >
                        <ImageWithLoader
                          src={item.src}
                          alt={item.alt}
                          fallbackLabel={item.title}
                          fill
                          sizes="(max-width: 640px) 72px, (max-width: 768px) 155px, 224px"
                          priority={idx === 0}
                          className="object-cover"
                        />
                      </div>
                    );
                  })}
                  <span className="pointer-events-none absolute inset-x-0 bottom-0 h-10 bg-gradient-to-t from-black/70 to-transparent opacity-0 group-hover/reel:opacity-100 transition-opacity duration-200 flex items-end justify-between px-2.5 pb-1.5">
                    <span className="text-[10px] font-semibold tracking-normal text-white truncate">
                      {PORTFOLIO_REEL_IMAGES[activeSlide].title}
                    </span>
                    <ArrowUpRight className="w-3 h-3 text-[#ff4d1c] shrink-0" aria-hidden="true" />
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => setIsReelPaused((prev) => !prev)}
                  aria-label={isReelPaused ? "Play project preview reel" : "Pause project preview reel"}
                  aria-pressed={isReelPaused}
                  className="hidden sm:inline-flex items-center justify-center w-6 h-6 bg-[#0c0c0c]/75 hover:bg-[#0c0c0c] text-white absolute top-1.5 right-1.5 z-10 opacity-0 group-hover/reel:opacity-100 focus-visible:opacity-100 transition-opacity cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#ff4d1c]"
                >
                  {isReelPaused ? (
                    <Play className="w-3 h-3" aria-hidden="true" />
                  ) : (
                    <Pause className="w-3 h-3" aria-hidden="true" />
                  )}
                </button>
              </span>
              <span>people</span>
            </span>

            {/* Line 3 */}
            <span className="hero-reveal mt-0.5 md:mt-1">can&apos;t scroll past</span>
          </h1>

          {/* 2-Line Centered Introduction */}
          <div className="hero-reveal mt-7 md:mt-8 max-w-3xl mx-auto space-y-1">
            <p className="text-xs sm:text-sm md:text-[15px] font-medium text-[#181818] leading-snug">
              Hasmat Patel —{" "}
              <span className="text-[#d9380b] font-semibold">
                Senior Frontend Developer
              </span>{" "}
              with 8+ years of experience based in Ahmedabad, India.
            </p>
            <p className="text-xs sm:text-sm md:text-[15px] font-medium text-[#525252] leading-snug">
              Specializing in{" "}
              <span className="text-[#0c0c0c] font-medium">
                React.js, Next.js, WordPress, and UI Engineering
              </span>{" "}
              for responsive, accessible web applications.
            </p>
          </div>

          {/* Primary, Secondary & Resume CTAs */}
          <div className="hero-reveal mt-6 md:mt-7 flex flex-wrap items-center justify-center gap-2.5 sm:gap-3">
            <button
              type="button"
              onClick={() => scrollToSection("works")}
              className="group inline-flex items-center gap-2 rounded-none bg-[#0c0c0c] text-white px-5 py-2.5 text-sm font-medium hover:bg-[#ff4d1c] transition-colors cursor-pointer"
            >
              <RollingText text="View Works" />
              <ArrowDownRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => scrollToSection("contact")}
              className="group inline-flex items-center gap-2.5 rounded-none border border-black/15 bg-[#f2f1ed] hover:bg-[#e7e5df] px-5 py-2.5 text-sm font-medium text-[#0c0c0c] transition-colors cursor-pointer"
            >
              <RollingText text="Let's Talk" />
              <span className="w-2 h-2 rounded-full bg-[#ff4d1c] transition-transform duration-300 group-hover:scale-125" aria-hidden="true" />
            </button>
            <a
              href="/hasmat-resume.pdf"
              download
              target="_blank"
              rel="noopener noreferrer"
              className="group sm:hidden inline-flex items-center gap-2 rounded-none border border-black/15 bg-white hover:border-[#0c0c0c] px-5 py-2.5 text-sm font-medium text-[#0c0c0c] transition-colors cursor-pointer"
            >
              <FileText className="w-4 h-4 text-[#ff4d1c] transition-transform duration-300 group-hover:scale-110" aria-hidden="true" />
              <RollingText text="Download Resume" />
            </a>
          </div>
        </div>
      </div>

      {/* Bottom Core Tech Stack Strip */}
      <div className="hero-stack-reveal relative z-10 w-full bg-[#faf9f6] border-t border-black/10">
        <div className="w-full max-w-[1800px] mx-auto px-5 md:px-8 py-4 md:py-5 flex items-center gap-6 md:gap-10">
          {/* Left Interactive Badge */}
          <button
            type="button"
            onClick={() => scrollToSection("education")}
            aria-label="Explore full technical skills stack"
            className="group flex items-center gap-3 shrink-0 pr-6 md:pr-8 border-r border-black/10 cursor-pointer text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#ff4d1c] rounded-sm"
          >
            <svg
              width="38"
              height="24"
              viewBox="0 0 38 24"
              fill="none"
              aria-hidden="true"
              className="shrink-0 text-[#ff4d1c]"
            >
              <rect x="0" y="0" width="3" height="3" fill="currentColor" opacity="0.85" />
              <rect x="4" y="0" width="3" height="3" fill="currentColor" opacity="0.4" />
              <rect x="0" y="4" width="3" height="3" fill="currentColor" opacity="0.6" />
              <rect x="4" y="4" width="3" height="3" fill="currentColor" opacity="0.9" />
              <rect x="0" y="8" width="3" height="3" fill="currentColor" opacity="0.9" />
              <rect x="4" y="8" width="3" height="3" fill="currentColor" opacity="0.5" />
              <rect x="0" y="12" width="3" height="3" fill="currentColor" opacity="0.7" />
              <rect x="4" y="12" width="3" height="3" fill="currentColor" opacity="0.9" />
              <rect x="0" y="16" width="3" height="3" fill="currentColor" opacity="0.9" />
              <rect x="4" y="16" width="3" height="3" fill="currentColor" opacity="0.4" />
              <rect x="4" y="20" width="3" height="3" fill="currentColor" opacity="0.85" />
              <rect x="8" y="20" width="3" height="3" fill="currentColor" opacity="0.6" />

              <rect x="14" y="0" width="3" height="3" fill="currentColor" opacity="0.85" />
              <rect x="18" y="0" width="3" height="3" fill="currentColor" opacity="0.5" />
              <rect x="14" y="4" width="3" height="3" fill="currentColor" opacity="0.5" />
              <rect x="18" y="4" width="3" height="3" fill="currentColor" opacity="0.9" />
              <rect x="14" y="8" width="3" height="3" fill="currentColor" opacity="0.9" />
              <rect x="18" y="8" width="3" height="3" fill="currentColor" opacity="0.6" />
              <rect x="14" y="12" width="3" height="3" fill="currentColor" opacity="0.4" />
              <rect x="18" y="12" width="3" height="3" fill="currentColor" opacity="0.85" />
              <rect x="14" y="16" width="3" height="3" fill="currentColor" opacity="0.85" />
              <rect x="18" y="16" width="3" height="3" fill="currentColor" opacity="0.5" />
              <rect x="14" y="20" width="3" height="3" fill="currentColor" opacity="0.6" />
              <rect x="18" y="20" width="3" height="3" fill="currentColor" opacity="0.9" />

              <rect x="26" y="4" width="3" height="3" fill="currentColor" opacity="0.85" />
              <rect x="30" y="0" width="3" height="3" fill="currentColor" opacity="0.9" />
              <rect x="30" y="8" width="3" height="3" fill="currentColor" opacity="0.5" />
              <rect x="34" y="8" width="3" height="3" fill="currentColor" opacity="0.85" />
              <rect x="26" y="12" width="3" height="3" fill="currentColor" opacity="0.7" />
              <rect x="30" y="12" width="3" height="3" fill="currentColor" opacity="0.9" />
              <rect x="34" y="12" width="3" height="3" fill="currentColor" opacity="0.4" />
              <rect x="26" y="16" width="3" height="3" fill="currentColor" opacity="0.9" />
              <rect x="34" y="16" width="3" height="3" fill="currentColor" opacity="0.85" />
              <rect x="26" y="20" width="3" height="3" fill="currentColor" opacity="0.6" />
              <rect x="34" y="20" width="3" height="3" fill="currentColor" opacity="0.9" />
            </svg>
            <div className="text-[10px] font-semibold uppercase tracking-[0.06em] leading-tight text-[#0c0c0c]/85 group-hover:text-[#ff4d1c] transition-colors">
              <div>Core</div>
              <div>Tech Stack</div>
            </div>
          </button>

          {/* Right Tech Stack Marquee */}
          <div
            className="relative flex-1 overflow-hidden"
            style={{
              maskImage:
                "linear-gradient(to right, transparent, black 6%, black 94%, transparent)",
              WebkitMaskImage:
                "linear-gradient(to right, transparent, black 6%, black 94%, transparent)",
            }}
          >
            <div className="flex w-max items-center gap-8 md:gap-12 animate-hero-marquee motion-reduce:animate-none">
              {[0, 1].map((dup) => (
                <div key={dup} className="flex items-center gap-8 md:gap-12 shrink-0">
                  {CORE_TECH_STACK.map((item) => (
                    <button
                      key={`${dup}-${item.name}`}
                      type="button"
                      onClick={() => handleTechClick(item.tab)}
                      className="inline-flex items-center gap-2 shrink-0 opacity-75 hover:opacity-100 text-[#0c0c0c] transition-opacity cursor-pointer focus:outline-none"
                    >
                      <TechLogo
                        name={item.name}
                        icon={item.icon}
                        slug={item.slug}
                        className="w-4 h-4 md:w-[18px] md:h-[18px] object-contain shrink-0"
                      />
                      <span className="text-sm md:text-base font-semibold tracking-tight">
                        {item.name}
                      </span>
                    </button>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
