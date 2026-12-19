"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useRef, useState } from "react";
import { TechLogo } from "../../shared/tech-logo";

gsap.registerPlugin(ScrollTrigger);

type EcosystemKey = "react" | "wordpress" | "ui" | "workflow";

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
  { id: "typescript", index: "03", label: "TypeScript", logoName: "TypeScript", slug: "typescript" },
  { id: "javascript", index: "04", label: "JavaScript (ES6+)", logoName: "JavaScript (ES6+)", slug: "javascript" },
  { id: "astro", index: "05", label: "Astro", logoName: "Astro", slug: "astro" },
  { id: "router", index: "06", label: "React Router", logoName: "React Router", slug: "reactrouter" },
  { id: "redux", index: "07", label: "Redux Toolkit", logoName: "Redux Toolkit", slug: "redux" },
  { id: "zustand", index: "08", label: "Zustand", logoName: "Zustand" },
  { id: "tanstack", index: "09", label: "TanStack Query", logoName: "TanStack Query", slug: "reactquery" },
  { id: "rhf", index: "10", label: "React Hook Form", logoName: "React Hook Form", slug: "reacthookform" },
  { id: "zod", index: "11", label: "Zod", logoName: "Zod", slug: "zod" },
  { id: "shadcn", index: "12", label: "shadcn/ui", logoName: "shadcn/ui", slug: "shadcnui" },
  { id: "recharts", index: "13", label: "Recharts", logoName: "Recharts" },
  { id: "r3f", index: "14", label: "React Three Fiber", logoName: "React Three Fiber", slug: "threedotjs" },
  { id: "supabase", index: "15", label: "Supabase", logoName: "Supabase", slug: "supabase" },
  { id: "prisma", index: "16", label: "Prisma", logoName: "Prisma", slug: "prisma" },
  { id: "authjs", index: "17", label: "Auth.js", logoName: "Auth.js", icon: "/images/tech/authjs.png" },
  { id: "tanstack-table", index: "18", label: "TanStack Table", logoName: "TanStack Table", slug: "reactquery" },
];

const WORDPRESS_ITEMS: SkillItem[] = [
  { id: "custom-themes", index: "01", label: "Custom Themes (PHP)", logoName: "Custom Themes (PHP)", slug: "php" },
  { id: "gutenberg", index: "02", label: "Gutenberg", logoName: "Gutenberg", slug: "gutenberg" },
  { id: "elementor", index: "03", label: "Elementor", logoName: "Elementor", slug: "elementor" },
  { id: "spectra", index: "04", label: "Spectra", logoName: "Spectra", icon: "/images/tech/spectra.png" },
  { id: "kadence", index: "05", label: "Kadence Blocks", logoName: "Kadence Blocks", icon: "/images/tech/kadence.png" },
  { id: "acf", index: "06", label: "ACF Pro", logoName: "ACF Pro", icon: "/images/tech/acf.png" },
  { id: "woo", index: "07", label: "WooCommerce", logoName: "WooCommerce", slug: "woocommerce" },
  { id: "gravity", index: "08", label: "Gravity Forms", logoName: "Gravity Forms", icon: "/images/tech/gravityforms.png" },
  { id: "rankmath", index: "09", label: "Rank Math", logoName: "Rank Math", icon: "/images/tech/rankmath.png" },
  { id: "rocket", index: "10", label: "WP Rocket", logoName: "WP Rocket", icon: "/images/tech/wprocket.png" },
  { id: "wp-rest", index: "11", label: "WP REST API", logoName: "WP REST API", slug: "json" },
  { id: "wpgraphql", index: "12", label: "WPGraphQL", logoName: "WPGraphQL", icon: "/images/tech/wpgraphql.png" },
  { id: "headless-wp", index: "13", label: "Headless WordPress", logoName: "Headless WordPress", icon: "/images/home/education-skill/wordpress-icon.svg" },
  { id: "mysql", index: "14", label: "MySQL", logoName: "MySQL", slug: "mysql" },
  { id: "composer", index: "15", label: "Composer", logoName: "Composer", slug: "composer" },
];

