"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { workData } from "@/data/work-data";
import { ImageWithLoader } from "../../shared/image-with-loader";

gsap.registerPlugin(ScrollTrigger);

type FilterKey = "all" | "react" | "wordpress";

const FILTER_OPTIONS: { key: FilterKey; label: string }[] = [
  { key: "all", label: "All Projects" },
  { key: "react", label: "React & Next.js" },
  { key: "wordpress", label: "WordPress" },
];

const LatestWork = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const stackRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLAnchorElement | null)[]>([]);
  const [activeFilter, setActiveFilter] = useState<FilterKey>("all");
  const [activeIndex, setActiveIndex] = useState(0);

  const filteredWorks =
    activeFilter === "all"
      ? workData
      : workData.filter((item) => item.category === activeFilter);

  useEffect(() => {
    const handleFilterEvent = (e: Event) => {
      const next = (e as CustomEvent<FilterKey>).detail;
      if (next === "all" || next === "react" || next === "wordpress") {
        setActiveFilter(next);
        setActiveIndex(0);
      }
    };
    window.addEventListener("portfolio:filter-works", handleFilterEvent);
    return () =>
      window.removeEventListener("portfolio:filter-works", handleFilterEvent);
  }, []);

  useEffect(() => {
    const el = sectionRef.current;
    const stackEl = stackRef.current;
    if (!el || !stackEl) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const updateActiveCardFromScroll = () => {
      const focalY = window.innerHeight * 0.48;
      let closestIdx = 0;
      let minDistance = Number.POSITIVE_INFINITY;

      cardRefs.current.forEach((cardEl, idx) => {
        if (!cardEl) return;
        const rect = cardEl.getBoundingClientRect();
        const centerY = rect.top + rect.height / 2;
        const distance = Math.abs(centerY - focalY);
        if (distance < minDistance) {
          minDistance = distance;
          closestIdx = idx;
        }
      });

      setActiveIndex((prev) => (prev === closestIdx ? prev : closestIdx));
    };

    const ctx = gsap.context(() => {
      if (!reducedMotion) {
        gsap.fromTo(
          ".works-header-reveal",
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
              start: "top 82%",
              once: true,
            },
          }
        );

        gsap.fromTo(
          ".work-mobile-card",
          { y: 24, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.6,
            stagger: 0.08,
            ease: "power3.out",
            clearProps: "transform",
            scrollTrigger: {
              trigger: ".works-mobile-list",
              start: "top 85%",
              once: true,
            },
          }
        );
      }

      ScrollTrigger.create({
        trigger: stackEl,
        start: "top 75%",
        end: "bottom 25%",
        invalidateOnRefresh: true,
        onEnter: updateActiveCardFromScroll,
        onEnterBack: updateActiveCardFromScroll,
        onUpdate: updateActiveCardFromScroll,
      });
    }, sectionRef);

    const handleLoad = () => ScrollTrigger.refresh();
    window.addEventListener("load", handleLoad);

    return () => {
      window.removeEventListener("load", handleLoad);
      ctx.revert();
    };
  }, [activeFilter]);

  useEffect(() => {
    cardRefs.current = cardRefs.current.slice(0, filteredWorks.length);
    setActiveIndex(0);
    ScrollTrigger.refresh();
  }, [activeFilter, filteredWorks.length]);

  const activeWork = filteredWorks[activeIndex] ?? filteredWorks[0] ?? workData[0];
  const categoryLabel =
    activeWork.category === "react" ? "React & Next.js" : "WordPress";

  return (
    <section
      ref={sectionRef}
      id="works"
      className="relative bg-[#faf9f6] text-[#111111] border-t border-black/10 py-20 md:py-28"
      aria-labelledby="latest-works-heading"
    >
      <div className="w-full px-5 md:px-8 max-w-[1800px] mx-auto">
        {/* Centered Editorial Header */}
        <div className="flex flex-col items-center text-center pb-14 md:pb-20 border-b border-black/10">
          <span className="works-header-reveal inline-flex items-center gap-2 px-3 py-1 rounded-none border border-black/45 text-[10px] font-medium uppercase tracking-[0.06em] leading-none text-[#0c0c0c] mb-5">
            <span className="w-1.5 h-1.5 rounded-full bg-[#ff4d1c]" aria-hidden="true" />
            <span>Selected Works</span>
          </span>

          <div className="works-header-reveal relative inline-flex items-start">
            <h2
              id="latest-works-heading"
              className="text-4xl sm:text-6xl md:text-[68px] font-semibold tracking-[-0.04em] leading-[1.0] text-[#0c0c0c]"
            >
              Featured projects
            </h2>
            <span className="ml-2 mt-1 text-sm sm:text-base font-mono font-medium text-[#d9380b] tabular-nums">
              ({filteredWorks.length.toString().padStart(2, "0")})
            </span>
          </div>

          <p className="works-header-reveal mt-5 text-sm sm:text-base text-[#525252] leading-relaxed max-w-md">
            Production web applications and marketing sites built with React, Next.js,
            and WordPress.
          </p>

          {/* Category Filter */}
          <div
            className="works-header-reveal mt-7 inline-flex flex-wrap items-center justify-center gap-1 rounded-none border border-black/15 bg-[#f2f1ed] p-1"
            role="tablist"
            aria-label="Filter projects by technology"
          >
            {FILTER_OPTIONS.map((option) => {
              const isSelected = activeFilter === option.key;
              const count =
                option.key === "all"
                  ? workData.length
                  : workData.filter((w) => w.category === option.key).length;
              return (
                <button
                  key={option.key}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => {
                    setActiveFilter(option.key);
                    setActiveIndex(0);
                  }}
                  className={`px-3 sm:px-4 py-1.5 rounded-none text-xs font-medium whitespace-nowrap transition-colors cursor-pointer ${
                    isSelected
                      ? "bg-[#0c0c0c] text-white"
                      : "text-[#0c0c0c]/75 hover:text-[#0c0c0c]"
                  }`}
                >
                  {option.label}{" "}
                  <span className={isSelected ? "text-white/70" : "text-[#0c0c0c]/45"}>
                    ({count})
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Desktop: Asymmetric Two-Column Sticky Split */}
        <div className="hidden lg:grid lg:grid-cols-12 lg:gap-12 xl:gap-16 pt-14 items-start">
          {/* Left Sticky Metadata Column */}
          <div className="lg:col-span-5 lg:sticky lg:top-28 min-h-[520px] flex flex-col justify-between py-4">
            <div>
              <div className="inline-flex items-center gap-2 text-[11px] font-mono uppercase tracking-[0.14em] text-[#525252] mb-4">
                <span className="w-1.5 h-1.5 rounded-full bg-[#ff4d1c]" aria-hidden="true" />
                <span>{categoryLabel}</span>
              </div>

              <h3 className="text-4xl xl:text-[54px] font-semibold tracking-[-0.04em] leading-[1.04] text-[#0c0c0c]">
                {activeWork.title}
              </h3>

              <p className="mt-5 text-base xl:text-[17px] text-[#525252] leading-relaxed max-w-md">
                {activeWork.description}
              </p>

              <div className="mt-6 flex flex-wrap gap-2">
                {activeWork.technologies.map((tech) => (
                  <span
                    key={tech.label}
                    className="px-3 py-1 rounded-none border border-black/45 text-[10px] font-medium uppercase tracking-[0.06em] leading-none text-[#0c0c0c]"
                  >
                    {tech.label}
                  </span>
                ))}
              </div>
            </div>

            {/* Bottom-Anchored Project Metadata + Live Link */}
            <div className="pt-10 border-t border-black/10 flex flex-wrap items-end justify-between gap-6">
              <div className="flex items-start gap-10">
                <div>
                  <span className="block text-3xl xl:text-4xl font-semibold tracking-[-0.03em] text-[#ff4d1c] tabular-nums leading-none">
                    {(activeIndex + 1).toString().padStart(2, "0")}
                  </span>
                  <span className="mt-1.5 block text-xs text-[#525252]">
                    of {filteredWorks.length.toString().padStart(2, "0")} projects
                  </span>
                </div>

                <div>
                  <span className="block text-3xl xl:text-4xl font-semibold tracking-[-0.03em] text-[#ff4d1c] leading-none">
                    {activeWork.technologies[0]?.label ?? categoryLabel}
                  </span>
                  <span className="mt-1.5 block text-xs text-[#525252]">
                    Primary technology
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <a
                  href={activeWork.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-none border border-black/20 bg-white text-[#0c0c0c] text-xs font-medium hover:border-[#0c0c0c] transition-colors shrink-0"
                >
                  <span>Live Site</span>
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
                <Link
                  href={`/works/${activeWork.slug}`}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-none bg-[#0c0c0c] text-white text-xs font-medium hover:bg-[#ff4d1c] transition-colors shrink-0"
                >
                  <span>View Case Study</span>
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>

          {/* Right Vertical Media Stack with Active/Inactive Focus */}
          <div ref={stackRef} className="lg:col-span-7 flex flex-col gap-6">
            {filteredWorks.map(({ image, title, slug }, idx) => {
              const isActive = idx === activeIndex;

              return (
                <Link
                  key={slug}
                  ref={(el) => {
                    cardRefs.current[idx] = el;
                  }}
                  href={`/works/${slug}`}
                  aria-label={`View ${title} case study`}
                  className={`group relative block overflow-hidden rounded-none bg-[#eae8e3] aspect-[16/10] origin-right transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    isActive
                      ? "opacity-100 scale-100 shadow-[0_24px_60px_-24px_rgba(12,12,12,0.22)]"
                      : "opacity-30 scale-[0.96] grayscale-[65%] contrast-[0.92] hover:opacity-75 hover:grayscale-0"
                  }`}
                >
                  <ImageWithLoader
                    src={image}
                    alt={`${title} project preview`}
                    fallbackLabel={title}
                    fill
                    sizes="(max-width: 1024px) 100vw, 58vw"
                    className="object-cover transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.02]"
                  />

                  {/* Halftone dot overlay on inactive cards */}
                  <div
                    aria-hidden="true"
                    className={`pointer-events-none absolute inset-0 transition-opacity duration-500 ${
                      isActive ? "opacity-0" : "opacity-100"
                    }`}
                    style={{
                      backgroundImage:
                        "radial-gradient(rgba(12,12,12,0.16) 1px, transparent 1px)",
                      backgroundSize: "6px 6px",
                    }}
                  />
                </Link>
              );
            })}
          </div>
        </div>

        {/* Mobile: Clean Single-Column Stack with Inline Metadata */}
        <div className="works-mobile-list lg:hidden pt-10 flex flex-col gap-12">
          {filteredWorks.map(({ image, title, description, website, slug, technologies, category }, idx) => (
            <article key={slug} className="work-mobile-card flex flex-col">
              <Link
                href={`/works/${slug}`}
                aria-label={`View ${title} case study`}
                className="relative block overflow-hidden rounded-none bg-[#eae8e3] aspect-[16/10]"
              >
                <ImageWithLoader
                  src={image}
                  alt={`${title} project preview`}
                  fallbackLabel={title}
                  fill
                  sizes="100vw"
                  className="object-cover"
                />
              </Link>

              <div className="pt-4">
                <div className="flex items-center justify-between gap-3 mb-1.5">
                  <span className="text-[11px] font-mono uppercase tracking-[0.1em] text-[#525252]">
                    <span className="text-[#d9380b] font-semibold">
                      {(idx + 1).toString().padStart(2, "0")}
                    </span>{" "}
                    · {category === "react" ? "React & Next.js" : "WordPress"}
                  </span>

                  <div className="flex items-center gap-3 shrink-0">
                    <a
                      href={website}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-medium text-[#525252] hover:text-[#0c0c0c] transition-colors"
                    >
                      <span>Live</span>
                      <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
                    </a>
                    <Link
                      href={`/works/${slug}`}
                      className="inline-flex items-center gap-1 text-xs font-medium text-[#0c0c0c] hover:text-[#ff4d1c] transition-colors"
                    >
                      <span>Case Study</span>
                      <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                </div>

                <h3 className="text-2xl font-semibold tracking-[-0.03em] text-[#0c0c0c]">
                  {title}
                </h3>

                <p className="mt-2 text-sm text-[#525252] leading-relaxed">
                  {description}
                </p>

                <div className="mt-3.5 flex flex-wrap gap-1.5">
                  {technologies.map((tech) => (
                    <span
                      key={tech.label}
                      className="px-2.5 py-1 rounded-none border border-black/45 text-[10px] font-medium uppercase tracking-[0.06em] leading-none text-[#0c0c0c]"
                    >
                      {tech.label}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default LatestWork;
