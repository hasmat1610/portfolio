"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { TechLogo } from "../../shared/tech-logo";

const PILL_TAGS_TOP = ["UI/UX DESIGN"];
const PILL_TAGS_BOTTOM = ["REACT & NEXT.JS", "WORDPRESS"];

const PORTFOLIO_REEL_IMAGES = [
  { src: "/images/work/insyd.webp", alt: "Insyd portfolio project" },
  { src: "/images/work/modenx.webp", alt: "Modenx portfolio project" },
  { src: "/images/work/divorcex.webp", alt: "Divorcex portfolio project" },
  { src: "/images/work/collegeease.webp", alt: "CollegeEase portfolio project" },
  { src: "/images/work/mukandsumi.webp", alt: "Mukand Sumi portfolio project" },
  { src: "/images/work/theomkargroup.webp", alt: "The Omkar Group portfolio project" },
];

type TechItem = {
  name: string;
  icon?: string;
  slug?: string;
};

const CORE_TECH_STACK: TechItem[] = [
  // React.js ecosystem
  { name: "React.js", icon: "/images/home/education-skill/react-icon.svg" },
  { name: "Next.js", icon: "/images/home/education-skill/next-icon.svg" },
  { name: "React Router", slug: "reactrouter" },
  { name: "Redux Toolkit", slug: "redux" },
  { name: "Zustand" },
  { name: "TanStack Query", slug: "reactquery" },
  { name: "Framer Motion", icon: "/images/home/education-skill/framer-icon.svg" },
  { name: "GSAP" },
  { name: "React Hook Form", slug: "reacthookform" },
  { name: "Zod", slug: "zod" },
  { name: "Axios", slug: "axios" },
  { name: "Lucide React", slug: "lucide" },
  { name: "shadcn/ui", slug: "shadcnui" },
  { name: "Recharts" },
  { name: "React Three Fiber", slug: "threedotjs" },

  // WordPress ecosystem
  { name: "WordPress", icon: "/images/home/education-skill/wordpress-icon.svg" },
  { name: "Gutenberg", slug: "gutenberg" },
  { name: "Elementor", slug: "elementor" },
  { name: "WPBakery" },
  { name: "Spectra" },
  { name: "Kadence Blocks" },
  { name: "ACF Pro" },
  { name: "Secure Custom Fields" },
  { name: "WooCommerce", slug: "woocommerce" },
  { name: "Contact Form 7" },
  { name: "Gravity Forms" },
  { name: "Yoast SEO", slug: "yoast" },
  { name: "Rank Math" },
  { name: "WP Mail SMTP" },
  { name: "WP Rocket" },
  { name: "LiteSpeed Cache" },
  { name: "WebP Optimization" },
  { name: "WPGraphQL" },

  // UI ecosystem
  { name: "Tailwind CSS", icon: "/images/home/education-skill/tailwind-icon.svg" },
  { name: "Bootstrap", icon: "/images/home/education-skill/bootstrap-icon.svg" },
  { name: "SCSS", icon: "/images/home/education-skill/sass-icon.svg" },
  { name: "HTML5", icon: "/images/home/education-skill/html-icon.svg" },
  { name: "CSS3", icon: "/images/home/education-skill/css-icon.svg" },
  { name: "Lottie", slug: "lottiefiles" },
  { name: "AOS" },
  { name: "Lenis" },
  { name: "Swiper.js", slug: "swiper" },
  { name: "Three.js", slug: "threedotjs" },
  { name: "Figma", icon: "/images/home/education-skill/figma-icon.svg" },
  { name: "Adobe XD", icon: "/images/home/education-skill/adobe-icon.svg" },
  { name: "Sketch", icon: "/images/home/education-skill/sketch-icon.svg" },
  { name: "InVision", icon: "/images/home/education-skill/invision-icon.svg" },
];

