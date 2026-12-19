"use client";

import { X, ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";

const MENU_ROUTES = [
  { num: "01", label: "Home", id: "v2-hero" },
  { num: "02", label: "Work Wheel", id: "v2-work" },
  { num: "03", label: "Disciplines", id: "v2-disciplines" },
  { num: "04", label: "Selected Builds", id: "v2-recent" },
  { num: "05", label: "Process", id: "v2-process" },
  { num: "06", label: "About & Roles", id: "v2-about" },
  { num: "07", label: "FAQ", id: "v2-faq" },
];

export const OrangeAsterisk = ({
  className = "w-4 h-4",
}: {
  className?: string;
}) => (
  <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
    <path
      d="M12 2V22M3.34 7L20.66 17M20.66 7L3.34 17"
      stroke="currentColor"
      strokeWidth="3.2"
      strokeLinecap="round"
    />
  </svg>
);

export const V2Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [overDark, setOverDark] = useState(false);
  const [istTime, setIstTime] = useState("--:--");

  useEffect(() => {
    const updateClock = () => {
      try {
        setIstTime(
          new Intl.DateTimeFormat("en-GB", {
            timeZone: "Asia/Kolkata",
            hour: "2-digit",
            minute: "2-digit",
            hour12: false,
          }).format(new Date())
        );
      } catch {
        setIstTime("--:--");
      }
    };
    updateClock();
    const id = window.setInterval(updateClock, 20000);
    return () => window.clearInterval(id);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      const darkIds = ["v2-disciplines", "v2-faq", "v2-footer"];
      const probeY = 44;
      const heroDark =
        document.getElementById("v2-hero")?.getAttribute("data-v2-dark") === "true";
      const hitDark =
        heroDark ||
        darkIds.some((id) => {
          const el = document.getElementById(id);
          if (!el) return false;
          const r = el.getBoundingClientRect();
          return r.top <= probeY && r.bottom >= probeY;
        });
      setOverDark(hitDark);
    };
    const onSurface = (e: Event) => {
      const heroIsDark = Boolean((e as CustomEvent<boolean>).detail);
      if (heroIsDark) {
        setOverDark(true);
      } else {
        handleScroll();
      }
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("v2:surface", onSurface);
    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("v2:surface", onSurface);
    };
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [menuOpen]);

  const scrollTo = (id: string) => {
    setMenuOpen(false);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      <header
        className="fixed top-0 inset-x-0 z-40 h-[84px] flex items-center px-5 md:px-10 transition-colors duration-300 pointer-events-none"
        role="banner"
      >
        <div className="w-full max-w-[1520px] mx-auto flex items-center justify-between pointer-events-auto">
          {/* Logotype with orange asterisk */}
          <button
            type="button"
            onClick={() => scrollTo("v2-hero")}
            className={`inline-flex items-center gap-1.5 text-[21px] md:text-[23px] font-extrabold tracking-[-0.04em] leading-none cursor-pointer transition-colors duration-300 focus:outline-none ${
              overDark || menuOpen ? "text-[#f3ede1]" : "text-[#161513]"
            }`}
            aria-label="Hasmat Patel home"
          >
            <span>hasmat patel</span>
            <OrangeAsterisk className="w-3.5 h-3.5 md:w-4 md:h-4 text-[#d9481c]" />
          </button>

          {/* Right 2-control cluster */}
          <div className="flex items-center gap-2.5">
            <a
              href="/hasmat-resume.pdf"
              download
              target="_blank"
              rel="noopener noreferrer"
              className="group hidden sm:inline-flex items-center gap-2 rounded-full bg-[#d14419] hover:bg-[#e85526] text-[#fbf9f4] px-5 py-2.5 v2-mono text-[11px] font-bold uppercase tracking-[0.11em] cursor-pointer transition-all duration-200 hover:-translate-y-0.5 shadow-[0_14px_30px_-14px_rgba(217,72,28,0.6)]"
            >
              <span>Download Resume</span>
              <OrangeAsterisk className="w-3 h-3 text-[#f4b740] transition-transform duration-300 group-hover:rotate-90" />
            </a>

            <button
              type="button"
              onClick={() => setMenuOpen((v) => !v)}
              aria-expanded={menuOpen}
              aria-controls="v2-overlay-menu"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              className={`inline-flex items-center justify-center w-11 h-11 rounded-[14px] border cursor-pointer transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#d9481c] ${
                menuOpen
                  ? "border-[#f3ede1]/25 bg-[#221f1b] text-[#f3ede1]"
                  : overDark
                    ? "border-[#f3ede1]/25 bg-[#161513]/70 backdrop-blur-md text-[#f3ede1] hover:border-[#e85526]"
                    : "border-[#161513]/15 bg-[#f6f3ec]/80 backdrop-blur-md text-[#161513] hover:border-[#d9481c]"
              }`}
            >
              {menuOpen ? (
                <X className="w-5 h-5" />
              ) : (
                <span className="flex flex-col gap-[5px] w-5" aria-hidden="true">
                  <span className="block h-[2px] w-full bg-current rounded-full" />
                  <span className="block h-[2px] w-full bg-current rounded-full" />
                </span>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Full-Screen Dark Overlay Menu */}
      <div
        id="v2-overlay-menu"
        role="dialog"
        aria-modal="true"
        aria-label="Version 2 navigation menu"
        className={`fixed inset-0 z-30 bg-[#161513] text-[#f3ede1] flex flex-col justify-between transition-all duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          menuOpen
            ? "opacity-100 pointer-events-auto translate-y-0"
            : "opacity-0 pointer-events-none -translate-y-4"
        }`}
      >
        <div className="flex-1 w-full max-w-[1520px] mx-auto px-5 md:px-10 pt-28 pb-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center overflow-y-auto">
          {/* Left: Oversized Numbered Primary Routes */}
          <nav className="lg:col-span-7 flex flex-col gap-1.5" aria-label="Overlay menu">
            {MENU_ROUTES.map((route) => (
              <button
                key={route.id}
                type="button"
                onClick={() => scrollTo(route.id)}
                className="group flex items-baseline gap-4 md:gap-6 text-left py-1 cursor-pointer focus:outline-none"
              >
                <span className="v2-mono text-[11px] md:text-xs text-[#a39b8c] group-hover:text-[#e85526] transition-colors tracking-[0.12em]">
                  ( {route.num} )
                </span>
                <span className="text-3xl sm:text-5xl md:text-[58px] font-bold tracking-[-0.04em] leading-[1.02] text-[#f3ede1] group-hover:text-[#e85526] group-hover:translate-x-2 transition-all duration-200">
                  {route.label}
                </span>
              </button>
            ))}
          </nav>

          {/* Right: Focus, Location, Direct Contact */}
          <div className="lg:col-span-5 flex flex-col gap-8 border-t lg:border-t-0 lg:border-l border-[#f3ede1]/14 pt-8 lg:pt-0 lg:pl-12">
            <div className="grid grid-cols-2 gap-6">
              <div>
                <p className="v2-mono text-[11px] uppercase tracking-[0.14em] text-[#a39b8c] mb-3">
                  Disciplines
                </p>
                <ul className="space-y-2 text-sm text-[#f3ede1]/85">
                  <li>React &amp; Next.js</li>
                  <li>Custom WordPress</li>
                  <li>UI Engineering</li>
                  <li>AI &amp; MCP Workflow</li>
                  <li>Perf &amp; WCAG 2.2</li>
                </ul>
              </div>
              <div>
                <p className="v2-mono text-[11px] uppercase tracking-[0.14em] text-[#a39b8c] mb-3">
                  Where I Work
                </p>
                <p className="text-sm text-[#f3ede1]/85 leading-relaxed">
                  Ahmedabad, India
                  <br />
                  IST · {istTime}
                  <br />
                  <span className="text-[#e85526]">Remote Worldwide</span>
                </p>
              </div>
            </div>

            <div className="rounded-[22px] border border-[#f3ede1]/14 bg-[#221f1b] p-5 flex items-center justify-between gap-4">
              <div>
                <p className="v2-mono text-[10px] uppercase tracking-[0.12em] text-[#a39b8c]">
                  Direct Contact
                </p>
                <a
                  href="mailto:hasmat1610@gmail.com"
                  className="mt-1 block text-base font-semibold text-[#f3ede1] hover:text-[#e85526] transition-colors"
                >
                  hasmat1610@gmail.com
                </a>
                <a
                  href="tel:+919265804775"
                  className="text-xs v2-mono text-[#a39b8c] hover:text-[#f3ede1] transition-colors"
                >
                  +91 92658 04775
                </a>
              </div>
              <a
                href="/hasmat-resume.pdf"
                download
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-[#f3ede1]/25 px-4 py-2 v2-mono text-[10px] uppercase tracking-[0.1em] text-[#f3ede1] hover:bg-[#e85526] hover:border-[#e85526] transition-colors shrink-0"
              >
                <span>Resume</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>

            <div className="flex items-center justify-between gap-4">
              <Link
                href="/"
                onClick={() => setMenuOpen(false)}
                className="inline-flex items-center gap-2 v2-mono text-[11px] uppercase tracking-[0.12em] text-[#a39b8c] hover:text-[#f3ede1] transition-colors"
              >
                <span>← Switch back to V1 Editorial</span>
              </Link>
              <OrangeAsterisk className="w-8 h-8 text-[#e85526] animate-[spin_14s_linear_infinite] motion-reduce:animate-none" />
            </div>
          </div>
        </div>

        {/* Bottom Ticker Marquee */}
        <div className="border-t border-[#f3ede1]/12 py-3 overflow-hidden">
          <div className="flex w-max items-center gap-8 animate-hero-marquee v2-mono text-[11px] uppercase tracking-[0.14em] text-[#a39b8c]">
            {[0, 1].map((dup) => (
              <div key={dup} className="flex items-center gap-8 shrink-0">
                <span>React.js &amp; Next.js</span>
                <span className="text-[#e85526]">✳</span>
                <span>Custom WordPress &amp; Gutenberg</span>
                <span className="text-[#e85526]">✳</span>
                <span>8+ Years Frontend Craft</span>
                <span className="text-[#e85526]">✳</span>
                <span>Figma MCP · Claude Code</span>
                <span className="text-[#e85526]">✳</span>
                <span>WCAG 2.2 · Core Web Vitals</span>
                <span className="text-[#e85526]">✳</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
};
