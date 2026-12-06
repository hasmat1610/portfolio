"use client";

import gsap from "gsap";
import { useEffect, useRef, useState } from "react";
import { TechLogo } from "../../shared/tech-logo";

type EcosystemKey = "react" | "wordpress" | "ui";

type CanvasItem = {
  id: string;
  index: string;
  label: string;
  logoName: string;
  icon?: string;
  slug?: string;
  bg?: string;
  scatter: { x: number; y: number; r: number };
};

const REACT_ITEMS: CanvasItem[] = [
  { id: "react", index: "01", label: "react.js", logoName: "React.js", icon: "/images/home/education-skill/react-icon.svg", bg: "#0f172a", scatter: { x: -240, y: -55, r: -14 } },
  { id: "next", index: "02", label: "next.js", logoName: "Next.js", icon: "/images/home/education-skill/next-icon.svg", bg: "#ffffff", scatter: { x: -110, y: 45, r: 10 } },
  { id: "router", index: "03", label: "react router", logoName: "React Router", slug: "reactrouter", bg: "#ffffff", scatter: { x: 35, y: -70, r: -8 } },
  { id: "redux", index: "04", label: "redux toolkit", logoName: "Redux Toolkit", slug: "redux", bg: "#ffffff", scatter: { x: 185, y: -35, r: 15 } },
  { id: "zustand", index: "05", label: "zustand", logoName: "Zustand", bg: "#ffffff", scatter: { x: 260, y: 60, r: -12 } },
  { id: "tanstack", index: "06", label: "tanstack query", logoName: "TanStack Query", slug: "reactquery", bg: "#ffffff", scatter: { x: -250, y: 80, r: 12 } },
  { id: "framer", index: "07", label: "framer motion", logoName: "Framer Motion", icon: "/images/home/education-skill/framer-icon.svg", bg: "#0055ff", scatter: { x: -120, y: -60, r: -10 } },
  { id: "gsap", index: "08", label: "gsap", logoName: "GSAP", slug: "gsap", bg: "#ffffff", scatter: { x: 15, y: 75, r: 9 } },
  { id: "rhf", index: "09", label: "hook form", logoName: "React Hook Form", slug: "reacthookform", bg: "#ffffff", scatter: { x: 140, y: 55, r: -16 } },
  { id: "zod", index: "10", label: "zod", logoName: "Zod", slug: "zod", bg: "#ffffff", scatter: { x: -195, y: 15, r: 14 } },
  { id: "axios", index: "11", label: "axios", logoName: "Axios", slug: "axios", bg: "#ffffff", scatter: { x: 75, y: -15, r: -11 } },
  { id: "lucide", index: "12", label: "lucide react", logoName: "Lucide React", slug: "lucide", bg: "#ffffff", scatter: { x: 235, y: -75, r: 11 } },
  { id: "shadcn", index: "13", label: "shadcn/ui", logoName: "shadcn/ui", slug: "shadcnui", bg: "#ffffff", scatter: { x: -75, y: 85, r: -7 } },
  { id: "recharts", index: "14", label: "recharts", logoName: "Recharts", bg: "#ffffff", scatter: { x: 195, y: 85, r: 8 } },
  { id: "r3f", index: "15", label: "three fiber", logoName: "React Three Fiber", slug: "threedotjs", bg: "#ffffff", scatter: { x: -25, y: -30, r: 6 } },
];

