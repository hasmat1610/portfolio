"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Link from "next/link";
import { ArrowUp, ArrowUpRight, Check, Copy } from "lucide-react";
import { useEffect, useRef, useState } from "react";

gsap.registerPlugin(ScrollTrigger);

const EMAIL_ADDRESS = "hasmat1610@gmail.com";

const SOCIAL_LINKS = [
  {
    label: "GitHub",
    href: "https://github.com/hasmat1610",
    external: true,
    ariaLabel: "Hasmat Patel on GitHub",
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/hasmat-patel/",
    external: true,
    ariaLabel: "Hasmat Patel on LinkedIn",
  },
  {
    label: "Email",
    href: "mailto:hasmat1610@gmail.com",
    external: false,
    ariaLabel: "Email Hasmat Patel at hasmat1610@gmail.com",
  },
  {
    label: "Phone",
    href: "tel:+919265804775",
    external: false,
    ariaLabel: "Call Hasmat Patel at +91 92658 04775",
  },
  {
    label: "Resume",
    href: "/hasmat-resume.pdf",
    external: true,
    download: true,
    ariaLabel: "Download Hasmat Patel Resume PDF",
  },
];

const WORDMARK_PARTS: { key: string; text: string; tooltip?: string }[] = [
  { key: "hasmat", text: "Hasmat" },
  { key: "fullname", text: "B.", tooltip: "Hasmat Balchandbhai Patel" },
  { key: "patel", text: "Patel" },
];