const UI_ITEMS: SkillItem[] = [
  { id: "tailwind", index: "01", label: "Tailwind CSS", logoName: "Tailwind CSS", icon: "/images/home/education-skill/tailwind-icon.svg" },
  { id: "bootstrap", index: "02", label: "Bootstrap", logoName: "Bootstrap", icon: "/images/home/education-skill/bootstrap-icon.svg" },
  { id: "scss", index: "03", label: "SCSS", logoName: "SCSS", icon: "/images/home/education-skill/sass-icon.svg" },
  { id: "html5", index: "04", label: "HTML5", logoName: "HTML5", icon: "/images/home/education-skill/html-icon.svg" },
  { id: "css3", index: "05", label: "CSS3", logoName: "CSS3", icon: "/images/home/education-skill/css-icon.svg" },
  { id: "gsap-ui", index: "06", label: "GSAP", logoName: "GSAP", slug: "gsap" },
  { id: "motion-dev", index: "07", label: "Motion (Framer Motion)", logoName: "Motion (Framer Motion)", icon: "/images/home/education-skill/framer-icon.svg" },
  { id: "lottie", index: "08", label: "Lottie", logoName: "Lottie", slug: "lottiefiles" },
  { id: "lenis", index: "09", label: "Lenis", logoName: "Lenis" },
  { id: "swiper", index: "10", label: "Swiper.js", logoName: "Swiper.js", slug: "swiper" },
  { id: "three", index: "11", label: "Three.js", logoName: "Three.js", slug: "threedotjs" },
  { id: "figma", index: "12", label: "Figma", logoName: "Figma", icon: "/images/home/education-skill/figma-icon.svg" },
  { id: "figma-mcp", index: "13", label: "Figma MCP", logoName: "Figma MCP", icon: "/images/home/education-skill/figma-icon.svg" },
  { id: "design-tokens", index: "14", label: "Design Tokens", logoName: "Design Tokens" },
  { id: "storybook", index: "15", label: "Storybook", logoName: "Storybook", slug: "storybook" },
];

const WORKFLOW_ITEMS: SkillItem[] = [
  { id: "git", index: "01", label: "Git", logoName: "Git", slug: "git" },
  { id: "github", index: "02", label: "GitHub", logoName: "GitHub", slug: "github" },
  { id: "vercel", index: "03", label: "Vercel", logoName: "Vercel", slug: "vercel" },
  { id: "vite", index: "04", label: "Vite", logoName: "Vite", slug: "vite" },
  { id: "playwright", index: "05", label: "Playwright", logoName: "Playwright", slug: "playwright" },
  { id: "vitest", index: "06", label: "Vitest", logoName: "Vitest", slug: "vitest" },
  { id: "pagespeed", index: "07", label: "Google PageSpeed", logoName: "Google PageSpeed", slug: "pagespeed" },
  { id: "cwv", index: "08", label: "Core Web Vitals", logoName: "Core Web Vitals" },
  { id: "wcag", index: "09", label: "WCAG 2.2", logoName: "WCAG 2.2" },
  { id: "wave", index: "10", label: "WAVE", logoName: "WAVE", icon: "/images/tech/wave.ico" },
  { id: "wpcli", index: "11", label: "WP-CLI", logoName: "WP-CLI" },
  { id: "devtools", index: "12", label: "Chrome DevTools", logoName: "Chrome DevTools", slug: "chrome" },
];

