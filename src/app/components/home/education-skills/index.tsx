"use client";

import gsap from "gsap";
import { useEffect, useRef, useState } from "react";
import { TechLogo } from "../../shared/tech-logo";

type EcosystemKey = "react" | "wordpress" | "ui";

type SkillItem = {
  id: string;
  index: string;
  label: string;
  logoName: string;
  icon?: string;
  slug?: string;
};

const REACT_ITEMS: SkillItem[] = [
  { id: "react", index: "01", label: "React.js", logoName: "React.js", icon: "/images/home/education-skill/react-icon.svg" },
  { id: "next", index: "02", label: "Next.js", logoName: "Next.js", icon: "/images/home/education-skill/next-icon.svg" },
  { id: "typescript", index: "03", label: "TypeScript", logoName: "TypeScript" },
  { id: "astro", index: "04", label: "Astro", logoName: "Astro" },
  { id: "react-native", index: "05", label: "React Native (Expo)", logoName: "React Native (Expo)" },
  { id: "router", index: "06", label: "React Router", logoName: "React Router", slug: "reactrouter" },
  { id: "redux", index: "07", label: "Redux Toolkit", logoName: "Redux Toolkit", slug: "redux" },
  { id: "zustand", index: "08", label: "Zustand", logoName: "Zustand" },
  { id: "tanstack", index: "09", label: "TanStack Query", logoName: "TanStack Query", slug: "reactquery" },
  { id: "framer", index: "10", label: "Framer Motion", logoName: "Framer Motion", icon: "/images/home/education-skill/framer-icon.svg" },
  { id: "gsap", index: "11", label: "GSAP", logoName: "GSAP", slug: "gsap" },
  { id: "rhf", index: "12", label: "React Hook Form", logoName: "React Hook Form", slug: "reacthookform" },
  { id: "zod", index: "13", label: "Zod", logoName: "Zod", slug: "zod" },
  { id: "axios", index: "14", label: "Axios", logoName: "Axios", slug: "axios" },
  { id: "lucide", index: "15", label: "Lucide React", logoName: "Lucide React", slug: "lucide" },
  { id: "shadcn", index: "16", label: "shadcn/ui", logoName: "shadcn/ui", slug: "shadcnui" },
  { id: "recharts", index: "17", label: "Recharts", logoName: "Recharts" },
  { id: "r3f", index: "18", label: "React Three Fiber", logoName: "React Three Fiber", slug: "threedotjs" },
];

const WORDPRESS_ITEMS: SkillItem[] = [
  { id: "wp", index: "01", label: "WordPress", logoName: "WordPress", icon: "/images/home/education-skill/wordpress-icon.svg" },
  { id: "gutenberg", index: "02", label: "Gutenberg", logoName: "Gutenberg", slug: "gutenberg" },
  { id: "elementor", index: "03", label: "Elementor", logoName: "Elementor", slug: "elementor" },
  { id: "wpbakery", index: "04", label: "WPBakery", logoName: "WPBakery" },
  { id: "spectra", index: "05", label: "Spectra", logoName: "Spectra" },
  { id: "kadence", index: "06", label: "Kadence Blocks", logoName: "Kadence Blocks" },
  { id: "acf", index: "07", label: "ACF Pro", logoName: "ACF Pro" },
  { id: "scf", index: "08", label: "Secure Custom Fields", logoName: "Secure Custom Fields" },
  { id: "woo", index: "09", label: "WooCommerce", logoName: "WooCommerce", slug: "woocommerce" },
  { id: "cf7", index: "10", label: "Contact Form 7", logoName: "Contact Form 7" },
  { id: "gravity", index: "11", label: "Gravity Forms", logoName: "Gravity Forms" },
  { id: "yoast", index: "12", label: "Yoast SEO", logoName: "Yoast SEO", slug: "yoast" },
  { id: "rankmath", index: "13", label: "Rank Math", logoName: "Rank Math" },
  { id: "smtp", index: "14", label: "WP Mail SMTP", logoName: "WP Mail SMTP" },
  { id: "rocket", index: "15", label: "WP Rocket", logoName: "WP Rocket" },
  { id: "litespeed", index: "16", label: "LiteSpeed Cache", logoName: "LiteSpeed Cache" },
  { id: "webp", index: "17", label: "WebP Optimization", logoName: "WebP Optimization" },
  { id: "wpgraphql", index: "18", label: "WPGraphQL", logoName: "WPGraphQL" },
  { id: "headless-wp", index: "19", label: "Headless WordPress", logoName: "Headless WordPress", icon: "/images/home/education-skill/wordpress-icon.svg" },
];