const WORDPRESS_ITEMS: CanvasItem[] = [
  { id: "wp", index: "01", label: "wordpress", logoName: "WordPress", icon: "/images/home/education-skill/wordpress-icon.svg", bg: "#ffffff", scatter: { x: -240, y: -55, r: -12 } },
  { id: "gutenberg", index: "02", label: "gutenberg", logoName: "Gutenberg", slug: "gutenberg", bg: "#ffffff", scatter: { x: -110, y: 45, r: 10 } },
  { id: "elementor", index: "03", label: "elementor", logoName: "Elementor", slug: "elementor", bg: "#ffffff", scatter: { x: 35, y: -70, r: -8 } },
  { id: "wpbakery", index: "04", label: "wpbakery", logoName: "WPBakery", bg: "#ffffff", scatter: { x: 185, y: -35, r: 15 } },
  { id: "spectra", index: "05", label: "spectra", logoName: "Spectra", bg: "#ffffff", scatter: { x: 260, y: 60, r: -12 } },
  { id: "kadence", index: "06", label: "kadence", logoName: "Kadence Blocks", bg: "#ffffff", scatter: { x: -250, y: 80, r: 12 } },
  { id: "acf", index: "07", label: "acf pro", logoName: "ACF Pro", bg: "#ffffff", scatter: { x: -120, y: -60, r: -10 } },
  { id: "scf", index: "08", label: "scf", logoName: "Secure Custom Fields", bg: "#ffffff", scatter: { x: 15, y: 75, r: 9 } },
  { id: "woo", index: "09", label: "woocommerce", logoName: "WooCommerce", slug: "woocommerce", bg: "#ffffff", scatter: { x: 140, y: 55, r: -16 } },
  { id: "cf7", index: "10", label: "contact form 7", logoName: "Contact Form 7", bg: "#ffffff", scatter: { x: -195, y: 15, r: 14 } },
  { id: "gravity", index: "11", label: "gravity forms", logoName: "Gravity Forms", bg: "#ffffff", scatter: { x: 75, y: -15, r: -11 } },
  { id: "yoast", index: "12", label: "yoast seo", logoName: "Yoast SEO", slug: "yoast", bg: "#ffffff", scatter: { x: 235, y: -75, r: 11 } },
  { id: "rankmath", index: "13", label: "rank math", logoName: "Rank Math", bg: "#ffffff", scatter: { x: -75, y: 85, r: -7 } },
  { id: "smtp", index: "14", label: "wp mail smtp", logoName: "WP Mail SMTP", bg: "#ffffff", scatter: { x: 195, y: 85, r: 8 } },
  { id: "rocket", index: "15", label: "wp rocket", logoName: "WP Rocket", bg: "#ffffff", scatter: { x: -25, y: -30, r: 6 } },
  { id: "litespeed", index: "16", label: "litespeed", logoName: "LiteSpeed Cache", bg: "#ffffff", scatter: { x: -270, y: -15, r: -9 } },
  { id: "webp", index: "17", label: "webp optim", logoName: "WebP Optimization", bg: "#ffffff", scatter: { x: 120, y: -50, r: 7 } },
  { id: "wpgraphql", index: "18", label: "wpgraphql", logoName: "WPGraphQL", bg: "#ffffff", scatter: { x: -150, y: 55, r: -13 } },
];