const Footer = () => {
  const footerRef = useRef<HTMLElement>(null);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [activeTooltip, setActiveTooltip] = useState<string | null>(null);
  const [istInfo, setIstInfo] = useState({
    time: "--:--",
    status: "IST · in the zone",
    pct: 60,
  });

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL_ADDRESS);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      window.location.href = `mailto:${EMAIL_ADDRESS}`;
    }
  };

  // Live Ahmedabad / IST clock
  useEffect(() => {
    const updateClock = () => {
      try {
        const timeStr = new Intl.DateTimeFormat("en-GB", {
          timeZone: "Asia/Kolkata",
          hour: "2-digit",
          minute: "2-digit",
          hour12: false,
        }).format(new Date());
        const hour = Number(timeStr.split(":")[0]);
        const inZone = hour >= 9 && hour <= 21;
        const pct = Math.min(90, Math.max(15, Math.round((hour / 24) * 100)));
        setIstInfo({
          time: timeStr,
          status: inZone ? "IST · in the zone" : "IST · off-hours",
          pct,
        });
      } catch {
        setIstInfo({ time: "--:--", status: "IST · in the zone", pct: 60 });
      }
    };

    updateClock();
    const timer = setInterval(updateClock, 15000);
    return () => clearInterval(timer);
  }, []);

  // GSAP scroll reveal for stats cards and oversized wordmark
  useEffect(() => {
    const el = footerRef.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".footer-card",
        { y: 18, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.55,
          stagger: 0.06,
          ease: "power3.out",
          clearProps: "transform",
          scrollTrigger: {
            trigger: el,
            start: "top 85%",
            once: true,
          },
        }
      );

      gsap.fromTo(
        ".footer-wordmark",
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.75,
          ease: "power3.out",
          clearProps: "transform",
          scrollTrigger: {
            trigger: el,
            start: "top 80%",
            once: true,
          },
        }
      );
    }, footerRef);

    return () => ctx.revert();
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const cards = [
    {
      topLeft: "Ahmedabad",
      topRight: "IN",
      value: istInfo.time,
      status: istInfo.status,
      pct: istInfo.pct,
      accent: true,
    },
    {
      topLeft: "Experience",
      topRight: "UI",
      value: "8+",
      status: "Years in frontend",
      pct: 85,
      accent: false,
    },
    {
      topLeft: "Websites",
      topRight: "PRO",
      value: "50+",
      status: "Client & agency sites",
      pct: 80,
      accent: false,
    },
    {
      topLeft: "Stack",
      topRight: "FE",
      value: "3",
      status: "React · Next.js · WP",
      pct: 75,
      accent: false,
    },
  ];

  return (
    <footer
      id="contact"
      ref={footerRef}
      role="contentinfo"
      className="relative overflow-hidden bg-[#0c0c0c] text-white border-t border-white/10 pt-20 md:pt-28 pb-6"
      style={{
        backgroundImage:
          "radial-gradient(rgba(255,255,255,0.045) 1px, transparent 1px)",
        backgroundSize: "22px 22px",
      }}
    >
      <div className="w-full px-5 md:px-8 max-w-[1800px] mx-auto">
        {/* Top Row: Editorial Headline + Stat Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start pb-12 md:pb-16 border-b border-white/12">
          {/* Left Copy */}
          <div className="lg:col-span-5">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-none border border-white/35 text-[10px] font-medium uppercase tracking-[0.06em] leading-none text-white mb-5">
              <span className="w-1.5 h-1.5 rounded-full bg-[#ff4d1c]" aria-hidden="true" />
              <span>Get in Touch</span>
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-[42px] font-semibold tracking-[-0.04em] leading-[1.08]">
              <span className="block text-white">Based in Ahmedabad.</span>
              <span className="block text-white/55 mt-1">
                Building fast React, Next.js, WordPress &amp; UI/UX websites.
              </span>
            </h2>
          </div>

          {/* Right 4 Editorial Cards */}
          <div className="lg:col-span-7 flex flex-col items-start lg:items-end gap-4">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 w-full">
              {cards.map((card) => (
                <div
                  key={card.topLeft}
                  className={`footer-card rounded-none border p-4 transition-colors duration-200 ${
                    card.accent
                      ? "border-[#ff4d1c]/50 bg-[#ff4d1c]/[0.08]"
                      : "border-white/12 bg-white/[0.03] hover:border-white/30"
                  }`}
                >
                  <div className="flex items-center justify-between text-[10px] font-mono uppercase tracking-[0.06em]">
                    <span className="text-white/75 truncate">{card.topLeft}</span>
                    <span className={card.accent ? "text-[#ff4d1c]" : "text-white/45"}>
                      {card.topRight}
                    </span>
                  </div>
                  <div className="mt-2.5 text-2xl sm:text-[28px] font-semibold tracking-[-0.03em] tabular-nums leading-none text-white">
                    {card.value}
                  </div>
                  <div className="mt-2.5 text-[11px] font-medium text-white/60 truncate">
                    {card.status}
                  </div>
                  <div className="mt-3 relative h-px w-full bg-white/12 overflow-hidden">
                    <div
                      className={`absolute inset-y-0 left-0 transition-all duration-500 ${
                        card.accent ? "bg-[#ff4d1c]" : "bg-white/65"
                      }`}
                      style={{ width: `${card.pct}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>

            {/* Availability Badge */}
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-none border border-white/20 bg-white/[0.04] text-[10px] sm:text-[11px] font-mono uppercase tracking-[0.06em] text-white/85">
              <span className="w-1.5 h-1.5 rounded-full bg-[#ff4d1c]" aria-hidden="true" />
              <span>Open to full-time roles · IST / Remote</span>
            </div>
          </div>
        </div>

        {/* Middle Row: Action Links + Back to Top */}
        <div className="pt-8 md:pt-10 flex flex-wrap items-center justify-between gap-4">
          <nav aria-label="Footer social and resume links" className="flex flex-wrap items-center gap-2.5">
            {SOCIAL_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target={link.external ? "_blank" : undefined}
                rel={link.external ? "noopener noreferrer" : undefined}
                download={link.download}
                aria-label={link.ariaLabel}
                className="group inline-flex items-center gap-1.5 rounded-none border border-white/20 bg-transparent text-white px-4 py-2 text-xs font-medium hover:bg-white hover:text-[#0c0c0c] hover:border-white transition-colors"
              >
                <span>{link.label}</span>
                <ArrowUpRight
                  className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </a>
            ))}
            <button
              type="button"
              onClick={handleCopyEmail}
              aria-label={`Copy email address ${EMAIL_ADDRESS}`}
              className="group inline-flex items-center gap-1.5 rounded-none bg-[#ff4d1c] text-white px-4 py-2 text-xs font-medium hover:bg-white hover:text-[#0c0c0c] transition-colors cursor-pointer"
            >
              {copiedEmail ? (
                <>
                  <Check className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Copied!</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Copy email</span>
                </>
              )}
            </button>
          </nav>

          <button
            type="button"
            onClick={scrollToTop}
            className="group inline-flex items-center gap-1.5 rounded-none border border-white/20 bg-white/[0.04] text-white px-4 py-2 text-xs font-medium hover:bg-white hover:text-[#0c0c0c] hover:border-white cursor-pointer transition-colors"
          >
            <ArrowUp
              className="w-3.5 h-3.5 transition-transform duration-200 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
            <span>Back to top</span>
          </button>
        </div>

        {/* Oversized Interactive Wordmark */}
        <div className="mt-12 md:mt-16 pb-8 md:pt-10 overflow-visible select-none">
          <div className="footer-wordmark w-full text-center font-semibold tracking-[-0.055em] leading-[0.88] text-white whitespace-nowrap text-[clamp(2.2rem,10.2vw,9.2rem)]">
            {WORDMARK_PARTS.map((part, idx) => {
              const isOpen = activeTooltip === part.key;
              return (
                <span key={part.key}>
                  {part.tooltip ? (
                    <button
                      type="button"
                      aria-describedby={`tooltip-${part.key}`}
                      onMouseEnter={() => setActiveTooltip(part.key)}
                      onMouseLeave={() => setActiveTooltip(null)}
                      onFocus={() => setActiveTooltip(part.key)}
                      onBlur={() => setActiveTooltip(null)}
                      onClick={() =>
                        setActiveTooltip((prev) => (prev === part.key ? null : part.key))
                      }
                      className={`relative inline-block font-semibold tracking-[-0.055em] leading-[0.88] cursor-pointer transition-colors duration-200 focus:outline-none ${
                        isOpen ? "text-[#ff4d1c]" : "text-white hover:text-[#ff4d1c]"
                      }`}
                    >
                      {part.text}
                      <span
                        id={`tooltip-${part.key}`}
                        role="tooltip"
                        className={`pointer-events-none absolute -top-11 md:-top-14 left-1/2 -translate-x-1/2 transition-all duration-200 ease-out whitespace-nowrap rounded-none border border-white/20 bg-[#1a1a1a] text-white px-3 py-1.5 text-[11px] md:text-xs font-mono font-medium tracking-normal z-20 ${
                          isOpen
                            ? "opacity-100 translate-y-0"
                            : "opacity-0 translate-y-1.5"
                        }`}
                      >
                        {part.tooltip}
                      </span>
                    </button>
                  ) : (
                    <span className="inline-block font-semibold tracking-[-0.055em] leading-[0.88]">
                      {part.text}
                    </span>
                  )}
                  {idx < WORDMARK_PARTS.length - 1 && " "}
                </span>
              );
            })}
          </div>
        </div>

        {/* Bottom Copyright Strip */}
        <div className="pt-5 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-2 text-[11px] font-mono text-white/55">
          <span>
            &copy; {new Date().getFullYear()}{" "}
            <Link
              href="/"
              className="hover:text-white underline-offset-4 hover:underline transition-colors"
            >
              Hasmat B. Patel
            </Link>
          </span>
          <span>Designed &amp; built in Ahmedabad, India</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