const UI_ITEMS: SkillItem[] = [
  { id: "tailwind", index: "01", label: "Tailwind CSS", logoName: "Tailwind CSS", icon: "/images/home/education-skill/tailwind-icon.svg" },
  { id: "bootstrap", index: "02", label: "Bootstrap", logoName: "Bootstrap", icon: "/images/home/education-skill/bootstrap-icon.svg" },
  { id: "scss", index: "03", label: "SCSS", logoName: "SCSS", icon: "/images/home/education-skill/sass-icon.svg" },
  { id: "html5", index: "04", label: "HTML5", logoName: "HTML5", icon: "/images/home/education-skill/html-icon.svg" },
  { id: "css3", index: "05", label: "CSS3", logoName: "CSS3", icon: "/images/home/education-skill/css-icon.svg" },
  { id: "lottie", index: "06", label: "Lottie", logoName: "Lottie", slug: "lottiefiles" },
  { id: "aos", index: "07", label: "AOS", logoName: "AOS" },
  { id: "lenis", index: "08", label: "Lenis", logoName: "Lenis" },
  { id: "swiper", index: "09", label: "Swiper.js", logoName: "Swiper.js", slug: "swiper" },
  { id: "three", index: "10", label: "Three.js", logoName: "Three.js", slug: "threedotjs" },
  { id: "figma", index: "11", label: "Figma", logoName: "Figma", icon: "/images/home/education-skill/figma-icon.svg" },
  { id: "figma-mcp", index: "12", label: "Figma MCP", logoName: "Figma MCP", icon: "/images/home/education-skill/figma-icon.svg" },
  { id: "motion-dev", index: "13", label: "Motion.dev", logoName: "Motion.dev", icon: "/images/home/education-skill/framer-icon.svg" },
  { id: "wcag", index: "14", label: "WCAG 2.2", logoName: "WCAG 2.2" },
  { id: "adobexd", index: "15", label: "Adobe XD", logoName: "Adobe XD", icon: "/images/home/education-skill/adobe-icon.svg" },
  { id: "sketch", index: "16", label: "Sketch", logoName: "Sketch", icon: "/images/home/education-skill/sketch-icon.svg" },
  { id: "invision", index: "17", label: "InVision", logoName: "InVision", icon: "/images/home/education-skill/invision-icon.svg" },
];

const TABS: { key: EcosystemKey; label: string; items: SkillItem[] }[] = [
  { key: "react", label: "React.js", items: REACT_ITEMS },
  { key: "wordpress", label: "WordPress", items: WORDPRESS_ITEMS },
  { key: "ui", label: "UI Ecosystem", items: UI_ITEMS },
];

const EDUCATION_LIST = [
  {
    period: "2014 – 2017",
    degree: "Diploma in Computer Engineering",
    school: "R.C. Technical Institute, Ahmedabad (GTU)",
    description:
      "Built a strong foundation in programming, web development, and software engineering fundamentals.",
  },
  {
    period: "2017",
    degree: "Web Designing Certification",
    school: "Xplora Design Skool, Ahmedabad",
    description:
      "Trained in UI/UX layout systems, typography, visual hierarchy, and responsive frontend development.",
  },
] as const;

