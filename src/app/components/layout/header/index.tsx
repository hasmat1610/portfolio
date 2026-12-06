"use client";

import { useState, useEffect } from "react";

const Header = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [headerHeight, setHeaderHeight] = useState(0);

  const menuItems = [
    { id: "about", label: "About" },
    { id: "experience", label: "Experience" },
    { id: "education", label: "Skills" },
    { id: "works", label: "Works" },
    { id: "contact", label: "Contact" },
  ];

  useEffect(() => {
    const headerEl = document.getElementById("header");
    if (headerEl) setHeaderHeight(headerEl.offsetHeight);

    const handleResize = () => {
      if (headerEl) setHeaderHeight(headerEl.offsetHeight);
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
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
      className="absolute top-0 left-0 w-full z-40 bg-transparent"
      role="banner"
    >
      <div className="py-3.5 md:py-4 px-5 md:px-8 relative">
        <div className="w-full flex justify-between items-center">
          {/* Logo */}
          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex items-center gap-2 cursor-pointer focus:outline-none"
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
          <nav className="hidden lg:block" aria-label="Primary">
            <ul className="flex items-center gap-x-7">
              {menuItems.map((item) => (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => scrollToSection(item.id)}
                    className="text-sm font-medium text-[#0c0c0c]/85 hover:text-[#0c0c0c] cursor-pointer transition-colors focus:outline-none"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </nav>

          {/* Right CTA + Mobile Menu Button */}
          <div className="flex items-center gap-3">
            <a
              href="/hasmat-resume.pdf"
              download
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-2.5 rounded-[4px] border border-black/10 bg-[#f2f1ed] hover:bg-[#e7e5df] px-4 py-2.5 text-sm font-medium text-[#0c0c0c] cursor-pointer transition-colors"
            >
              <span>Download Resume</span>
              <span
                className="w-2 h-2 rounded-full bg-[#ff4d1c]"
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