const UI_ITEMS: CanvasItem[] = [
  { id: "tailwind", index: "01", label: "tailwind css", logoName: "Tailwind CSS", icon: "/images/home/education-skill/tailwind-icon.svg", bg: "#0f172a", scatter: { x: -230, y: -50, r: -12 } },
  { id: "bootstrap", index: "02", label: "bootstrap", logoName: "Bootstrap", icon: "/images/home/education-skill/bootstrap-icon.svg", bg: "#ffffff", scatter: { x: -100, y: 45, r: 10 } },
  { id: "scss", index: "03", label: "scss", logoName: "SCSS", icon: "/images/home/education-skill/sass-icon.svg", bg: "#ffffff", scatter: { x: 40, y: -65, r: -8 } },
  { id: "html5", index: "04", label: "html5", logoName: "HTML5", icon: "/images/home/education-skill/html-icon.svg", bg: "#ffffff", scatter: { x: 180, y: -35, r: 14 } },
  { id: "css3", index: "05", label: "css3", logoName: "CSS3", icon: "/images/home/education-skill/css-icon.svg", bg: "#ffffff", scatter: { x: 250, y: 55, r: -11 } },
  { id: "lottie", index: "06", label: "lottie", logoName: "Lottie", slug: "lottiefiles", bg: "#ffffff", scatter: { x: -240, y: 75, r: 12 } },
  { id: "aos", index: "07", label: "aos", logoName: "AOS", bg: "#ffffff", scatter: { x: -110, y: -55, r: -10 } },
  { id: "lenis", index: "08", label: "lenis", logoName: "Lenis", bg: "#ffffff", scatter: { x: 20, y: 70, r: 9 } },
  { id: "swiper", index: "09", label: "swiper.js", logoName: "Swiper.js", slug: "swiper", bg: "#ffffff", scatter: { x: 145, y: 50, r: -15 } },
  { id: "three", index: "10", label: "three.js", logoName: "Three.js", slug: "threedotjs", bg: "#ffffff", scatter: { x: -185, y: 15, r: 13 } },
  { id: "figma", index: "11", label: "figma", logoName: "Figma", icon: "/images/home/education-skill/figma-icon.svg", bg: "#111111", scatter: { x: 80, y: -15, r: -10 } },
  { id: "adobexd", index: "12", label: "adobe xd", logoName: "Adobe XD", icon: "/images/home/education-skill/adobe-icon.svg", bg: "#ffffff", scatter: { x: 220, y: -70, r: 11 } },
  { id: "sketch", index: "13", label: "sketch", logoName: "Sketch", icon: "/images/home/education-skill/sketch-icon.svg", bg: "#ffffff", scatter: { x: -70, y: 80, r: -7 } },
  { id: "invision", index: "14", label: "invision", logoName: "InVision", icon: "/images/home/education-skill/invision-icon.svg", bg: "#ffffff", scatter: { x: 185, y: 80, r: 8 } },
];

const EXPERIENCE_ITEMS: CanvasItem[] = [
  { id: "techuz", index: "01", label: "techuz · 2023–now", logoName: "React.js", icon: "/images/home/education-skill/react-icon.svg", bg: "#0f172a", scatter: { x: -210, y: -40, r: -12 } },
  { id: "nyusoft", index: "02", label: "nyusoft · 2021–23", logoName: "WordPress", icon: "/images/home/education-skill/wordpress-icon.svg", bg: "#ffffff", scatter: { x: -75, y: 50, r: 10 } },
  { id: "citrusbug", index: "03", label: "citrusbug · 2018–21", logoName: "HTML5", icon: "/images/home/education-skill/html-icon.svg", bg: "#ffffff", scatter: { x: 80, y: -55, r: -9 } },
  { id: "xplora", index: "04", label: "web design · 2017", logoName: "Figma", icon: "/images/home/education-skill/figma-icon.svg", bg: "#111111", scatter: { x: 205, y: 35, r: 14 } },
  { id: "rcti", index: "05", label: "diploma ce · 2014–17", logoName: "CSS3", icon: "/images/home/education-skill/css-icon.svg", bg: "#ffffff", scatter: { x: -135, y: 75, r: 8 } },
];

const TABS: { key: EcosystemKey; label: string; items: CanvasItem[] }[] = [
  { key: "react", label: "React.js", items: REACT_ITEMS },
  { key: "wordpress", label: "WordPress", items: WORDPRESS_ITEMS },
  { key: "ui", label: "UI Ecosystem", items: UI_ITEMS },
];

