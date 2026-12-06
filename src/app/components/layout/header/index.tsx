"use client";

import gsap from "gsap";
import { useState, useEffect, useRef } from "react";
import { RollingText } from "../../shared/rolling-text";

const Header = () => {
  const headerRef = useRef<HTMLElement>(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [headerHeight, setHeaderHeight] = useState(0);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("");

  const menuItems = [
    { id: "works", label: "Works" },
    { id: "about", label: "About" },
    { id: "experience", label: "Experience" },
    { id: "education", label: "Skills" },
    { id: "contact", label: "Contact" },
  ];

  useEffect(() => {
    const headerEl = document.getElementById("header");
    if (headerEl) setHeaderHeight(headerEl.offsetHeight);

    const handleResize = () => {
      if (headerEl) setHeaderHeight(headerEl.offsetHeight);
    };

    const handleScroll = () => {
      setIsScrolled(window.scrollY > 24);

      const scrollPos = window.scrollY + (headerEl?.offsetHeight ?? 72) + 120;
      const ids = ["works", "about", "experience", "education", "contact"];
      let current = "";

      for (const id of ids) {
        const section = document.getElementById(id);
        if (section) {
          const top = section.getBoundingClientRect().top + window.scrollY;
          if (scrollPos >= top) {
            current = id;
          }
        }
      }

      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 60) {
        current = "contact";
      }

      setActiveSection(current);
    };

    handleScroll();
    window.addEventListener("resize", handleResize);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isMobileMenuOpen) {
        setIsMobileMenuOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isMobileMenuOpen]);

  useEffect(() => {
    const el = headerRef.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".header-reveal",
        { y: -14, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.55,
          stagger: 0.06,
          ease: "power3.out",
          clearProps: "transform",
        }
      );
    }, headerRef);

    return () => ctx.revert();
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const yOffset = -headerHeight;
      const y =
        element.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({ top: y, behavior: "smooth" });
      window.history.pushState(null, "", window.location.pathname);
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
    window.history.pushState(null, "", window.location.pathname);
  };

  return (
    <header
      id="header"
      ref={headerRef}
      className={`fixed top-0 left-0 w-full z-40 transition-all duration-300 ${
        isScrolled
          ? "bg-[#faf9f6]/85 backdrop-blur-md border-b border-black/5 shadow-[0_4px_20px_-12px_rgba(0,0,0,0.1)]"
          : "bg-transparent border-b border-transparent"
      }`}
      role="banner"
    >
      <div className="py-3.5 md:py-4 px-5 md:px-8 relative">
        <div className="w-full max-w-[1800px] mx-auto flex justify-between items-center">
          {/* Logo */}
          <button
            type="button"
            onClick={scrollToTop}
            className="header-reveal inline-flex items-center gap-2 cursor-pointer focus:outline-none"
          >
            <span className="inline-flex items-center justify-center w-6 h-6 rounded-[4px] bg-[#ff4d1c] text-white shrink-0">
              <svg
                width="14"
                height="14"
                viewBox="0 0 14 14"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M3.5 10.5L10.5 3.5M10.5 3.5H4.5M10.5 3.5V9.5"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </span>
            <span className="text-xl font-bold tracking-tight text-[#0c0c0c] leading-none">
              Hasmat Patel
              <sup className="text-[10px] font-medium ml-0.5 text-[#0c0c0c]/70">
                ®
              </sup>
            </span>
          </button>

          {/* Desktop Centered Navigation */}
          <nav className="header-reveal hidden lg:block" aria-label="Primary">
            <ul className="flex items-center gap-x-7">
              {menuItems.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <li key={item.id}>
                    <button
                      type="button"
                      onClick={() => scrollToSection(item.id)}
                      className={`relative text-sm font-medium cursor-pointer transition-colors focus:outline-none ${
                        isActive
                          ? "text-[#ff4d1c] font-semibold"
                          : "text-[#0c0c0c]/80 hover:text-[#0c0c0c]"
                      }`}
                    >
                      {item.label}
                      {isActive && (
                        <span
                          className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-[#ff4d1c]"
                          aria-hidden="true"
                        />
                      )}
                    </button>
                  </li>
                );
              })}
            </ul>
          </nav>

          {/* Right CTA + Mobile Menu Button */}
          <div className="header-reveal flex items-center gap-3">
            <a
              href="/hasmat-resume.pdf"
              download
              target="_blank"
              rel="noopener noreferrer"
              className="group hidden sm:inline-flex items-center gap-2.5 rounded-[4px] border border-black/10 bg-[#f2f1ed] hover:bg-[#e7e5df] px-4 py-2.5 text-sm font-medium text-[#0c0c0c] cursor-pointer transition-colors"
            >
              <RollingText text="Download Resume" />
              <span
                className="w-2 h-2 rounded-full bg-[#ff4d1c] transition-transform duration-300 group-hover:scale-125"
                aria-hidden="true"
              />
            </a>

            <div className="lg:hidden">
              <button
                type="button"
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="flex flex-col gap-1.5 p-1 focus:outline-none"
                aria-expanded={isMobileMenuOpen}
                aria-controls="mobile-menu"
                aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
              >
                <span className="w-6 h-0.5 bg-[#0c0c0c]" />
                <span className="w-6 h-0.5 bg-[#0c0c0c]" />
                <span className="w-6 h-0.5 bg-[#0c0c0c]" />
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Drawer */}
        <div
          id="mobile-menu"
          className={`fixed top-0 left-0 h-[100dvh] w-full max-w-full bg-[#0c0c0c] text-white z-50 transform transition-transform duration-300 ease-in-out ${
            isMobileMenuOpen ? "translate-x-0" : "-translate-x-full"
          }`}
          role="dialog"
          aria-modal="true"
          aria-label="Navigation menu"
        >
          <div className="flex items-center justify-between p-5 border-b border-white/10">
            <span
              onClick={() => {
                setIsMobileMenuOpen(false);
                scrollToTop();
              }}
              className="text-xl font-bold tracking-tight cursor-pointer"
            >
              Hasmat Patel®
            </span>
            <button
              type="button"
              onClick={() => setIsMobileMenuOpen(false)}
              className="p-2 -m-2 text-white focus:outline-none"
              aria-label="Close menu"
            >
              <span className="block text-3xl leading-none">&times;</span>
            </button>
          </div>
          <nav className="flex flex-col gap-y-6 p-4 min-h-[calc(100dvh-71px)] items-center justify-center">
            {menuItems.map((item) => (
              <button
                key={item.id}
                type="button"
                className="text-2xl font-normal leading-tight text-center py-1 block text-white hover:text-[#ff4d1c] transition-colors"
                onClick={() => {
                  setIsMobileMenuOpen(false);
                  scrollToSection(item.id);
                }}
              >
                {item.label}
              </button>
            ))}
            <a
              href="/hasmat-resume.pdf"
              download
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setIsMobileMenuOpen(false)}
              className="mt-4 inline-flex items-center gap-2.5 rounded-md bg-white text-[#0c0c0c] px-5 py-3 text-base font-medium"
            >
              <span>Download Resume</span>
              <span className="w-2 h-2 rounded-full bg-[#ff4d1c]" aria-hidden="true" />
            </a>
          </nav>
        </div>

        {isMobileMenuOpen && (
          <div
            className="fixed inset-0 bg-black/40 z-40"
            onClick={() => setIsMobileMenuOpen(false)}
          />
        )}
      </div>
    </header>
  );
};

export default Header;