const TechVectorLogo = ({ name }: { name: string }) => {
  const common = "w-5 h-5 md:w-[22px] md:h-[22px] shrink-0 text-[#0c0c0c]/80";

  switch (name) {
    case "React Router":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={common} aria-hidden="true">
          <circle cx="6" cy="12" r="2.5" stroke="currentColor" strokeWidth="1.8" />
          <circle cx="18" cy="6" r="2.5" stroke="currentColor" strokeWidth="1.8" />
          <circle cx="18" cy="18" r="2.5" stroke="currentColor" strokeWidth="1.8" />
          <path d="M8.5 11L15.5 7M8.5 13L15.5 17" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );
    case "Redux Toolkit":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={common} aria-hidden="true">
          <ellipse cx="12" cy="12" rx="9" ry="4" transform="rotate(30 12 12)" stroke="currentColor" strokeWidth="1.6" />
          <ellipse cx="12" cy="12" rx="9" ry="4" transform="rotate(-30 12 12)" stroke="currentColor" strokeWidth="1.6" />
          <circle cx="12" cy="12" r="2" fill="currentColor" />
        </svg>
      );
    case "Zustand":
      return (
        <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5 md:w-[22px] md:h-[22px] shrink-0" aria-hidden="true">
          <circle cx="6.5" cy="7" r="3" fill="#6B4C35" />
          <circle cx="17.5" cy="7" r="3" fill="#6B4C35" />
          <circle cx="6.5" cy="7" r="1.4" fill="#D4A373" />
          <circle cx="17.5" cy="7" r="1.4" fill="#D4A373" />
          <circle cx="12" cy="13.5" r="7.5" fill="#78583A" />
          <ellipse cx="12" cy="15.5" rx="3.8" ry="2.8" fill="#E8D5B7" />
          <circle cx="9.2" cy="12" r="1.1" fill="#181818" />
          <circle cx="14.8" cy="12" r="1.1" fill="#181818" />
          <ellipse cx="12" cy="14.5" rx="1.4" ry="1" fill="#2B1D12" />
          <path d="M10.8 16.5C11.5 17.1 12.5 17.1 13.2 16.5" stroke="#2B1D12" strokeWidth="1.2" strokeLinecap="round" />
        </svg>
      );
    case "TanStack Query":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={common} aria-hidden="true">
          <circle cx="12" cy="12" r="8.5" stroke="currentColor" strokeWidth="1.7" />
          <path d="M7 14C9.5 11.5 14.5 11.5 17 14M8.5 10C10.5 8 13.5 8 15.5 10" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
        </svg>
      );
    case "GSAP":
      return (
        <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5 md:w-[22px] md:h-[22px] shrink-0" aria-hidden="true">
          <rect x="2" y="2" width="20" height="20" rx="5" fill="#0AE448" />
          <path d="M16.5 9.2C15.6 7.8 14 7 12 7C8.9 7 6.8 9.2 6.8 12C6.8 14.8 8.9 17 12 17C14.7 17 16.7 15.3 17 12.6H12.2V10.7" stroke="#0C0C0C" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "React Hook Form":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={common} aria-hidden="true">
          <rect x="4" y="4" width="16" height="16" rx="3" stroke="currentColor" strokeWidth="1.7" />
          <path d="M8 9H16M8 13H13M8 17H11" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
        </svg>
      );
    case "Zod":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={common} aria-hidden="true">
          <path d="M12 3L20 7.5V16.5L12 21L4 16.5V7.5L12 3Z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
          <path d="M8.5 9.5H15.5L8.5 14.5H15.5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "Axios":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={common} aria-hidden="true">
          <path d="M12 4L19 19H15.2L12 12L8.8 19H5L12 4Z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
        </svg>
      );
    case "Lucide React":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={common} aria-hidden="true">
          <path d="M12 3L14.5 9.5L21 12L14.5 14.5L12 21L9.5 14.5L3 12L9.5 9.5L12 3Z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
        </svg>
      );
    case "shadcn/ui":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={common} aria-hidden="true">
          <path d="M19 5L5 19M19 12L12 19" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
        </svg>
      );
    case "Recharts":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={common} aria-hidden="true">
          <path d="M5 19V11M10 19V7M15 19V13M20 19V5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    case "React Three Fiber":
    case "Three.js":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={common} aria-hidden="true">
          <path d="M12 3L21 19H3L12 3Z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
          <path d="M12 9L16.5 17H7.5L12 9Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
        </svg>
      );
    case "Spectra":
      return (
        <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5 md:w-[22px] md:h-[22px] shrink-0" aria-hidden="true">
          <rect x="2" y="2" width="20" height="20" rx="5" fill="#5733FF" />
          <path d="M15.5 8.5C15.5 7.4 14.2 6.5 12 6.5C9.8 6.5 8.5 7.5 8.5 8.8C8.5 10.3 10.2 10.9 12.2 11.4C14.2 11.9 15.8 12.6 15.8 14.3C15.8 15.9 14.3 17 12 17C9.7 17 8.2 16 8.2 14.5" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    case "Kadence Blocks":
      return (
        <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5 md:w-[22px] md:h-[22px] shrink-0" aria-hidden="true">
          <rect x="2" y="2" width="20" height="20" rx="4" fill="#0073E6" />
          <path d="M8 6.5V17.5M16 6.5L10.5 12L16 17.5" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "WPBakery":
      return (
        <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5 md:w-[22px] md:h-[22px] shrink-0" aria-hidden="true">
          <rect x="2" y="2" width="20" height="20" rx="4" fill="#0073AA" />
          <path d="M5.5 8L8 16L12 10L16 16L18.5 8" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "ACF Pro":
      return (
        <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5 md:w-[22px] md:h-[22px] shrink-0" aria-hidden="true">
          <rect x="2" y="2" width="20" height="20" rx="4" fill="#00E4BC" />
          <path d="M8.5 8.5L5.5 12L8.5 15.5M15.5 8.5L18.5 12L15.5 15.5M13.5 7.5L10.5 16.5" stroke="#0C0C0C" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "Secure Custom Fields":
      return (
        <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5 md:w-[22px] md:h-[22px] shrink-0" aria-hidden="true">
          <path d="M12 2.5L19.5 5.5V11.5C19.5 16.2 16.3 19.9 12 21.5C7.7 19.9 4.5 16.2 4.5 11.5V5.5L12 2.5Z" fill="#3858E9" />
          <path d="M9.5 12L11.2 13.7L14.8 10.1" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "WooCommerce":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={common} aria-hidden="true">
          <path d="M4 6H20L18.5 14H7L5.5 4H3" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="9" cy="18.5" r="1.5" fill="currentColor" />
          <circle cx="17" cy="18.5" r="1.5" fill="currentColor" />
        </svg>
      );
    case "Gravity Forms":
      return (
        <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5 md:w-[22px] md:h-[22px] shrink-0" aria-hidden="true">
          <rect x="2" y="2" width="20" height="20" rx="4" fill="#F15A29" />
          <path d="M16 9.5C15.1 8.3 13.7 7.5 12 7.5C9.2 7.5 7.2 9.5 7.2 12C7.2 14.5 9.2 16.5 12 16.5C14.4 16.5 16.2 15 16.5 12.5H12V10.5" stroke="#FFFFFF" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "Contact Form 7":
      return (
        <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5 md:w-[22px] md:h-[22px] shrink-0" aria-hidden="true">
          <rect x="2" y="2" width="20" height="20" rx="4" fill="#0085BA" />
          <path d="M5.5 8.5L12 13L18.5 8.5M5.5 8.5V15.5H18.5V8.5" stroke="#FFFFFF" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "WP Mail SMTP":
      return (
        <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5 md:w-[22px] md:h-[22px] shrink-0" aria-hidden="true">
          <rect x="2" y="2" width="20" height="20" rx="4" fill="#E27730" />
          <path d="M5.5 8.5L12 13L18.5 8.5M5.5 8.5V15.5H18.5V8.5" stroke="#FFFFFF" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "Rank Math":
      return (
        <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5 md:w-[22px] md:h-[22px] shrink-0" aria-hidden="true">
          <rect x="2" y="2" width="20" height="20" rx="4" fill="#6C5CE7" />
          <path d="M6.5 15.5L10 11.5L13 13.5L17.5 8.5M17.5 8.5H14.5M17.5 8.5V11.5" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "Yoast SEO":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={common} aria-hidden="true">
          <circle cx="10.5" cy="10.5" r="6" stroke="currentColor" strokeWidth="1.8" />
          <path d="M15 15L20 20" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    case "WP Rocket":
      return (
        <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5 md:w-[22px] md:h-[22px] shrink-0" aria-hidden="true">
          <rect x="2" y="2" width="20" height="20" rx="4" fill="#F56640" />
          <path d="M15.5 6.5C13.2 6.8 11 8.2 9.5 10.5L7.5 10.8L6.5 12.8L9 13.5L10.5 15L11.2 17.5L13.2 16.5L13.5 14.5C15.8 13 17.2 10.8 17.5 8.5L15.5 6.5Z" fill="#FFFFFF" />
          <circle cx="13.5" cy="10.5" r="1.1" fill="#F56640" />
        </svg>
      );
    case "LiteSpeed Cache":
      return (
        <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5 md:w-[22px] md:h-[22px] shrink-0" aria-hidden="true">
          <rect x="2" y="2" width="20" height="20" rx="4" fill="#0066B3" />
          <path d="M13.5 5L7 13H12L10.5 19L17 11H12L13.5 5Z" fill="#FFC107" />
        </svg>
      );
    case "WebP Optimization":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={common} aria-hidden="true">
          <rect x="3.5" y="5" width="17" height="14" rx="2" stroke="currentColor" strokeWidth="1.7" />
          <path d="M6.5 16L10.5 11.5L13.5 14.5L16 12L18.5 16" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="8.5" cy="9" r="1.2" fill="currentColor" />
        </svg>
      );
    case "WPGraphQL":
      return (
        <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5 md:w-[22px] md:h-[22px] shrink-0" aria-hidden="true">
          <polygon points="12,2.5 20.2,7.2 20.2,16.8 12,21.5 3.8,16.8 3.8,7.2" fill="#3F1F4E" />
          <polygon points="12,5.5 17.6,15.5 6.4,15.5" stroke="#E10098" strokeWidth="1.6" strokeLinejoin="round" />
          <circle cx="12" cy="5.5" r="1.4" fill="#E10098" />
          <circle cx="17.6" cy="15.5" r="1.4" fill="#E10098" />
          <circle cx="6.4" cy="15.5" r="1.4" fill="#E10098" />
        </svg>
      );
    case "Lenis":
      return (
        <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5 md:w-[22px] md:h-[22px] shrink-0" aria-hidden="true">
          <rect x="2" y="2" width="20" height="20" rx="5" fill="#141414" />
          <path d="M8.5 6.5V15.5C8.5 16.6 9.4 17.5 10.5 17.5H16" stroke="#FF98A2" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="15.5" cy="8.5" r="2" fill="#FF98A2" />
        </svg>
      );
    case "AOS":
      return (
        <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5 md:w-[22px] md:h-[22px] shrink-0" aria-hidden="true">
          <rect x="2" y="2" width="20" height="20" rx="5" fill="#0F172A" />
          <path d="M12 6L17 16H14.2L12 11.4L9.8 16H7L12 6Z" fill="#38BDF8" />
          <path d="M9.5 14H14.5" stroke="#38BDF8" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );
    case "Lottie":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={common} aria-hidden="true">
          <path d="M4 16C7 8 11 8 12 12C13 16 17 16 20 8" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );
    case "Swiper.js":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={common} aria-hidden="true">
          <rect x="6" y="5" width="12" height="14" rx="2" stroke="currentColor" strokeWidth="1.7" />
          <path d="M3 9V15M21 9V15" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 24 24" fill="none" className={common} aria-hidden="true">
          <circle cx="12" cy="12" r="7" stroke="currentColor" strokeWidth="1.8" />
        </svg>
      );
  }
};

const RealBrandLogo = ({ item }: { item: TechItem }) => {
  if (item.icon) {
    return (
      <Image
        src={item.icon}
        alt=""
        width={22}
        height={22}
        className="w-5 h-5 md:w-[22px] md:h-[22px] object-contain shrink-0"
      />
    );
  }

  if (item.slug) {
    return (
      <Image
        src={`/images/tech/${item.slug}.svg`}
        alt=""
        width={22}
        height={22}
        className="w-5 h-5 md:w-[22px] md:h-[22px] object-contain shrink-0"
      />
    );
  }

  return <TechVectorLogo name={item.name} />;
};

const HeroSection = () => {
  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % PORTFOLIO_REEL_IMAGES.length);
    }, 1200);
    return () => clearInterval(interval);
  }, []);

  return (
    <section
      aria-label="Hero Banner"
      className="relative overflow-hidden bg-[#faf9f6] text-[#0c0c0c] pt-20 md:pt-24 min-h-dvh flex flex-col justify-between cv"
    >
      {/* Subtle 2% Opacity AI Tool Watermark Logos */}
      <div
        aria-hidden="true"
        className="pointer-events-none select-none absolute inset-0 overflow-hidden"
      >
        {/* Top-Left: ChatGPT / OpenAI */}
        <Image
          src="/images/ai/openai.svg"
          alt=""
          width={144}
          height={144}
          className="absolute top-24 sm:top-28 left-6 sm:left-20 md:left-[12%] lg:left-[14%] w-20 h-20 sm:w-28 sm:h-28 lg:w-32 lg:h-32 object-contain opacity-[0.02] -rotate-6"
        />

        {/* Top-Right: Claude */}
        <Image
          src="/images/ai/claude.svg"
          alt=""
          width={144}
          height={144}
          className="absolute top-24 sm:top-28 right-6 sm:right-20 md:right-[12%] lg:right-[15%] w-20 h-20 sm:w-28 sm:h-28 lg:w-32 lg:h-32 object-contain opacity-[0.02] rotate-6"
        />

        {/* Bottom-Left: Cursor */}
        <Image
          src="/images/ai/cursor.svg"
          alt=""
          width={144}
          height={144}
          className="absolute bottom-28 sm:bottom-32 left-6 sm:left-20 md:left-[11%] lg:left-[13%] w-20 h-20 sm:w-28 sm:h-28 lg:w-32 lg:h-32 object-contain opacity-[0.02] rotate-6"
        />

        {/* Bottom-Right: Antigravity */}
        <Image
          src="/images/ai/antigravity.svg"
          alt=""
          width={144}
          height={144}
          className="absolute bottom-28 sm:bottom-32 right-6 sm:right-20 md:right-[11%] lg:right-[13%] w-20 h-20 sm:w-28 sm:h-28 lg:w-32 lg:h-32 object-contain opacity-[0.02] -rotate-6"
        />
      </div>

      {/* Main Editorial Centerpiece */}
      <div className="w-full px-5 md:px-8 flex-1 flex flex-col items-center justify-center py-8 md:py-10">
        <div className="w-full max-w-6xl mx-auto flex flex-col items-center text-center">
          {/* 3-Line Editorial Headline */}
          <h1 className="w-full flex flex-col items-center font-semibold tracking-[-0.045em] leading-[0.94] text-[#0c0c0c] text-[clamp(2.6rem,7.8vw,6.5rem)] select-none">
            {/* Line 1: I craft + Stacked Pill Badges */}
            <span className="inline-flex flex-wrap items-end justify-center gap-x-3 md:gap-x-4 gap-y-2">
              <span>I craft</span>
              <span className="inline-flex flex-col items-start gap-1 pb-1.5 md:pb-2.5">
                <span className="inline-flex items-center gap-1">
                  {PILL_TAGS_TOP.map((tag) => (
                    <span
                      key={tag}
                      className="px-2.5 py-[3px] rounded-full border border-black/45 text-[9px] md:text-[10px] font-medium tracking-[0.04em] uppercase leading-none text-[#0c0c0c]"
                    >
                      {tag}
                    </span>
                  ))}
                </span>
                <span className="inline-flex items-center gap-1">
                  {PILL_TAGS_BOTTOM.map((tag) => (
                    <span
                      key={tag}
                      className="px-2.5 py-[3px] rounded-full border border-black/45 text-[9px] md:text-[10px] font-medium tracking-[0.04em] uppercase leading-none text-[#0c0c0c]"
                    >
                      {tag}
                    </span>
                  ))}
                </span>
              </span>
            </span>

            {/* Line 2: interfaces + Inline Portfolio Reel + people */}
            <span className="inline-flex items-center justify-center gap-2.5 sm:gap-4 md:gap-5 mt-1 md:mt-1.5">
              <span>interfaces</span>
              <span
                aria-label="Portfolio showcase reel"
                className="relative inline-block w-[96px] h-[56px] sm:w-[155px] sm:h-[90px] md:w-[196px] md:h-[112px] lg:w-[224px] lg:h-[126px] rounded-[3px] overflow-hidden bg-[#141414] shrink-0 align-middle"
              >
                {PORTFOLIO_REEL_IMAGES.map((item, idx) => {
                  const isActive = idx === activeSlide;
                  return (
                    <Image
                      key={item.src}
                      src={item.src}
                      alt={item.alt}
                      fill
                      sizes="(max-width: 640px) 96px, (max-width: 768px) 155px, 224px"
                      priority={idx === 0}
                      className={`object-cover transition-all duration-500 ease-out ${
                        isActive
                          ? "opacity-100 scale-105"
                          : "opacity-0 scale-100"
                      }`}
                    />
                  );
                })}
              </span>
              <span>people</span>
            </span>

            {/* Line 3 */}
            <span className="mt-0.5 md:mt-1">can&apos;t scroll past</span>
          </h1>

          {/* 2-Line Centered Subtitle */}
          <div className="mt-7 md:mt-9 max-w-xl mx-auto space-y-0.5">
            <p className="text-xs sm:text-sm md:text-[15px] font-medium text-[#181818] leading-snug">
              Senior UI Developer crafting responsive, pixel-perfect web experiences.
            </p>
            <p className="text-xs sm:text-sm md:text-[15px] font-medium text-[#181818] leading-snug">
              <span className="text-[#ff4d1c] font-semibold">
                8.8+ years of UI/UX &amp; frontend craft
              </span>{" "}
              delivering 40% faster builds
            </p>
          </div>
        </div>
      </div>

      {/* Bottom Core Tech Stack Strip */}
      <div className="w-full bg-[#faf9f6]">
        <div className="w-full px-5 md:px-8 py-5 md:py-6 flex items-center gap-6 md:gap-10">
          {/* Left Badge */}
          <div className="flex items-center gap-3 shrink-0 pr-6 md:pr-8 border-r border-black/10">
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
            <div className="text-[10px] font-semibold uppercase tracking-[0.06em] leading-tight text-[#0c0c0c]/85">
              <div>Core</div>
              <div>Tech Stack</div>
            </div>
          </div>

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
            <div className="flex w-max items-center gap-10 md:gap-14 animate-hero-marquee">
              {[0, 1].map((dup) => (
                <div key={dup} className="flex items-center gap-10 md:gap-14 shrink-0">
                  {CORE_TECH_STACK.map((item) => (
                    <div
                      key={`${dup}-${item.name}`}
                      className="inline-flex items-center gap-2.5 shrink-0 text-[#0c0c0c]/85 hover:text-[#0c0c0c] transition-colors"
                    >
                      <TechLogo name={item.name} icon={item.icon} slug={item.slug} />
                      <span className="text-lg md:text-xl font-bold tracking-tight">
                        {item.name}
                      </span>
                    </div>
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