const EducationSkills = () => {
  const [activeTab, setActiveTab] = useState<EcosystemKey>("react");
  const [showExperience, setShowExperience] = useState(false);
  const [autoLayout, setAutoLayout] = useState(true);
  const [dragOffsets, setDragOffsets] = useState<Record<string, { x: number; y: number }>>({});
  const dragRef = useRef<{
    id: string;
    startX: number;
    startY: number;
    origX: number;
    origY: number;
  } | null>(null);
  const canvasRef = useRef<HTMLDivElement>(null);

  const currentTab = TABS.find((t) => t.key === activeTab) ?? TABS[0];
  const items = showExperience ? EXPERIENCE_ITEMS : currentTab.items;

  useEffect(() => {
    if (autoLayout) {
      setDragOffsets({});
    }
    if (!canvasRef.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".canvas-tile",
        { scale: 0.94 },
        { scale: 1, duration: 0.35, stagger: 0.015, ease: "back.out(1.4)" }
      );
    }, canvasRef);
    return () => ctx.revert();
  }, [autoLayout, activeTab, showExperience]);

  const handlePointerDown = (
    e: React.PointerEvent<HTMLDivElement>,
    item: CanvasItem
  ) => {
    if (autoLayout) {
      setAutoLayout(false);
    }
    const current = dragOffsets[item.id] ?? {
      x: autoLayout ? 0 : item.scatter.x,
      y: autoLayout ? 0 : item.scatter.y,
    };
    dragRef.current = {
      id: item.id,
      startX: e.clientX,
      startY: e.clientY,
      origX: current.x,
      origY: current.y,
    };
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragRef.current) return;
    const { id, startX, startY, origX, origY } = dragRef.current;
    const dx = e.clientX - startX;
    const dy = e.clientY - startY;
    setDragOffsets((prev) => ({
      ...prev,
      [id]: { x: origX + dx, y: origY + dy },
    }));
  };

  const handlePointerUp = () => {
    dragRef.current = null;
  };

  // Chunk into rows of 6 for Auto Layout spacing badges
  const rows: CanvasItem[][] = [];
  for (let i = 0; i < items.length; i += 6) {
    rows.push(items.slice(i, i + 6));
  }

  return (
    <section
      id="education"
      className="bg-white text-[#111111] border-t border-black/10 py-20 md:py-28"
    >
      <div className="w-full px-5 md:px-8 max-w-[1800px] mx-auto">
        {/* Centered Header */}
        <div className="flex flex-col items-center text-center mb-10 md:mb-12">
          <span className="inline-block -rotate-2 px-4 py-1.5 rounded-full border-2 border-[#111111] bg-white text-xs font-bold shadow-[2px_2px_0_#111111] mb-5">
            Technical Skills
          </span>
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-[-0.04em] leading-[1.03]">
            <span className="text-[#111111]">Everything in its place.</span>{" "}
            <span className="text-[#999999]">Mostly.</span>
          </h2>
          <p className="mt-3 max-w-xl text-xs sm:text-sm text-[#525252]">
            Browse my <span className="font-semibold text-[#111111]">React.js</span>,{" "}
            <span className="font-semibold text-[#111111]">WordPress</span> &amp;{" "}
            <span className="font-semibold text-[#111111]">UI</span> stack.
            Click any tile or drag them around the Figma-style canvas to explore.
          </p>
        </div>

        {/* Interactive Dotted Canvas */}
        <div
          ref={canvasRef}
          className="relative rounded-3xl border border-black/10 bg-[#fcfcfc] p-5 sm:p-8 min-h-[440px] flex flex-col justify-between overflow-hidden shadow-[0_12px_40px_-20px_rgba(0,0,0,0.08)]"
          style={{
            backgroundImage:
              "radial-gradient(rgba(0,0,0,0.11) 1px, transparent 1px)",
            backgroundSize: "18px 18px",
          }}
        >
          {/* Top Bar Controls */}
          <div className="relative z-20 flex flex-wrap items-center justify-between gap-4 mb-8">
            {/* Left 3-Part Ecosystem Switcher */}
            <div className="inline-flex flex-wrap items-center rounded-full border-2 border-[#111111] bg-white p-1 shadow-[2px_2px_0_#111111]">
              {TABS.map((tab) => (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() => {
                    setShowExperience(false);
                    setActiveTab(tab.key);
                  }}
                  className={`px-3.5 sm:px-4 py-1 rounded-full text-xs font-bold transition-colors cursor-pointer ${
                    !showExperience && activeTab === tab.key
                      ? "bg-[#111111] text-white"
                      : "text-[#111111] hover:bg-black/5"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {/* Right Toggle: Experience */}
            <button
              type="button"
              onClick={() => setShowExperience((prev) => !prev)}
              className="inline-flex items-center gap-2.5 rounded-full border-2 border-[#111111] bg-white px-3.5 py-1.5 text-xs font-bold shadow-[2px_2px_0_#111111] cursor-pointer hover:-translate-y-0.5 transition-transform"
            >
              <span>Experience</span>
              <span
                className={`inline-flex items-center w-9 h-5 rounded-full p-0.5 transition-colors duration-200 ${
                  showExperience ? "bg-[#ff4d1c]" : "bg-black/20"
                }`}
              >
                <span
                  className={`w-4 h-4 rounded-full bg-white shadow transition-transform duration-200 ${
                    showExperience ? "translate-x-4" : "translate-x-0"
                  }`}
                />
              </span>
            </button>
          </div>

          {/* Canvas Tiles */}
          <div className="relative z-10 flex-1 flex flex-col items-center justify-center gap-7 py-4">
            {rows.map((row, rowIdx) => (
              <div
                key={`${activeTab}-${rowIdx}`}
                className="flex flex-wrap items-center justify-center gap-y-5"
              >
                {row.map((item, itemIdx) => {
                  const customOffset = dragOffsets[item.id];
                  const tx = autoLayout
                    ? 0
                    : customOffset?.x ?? item.scatter.x * 0.45;
                  const ty = autoLayout
                    ? 0
                    : customOffset?.y ?? item.scatter.y * 0.55;
                  const rot = autoLayout ? 0 : item.scatter.r;

                  return (
                    <div key={item.id} className="inline-flex items-center">
                      {/* Tile */}
                      <div
                        onPointerDown={(e) => handlePointerDown(e, item)}
                        onPointerMove={handlePointerMove}
                        onPointerUp={handlePointerUp}
                        style={{
                          transform: `translate3d(${tx}px, ${ty}px, 0) rotate(${rot}deg)`,
                        }}
                        className="canvas-tile group flex flex-col items-center cursor-grab active:cursor-grabbing select-none transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
                      >
                        <div
                          style={{ backgroundColor: item.bg ?? "#ffffff" }}
                          className="w-14 h-14 sm:w-[60px] sm:h-[60px] rounded-2xl border border-black/10 shadow-[0_6px_16px_-6px_rgba(0,0,0,0.2)] flex items-center justify-center p-2.5 group-hover:-translate-y-1 group-hover:scale-105 transition-transform duration-200"
                        >
                          <TechLogo
                            name={item.logoName}
                            icon={item.icon}
                            slug={item.slug}
                            className="w-8 h-8 object-contain pointer-events-none"
                          />
                        </div>
                        <span className="mt-1.5 text-[9px] font-mono text-black/45 whitespace-nowrap">
                          <span className="text-black/30 mr-1">{item.index}</span>
                          {item.label}
                        </span>
                      </div>

                      {/* Figma-style "32" Spacing Badge between items in Auto Layout */}
                      {itemIdx < row.length - 1 && (
                        <div
                          className={`hidden sm:flex items-center mx-0.5 -mt-4 transition-opacity duration-300 ${
                            autoLayout ? "opacity-100" : "opacity-0 pointer-events-none"
                          }`}
                          aria-hidden="true"
                        >
                          <span className="w-1.5 h-[1px] bg-[#2563eb]/60" />
                          <span className="px-1.5 py-0.5 rounded bg-[#2563eb] text-white text-[9px] font-mono font-bold leading-none">
                            32
                          </span>
                          <span className="w-1.5 h-[1px] bg-[#2563eb]/60" />
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default EducationSkills;