const TABS: { key: EcosystemKey; label: string; items: SkillItem[] }[] = [
  { key: "react", label: "React & Next.js", items: REACT_ITEMS },
  { key: "wordpress", label: "WordPress", items: WORDPRESS_ITEMS },
  { key: "ui", label: "UI & Animation", items: UI_ITEMS },
  { key: "workflow", label: "Workflow & QA", items: WORKFLOW_ITEMS },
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
  const sectionRef = useRef<HTMLElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  const currentTab = TABS.find((t) => t.key === activeTab) ?? TABS[0];

  useEffect(() => {
    const handleTabEvent = (e: Event) => {
      const next = (e as CustomEvent<EcosystemKey>).detail;
      if (next === "react" || next === "wordpress" || next === "ui" || next === "workflow") {
        setActiveTab(next);
      }
    };
    window.addEventListener("portfolio:select-skills-tab", handleTabEvent);
    return () =>
      window.removeEventListener("portfolio:select-skills-tab", handleTabEvent);
  }, []);

  useEffect(() => {
    const secEl = sectionRef.current;
    if (!secEl) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".skills-reveal",
        { y: 20, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          stagger: 0.08,
          ease: "power3.out",
          clearProps: "transform",
          scrollTrigger: {
            trigger: secEl,
            start: "top 80%",
            once: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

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
          scrollTrigger: {
            trigger: gridRef.current,
            start: "top 85%",
            once: true,
          },
        }
      );
    }, gridRef);

    return () => ctx.revert();
  }, [activeTab]);

  return (
    <section
      ref={sectionRef}
      id="education"
      aria-labelledby="skills-heading"
      className="bg-white text-[#0c0c0c] border-t border-black/10 py-20 md:py-28"
    >
      <div className="w-full px-5 md:px-8 max-w-[1800px] mx-auto">
        {/* Editorial Section Header */}
        <div className="skills-reveal flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 mb-10 md:mb-12 border-b border-black/10">
          <div>
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-none border border-black/45 text-[10px] font-medium tracking-[0.06em] uppercase leading-none text-[#0c0c0c] mb-4">
              <span className="w-1.5 h-1.5 rounded-full bg-[#ff4d1c]" aria-hidden="true" />
              <span>Technical Skills · {currentTab.items.length} Tools</span>
            </span>
            <h2
              id="skills-heading"
              className="text-4xl sm:text-5xl md:text-[56px] font-semibold tracking-[-0.04em] leading-[1.03] text-[#0c0c0c]"
            >
              Tech stack &amp; tools.{" "}
              <span className="text-[#737373]">Everything in its place.</span>
            </h2>
          </div>

          {/* Hero-Style Flat Ecosystem Switcher */}
          <div
            className="inline-flex flex-wrap items-center gap-1 rounded-none border border-black/15 bg-[#f2f1ed] p-1 self-start md:self-auto shrink-0 max-w-full"
            role="tablist"
            aria-label="Filter technical skills by ecosystem"
          >
            {TABS.map((tab) => {
              const isActive = activeTab === tab.key;
              return (
                <button
                  key={tab.key}
                  id={`skills-tab-${tab.key}`}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-controls="skills-tabpanel"
                  onClick={() => setActiveTab(tab.key)}
                  className={`px-3 sm:px-4 py-1.5 rounded-none text-xs font-medium whitespace-nowrap transition-colors cursor-pointer ${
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
          id="skills-tabpanel"
          ref={gridRef}
          role="tabpanel"
          aria-labelledby={`skills-tab-${activeTab}`}
          className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-3 md:gap-4"
        >
          {currentTab.items.map((item) => (
            <div
              key={item.id}
              className="skill-card group rounded-none border border-black/10 bg-[#faf9f6] px-4 py-3.5 flex items-center gap-3 transition-colors duration-200 hover:border-black/45 hover:bg-white"
            >
              <TechLogo
                name={item.logoName}
                icon={item.icon}
                slug={item.slug}
                className="w-5 h-5 object-contain shrink-0"
              />
              <div className="min-w-0">
                <span className="block text-[10px] font-mono text-black/60 leading-none mb-1">
                  {item.index}
                </span>
                <span className="block text-sm font-medium text-[#0c0c0c] truncate">
                  {item.label}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Education Credentials Strip */}
        <div className="skills-reveal mt-12 md:mt-16 pt-10 border-t border-black/10">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-none border border-black/45 text-[10px] font-medium uppercase tracking-[0.06em] leading-none text-[#0c0c0c] mb-5">
            <span className="w-1.5 h-1.5 rounded-full bg-[#ff4d1c]" aria-hidden="true" />
            <span>Education &amp; Foundation</span>
          </span>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
            {EDUCATION_LIST.map((edu) => (
              <div
                key={edu.degree}
                className="rounded-none border border-black/10 bg-[#faf9f6] p-6 flex flex-col justify-between"
              >
                <div>
                  <span className="text-xs font-mono font-semibold text-[#d9380b]">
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