const EducationSkills = () => {
  const [activeTab, setActiveTab] = useState<EcosystemKey>("react");
  const gridRef = useRef<HTMLDivElement>(null);

  const currentTab = TABS.find((t) => t.key === activeTab) ?? TABS[0];

  useEffect(() => {
    if (!gridRef.current) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".skill-card",
        { y: 12, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.35,
          stagger: 0.02,
          ease: "power2.out",
          clearProps: "transform",
        }
      );
    }, gridRef);

    return () => ctx.revert();
  }, [activeTab]);

  return (
    <section
      id="education"
      aria-labelledby="skills-heading"
      className="bg-white text-[#0c0c0c] border-t border-black/10 py-20 md:py-28"
    >
      <div className="w-full px-5 md:px-8 max-w-[1800px] mx-auto">
        {/* Editorial Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 mb-10 md:mb-12 border-b border-black/10">
          <div>
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-black/30 text-[10px] font-medium tracking-[0.06em] uppercase text-[#0c0c0c] mb-4">
              <span className="w-1.5 h-1.5 rounded-full bg-[#ff4d1c]" aria-hidden="true" />
              <span>Technical Skills · {currentTab.items.length} Tools</span>
            </span>
            <h2
              id="skills-heading"
              className="text-4xl sm:text-5xl md:text-[56px] font-semibold tracking-[-0.04em] leading-[1.03] text-[#0c0c0c]"
            >
              Tech stack &amp; tools.{" "}
              <span className="text-[#999999]">Everything in its place.</span>
            </h2>
          </div>

          {/* Hero-Style Flat Ecosystem Switcher */}
          <div
            className="inline-flex items-center gap-1 rounded-[6px] border border-black/15 bg-[#f2f1ed] p-1 self-start md:self-auto shrink-0 whitespace-nowrap"
            role="tablist"
            aria-label="Filter technical skills by ecosystem"
          >
            {TABS.map((tab) => {
              const isActive = activeTab === tab.key;
              return (
                <button
                  key={tab.key}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveTab(tab.key)}
                  className={`px-3 sm:px-4 py-1.5 rounded-[4px] text-xs font-medium whitespace-nowrap transition-colors cursor-pointer ${
                    isActive
                      ? "bg-[#0c0c0c] text-white"
                      : "text-[#0c0c0c]/75 hover:text-[#0c0c0c]"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Clean 1800px Responsive Skill Grid */}
        <div
          ref={gridRef}
          className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-3.5 md:gap-4"
        >
          {currentTab.items.map((item) => (
            <div
              key={item.id}
              className="skill-card group rounded-[8px] border border-black/10 bg-[#faf9f6] p-4 flex items-center gap-3.5 transition-all duration-200 hover:border-[#0c0c0c] hover:bg-white hover:-translate-y-0.5"
            >
              <div className="w-10 h-10 rounded-[6px] border border-black/10 bg-white flex items-center justify-center p-2 shrink-0">
                <TechLogo
                  name={item.logoName}
                  icon={item.icon}
                  slug={item.slug}
                  className="w-5 h-5 object-contain"
                />
              </div>
              <div className="min-w-0">
                <span className="block text-[10px] font-mono text-black/40 leading-none mb-1">
                  {item.index}
                </span>
                <span className="block text-sm font-semibold text-[#0c0c0c] truncate">
                  {item.label}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Education Credentials Strip */}
        <div className="mt-12 md:mt-16 pt-10 border-t border-black/10">
          <span className="inline-flex items-center gap-2 text-[10px] font-mono uppercase tracking-[0.12em] text-[#525252] mb-5">
            <span className="w-1.5 h-1.5 rounded-full bg-[#ff4d1c]" aria-hidden="true" />
            <span>Education &amp; Foundation</span>
          </span>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
            {EDUCATION_LIST.map((edu) => (
              <div
                key={edu.degree}
                className="rounded-[8px] border border-black/10 bg-[#faf9f6] p-6 flex flex-col justify-between"
              >
                <div>
                  <span className="text-xs font-mono font-semibold text-[#ff4d1c]">
                    {edu.period}
                  </span>
                  <h3 className="mt-1.5 text-lg sm:text-xl font-semibold tracking-[-0.02em] text-[#0c0c0c]">
                    {edu.degree}
                  </h3>
                  <p className="text-xs sm:text-sm font-medium text-[#0c0c0c]/75 mt-0.5">
                    {edu.school}
                  </p>
                </div>
                <p className="mt-3 text-xs sm:text-sm text-[#525252] leading-relaxed">
                  {edu.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default EducationSkills;
