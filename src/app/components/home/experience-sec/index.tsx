"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useRef } from "react";

gsap.registerPlugin(ScrollTrigger);

const ExperienceSec = () => {
  const sectionRef = useRef<HTMLElement>(null);

  const experiences = [
    {
      year: "Mar 2026 – Present",
      title: "Senior Frontend & UI Developer",
      companyName: "ManekTech",
      company: "www.manektech.com",
      type: "Full-time",
      current: true,
      highlight: "Core Web Vitals & WCAG",
      stack: ["React", "Next.js", "TypeScript", "Headless WP", "Figma MCP"],
      description:
        "Building production React, Next.js, and Headless WordPress interfaces with reusable TypeScript and JavaScript components. Translating Figma design systems via Figma MCP while checking Core Web Vitals, cross-browser rendering, and accessibility.",
    },
    {
      year: "Sep 2023 – Mar 2026",
      title: "Senior UI Developer",
      companyName: "Techuz InfoWeb Private Limited",
      company: "www.techuz.com",
      type: "Full-time",
      current: false,
      highlight: "Mentored juniors",
      stack: ["React.js", "Next.js", "GSAP", "AOS", "Component Systems"],
      description:
        "Built responsive React.js and Next.js interfaces with reusable component patterns, improving frontend turnaround and page load performance. Added GSAP and AOS scroll animations and mentored junior frontend developers on component standards.",
    },
    {
      year: "Aug 2021 – Aug 2023",
      title: "Senior UI Developer",
      companyName: "Nyusoft Solutions LLP",
      company: "www.nyusoft.com",
      type: "Full-time",
      current: false,
      highlight: "PageSpeed optimization",
      stack: ["HTML5", "CSS3", "WordPress", "REST APIs", "Performance"],
      description:
        "Delivered responsive HTML5, CSS3, and WordPress websites with a focus on PageSpeed optimization and asset cleanup. Collaborated with UI/UX and backend teams on API-connected views and mentored junior developers.",
    },
    {
      year: "Feb 2018 – Aug 2021",
      title: "Junior UI Developer",
      companyName: "Citrusbug Technolabs",
      company: "www.citrusbug.com",
      type: "Full-time",
      current: false,
      highlight: "50+ websites shipped",
      stack: ["HTML5", "CSS3", "JavaScript", "Bootstrap", "Elementor"],
      description:
        "Built 50+ responsive websites in HTML5, CSS3, JavaScript, and Bootstrap with cross-browser testing, and converted static HTML builds into custom Elementor WordPress themes.",
    },
  ];

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".exp-reveal",
        { y: 22, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          stagger: 0.09,
          ease: "power3.out",
          clearProps: "transform",
          scrollTrigger: {
            trigger: el,
            start: "top 80%",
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
      id="experience"
      aria-labelledby="experience-heading"
      className="bg-[#faf9f6] text-[#0c0c0c] border-t border-black/10 py-20 md:py-28"
    >
      <div className="w-full px-5 md:px-8 max-w-[1800px] mx-auto">
        {/* Editorial Section Header */}
        <div className="exp-reveal flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 mb-10 md:mb-14 border-b border-black/10">
          <div>
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-none border border-black/45 text-[10px] font-medium tracking-[0.06em] uppercase leading-none text-[#0c0c0c] mb-4">
              <span className="w-1.5 h-1.5 rounded-full bg-[#ff4d1c]" aria-hidden="true" />
              <span>Experience · {String(experiences.length).padStart(2, "0")} Roles</span>
            </span>
            <h2
              id="experience-heading"
              className="text-4xl sm:text-5xl md:text-[56px] font-semibold tracking-[-0.04em] leading-[1.03] text-[#0c0c0c]"
            >
              Career timeline.{" "}
              <span className="text-[#737373]">8+ years building web UI.</span>
            </h2>
          </div>

          <div className="flex items-center gap-6 shrink-0 text-xs font-mono uppercase tracking-[0.06em] text-[#525252]">
            <span>
              <strong className="text-[#0c0c0c] font-semibold">4</strong> Agencies
            </span>
            <span className="text-black/20" aria-hidden="true">·</span>
            <span>
              <strong className="text-[#d9380b] font-semibold">50+</strong> Sites Shipped
            </span>
          </div>
        </div>

        {/* Experience Rows */}
        <div className="divide-y divide-black/10">
          {experiences.map((exp) => (
            <div
              key={exp.companyName}
              className="exp-reveal py-8 md:py-10 first:pt-0 last:pb-0 grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 items-start"
            >
              {/* Left: Date & Role */}
              <div className="md:col-span-4">
                <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.06em] text-[#525252] mb-1.5">
                  <span
                    className={`w-2 h-2 rounded-full ${
                      exp.current ? "bg-[#ff4d1c]" : "bg-black/25"
                    }`}
                    aria-hidden="true"
                  />
                  <span>{exp.year}</span>
                </div>
                <h3 className="text-xl sm:text-2xl font-semibold tracking-[-0.02em] text-[#0c0c0c]">
                  {exp.title}
                </h3>
                <span className="mt-2 inline-block px-2 py-0.5 border border-[#ff4d1c]/35 bg-[#ff4d1c]/[0.06] text-[10px] font-mono font-medium uppercase tracking-[0.06em] text-[#d9380b]">
                  {exp.highlight}
                </span>
              </div>

              {/* Middle: Company & Type */}
              <div className="md:col-span-3 flex flex-col gap-1">
                <span className="text-base sm:text-lg font-semibold text-[#0c0c0c]">
                  {exp.companyName}
                </span>
                <div className="flex items-center gap-2.5 text-xs">
                  <a
                    href={`https://${exp.company}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-mono text-[#525252] hover:text-[#ff4d1c] transition-colors underline underline-offset-4 decoration-black/20"
                  >
                    {exp.company}
                  </a>
                  <span className="text-black/20" aria-hidden="true">·</span>
                  <span className="text-[#525252]">{exp.type}</span>
                </div>
              </div>

              {/* Right: Description & Stack Tags */}
              <div className="md:col-span-5">
                <p className="text-sm sm:text-base text-[#525252] leading-relaxed">
                  {exp.description}
                </p>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {exp.stack.map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-1 rounded-none border border-black/20 bg-white text-[10px] font-medium uppercase tracking-[0.05em] leading-none text-[#0c0c0c]/85"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ExperienceSec;
