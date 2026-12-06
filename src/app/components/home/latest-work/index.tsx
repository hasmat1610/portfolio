"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { workData } from "@/data/work-data";

gsap.registerPlugin(ScrollTrigger);

type FilterKey = "all" | "react" | "wordpress";

const FILTERS: { key: FilterKey; label: string }[] = [
  { key: "all", label: "All" },
  { key: "react", label: "React & Next.js" },
  { key: "wordpress", label: "WordPress" },
];

const LatestWork = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeFilter, setActiveFilter] = useState<FilterKey>("all");

  const filteredWorks =
    activeFilter === "all"
      ? workData
      : workData.filter((item) => item.category === activeFilter);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".work-card",
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          stagger: 0.08,
          ease: "power3.out",
          clearProps: "transform",
          scrollTrigger: {
            trigger: el,
            start: "top 78%",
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
      id="works"
      className="bg-white text-[#111111] border-t border-black/10 py-20 md:py-28"
      aria-labelledby="latest-works-heading"
    >
      <div className="w-full px-5 md:px-8 max-w-[1800px] mx-auto">
        {/* Editorial Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 mb-10 md:mb-14 border-b border-black/10">
          <div>
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-black/30 text-[10px] font-medium tracking-[0.06em] uppercase text-[#0c0c0c] mb-4">
              <span className="w-1.5 h-1.5 rounded-full bg-[#ff4d1c]" aria-hidden="true" />
              <span>Selected Works · {filteredWorks.length.toString().padStart(2, "0")}</span>
            </span>
            <h2
              id="latest-works-heading"
              className="text-4xl sm:text-5xl md:text-[56px] font-semibold tracking-[-0.04em] leading-[1.03] text-[#0c0c0c]"
            >
              Selected projects.{" "}
              <span className="text-[#999999]">Recent work.</span>
            </h2>
          </div>

          {/* Hero-Style Flat Filter Switcher */}
          <div
            className="inline-flex items-center gap-1 rounded-[6px] border border-black/15 bg-[#f2f1ed] p-1 self-start md:self-auto shrink-0 whitespace-nowrap"
            role="tablist"
            aria-label="Filter projects by technology"
          >
            {FILTERS.map((filter) => {
              const isActive = activeFilter === filter.key;
              return (
                <button
                  key={filter.key}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveFilter(filter.key)}
                  className={`px-3 sm:px-3.5 py-1.5 rounded-[4px] text-xs font-medium whitespace-nowrap transition-colors cursor-pointer ${
                    isActive
                      ? "bg-[#0c0c0c] text-white"
                      : "text-[#0c0c0c]/75 hover:text-[#0c0c0c]"
                  }`}
                >
                  {filter.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* 2-Column Editorial Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-12 md:gap-y-14">
          {filteredWorks.map(({ image, title, description, website, slug, technologies }) => (
            <article key={slug} className="work-card group flex flex-col">
              {/* Project Thumbnail */}
              <Link
                href={website}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Visit ${title} website`}
                className="relative block overflow-hidden rounded-[8px] border border-black/10 bg-[#faf9f6] aspect-[16/10]"
              >
                <Image
                  src={image}
                  alt={title}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
                />
                {/* Hero-Style Visit Site Badge */}
                <span className="absolute bottom-3.5 right-3.5 inline-flex items-center gap-1.5 rounded-[6px] bg-[#0c0c0c] text-white px-3.5 py-1.5 text-xs font-medium md:opacity-0 md:translate-y-1.5 group-hover:opacity-100 group-hover:translate-y-0 group-hover:bg-[#ff4d1c] group-focus-visible:opacity-100 group-focus-visible:translate-y-0 transition-all duration-300">
                  <span>Visit Site</span>
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </span>
              </Link>

              {/* Editorial Metadata Below Image */}
              <div className="mt-4 flex flex-col gap-2">
                <div className="flex items-center justify-between gap-3">
                  <Link
                    href={website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xl sm:text-2xl font-semibold tracking-[-0.02em] text-[#0c0c0c] group-hover:text-[#ff4d1c] transition-colors"
                  >
                    <span>{title}</span>
                    <ArrowUpRight
                      className="w-4 h-4 opacity-60 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100"
                      aria-hidden="true"
                    />
                  </Link>
                </div>

                {/* Hero-Style Thin Outline Tech Pills */}
                <div className="flex flex-wrap items-center gap-1.5">
                  {technologies.map((tech) => (
                    <span
                      key={tech.label}
                      className="px-2.5 py-[3px] rounded-full border border-black/25 text-[9px] md:text-[10px] font-medium tracking-[0.04em] uppercase leading-none text-[#0c0c0c]/80"
                    >
                      {tech.label}
                    </span>
                  ))}
                </div>

                <p className="mt-0.5 text-sm text-[#525252] leading-relaxed line-clamp-2">
                  {description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default LatestWork;
