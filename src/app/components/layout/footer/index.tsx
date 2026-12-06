"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Link from "next/link";
import { ArrowUp, ArrowUpRight } from "lucide-react";
import { useEffect, useRef, useState } from "react";

gsap.registerPlugin(ScrollTrigger);

const SOCIAL_PILLS = [
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/hasmat-patel/",
    rotate: "-rotate-2",
    external: true,
    ariaLabel: "Hasmat Patel on LinkedIn",
  },
  {
    label: "Email",
    href: "mailto:hasmat1610@gmail.com",
    rotate: "rotate-1",
    external: false,
    ariaLabel: "Email Hasmat Patel at hasmat1610@gmail.com",
  },
  {
    label: "Phone",
    href: "tel:+919265804775",
    rotate: "-rotate-1",
    external: false,
    ariaLabel: "Call Hasmat Patel at +91 92658 04775",
  },
  {
    label: "Resume",
    href: "/hasmat-resume.pdf",
    rotate: "rotate-2",
    external: true,
    download: true,
    ariaLabel: "Download Hasmat Patel Resume PDF",
  },
];

const Footer = () => {
  const footerRef = useRef<HTMLElement>(null);
  const [istInfo, setIstInfo] = useState({
    time: "--:--",
    status: "🎧 in the zone",
    pct: 60,
  });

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

  // GSAP scroll reveal for oversized wordmark
  useEffect(() => {
    const el = footerRef.current;
    if (!el) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".footer-card",
        { y: 20, opacity: 0 },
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
        { y: 45, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.75,
          ease: "power3.out",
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
      isHome: true,
      rotate: "-rotate-2",
    },
    {
      topLeft: "Experience",
      topRight: "UI",
      value: "8+",
      status: "Years in frontend",
      pct: 85,
      isHome: false,
      rotate: "rotate-1",
    },
    {
      topLeft: "Websites",
      topRight: "PRO",
      value: "50+",
      status: "Client & agency sites",
      pct: 80,
      isHome: false,
      rotate: "-rotate-1",
    },
    {
      topLeft: "Stack",
      topRight: "FE",
      value: "3",
      status: "React · Next.js · WP",
      pct: 75,
      isHome: false,
      rotate: "rotate-2",
    },
  ];

  return (
    <footer
      id="contact"
      ref={footerRef}
      role="contentinfo"
      itemScope
      itemType="https://schema.org/Person"
      className="relative overflow-hidden bg-[#1B3BFF] text-white pt-16 md:pt-24 pb-6"
    >
      <meta itemProp="name" content="Hasmat Balchandbhai Patel" />
      <meta itemProp="alternateName" content="Harsh" />
      <meta itemProp="jobTitle" content="Senior Frontend & UI Developer" />
      <div itemProp="address" itemScope itemType="https://schema.org/PostalAddress" className="hidden">
        <meta itemProp="addressLocality" content="Ahmedabad" />
        <meta itemProp="addressRegion" content="Gujarat" />
        <meta itemProp="addressCountry" content="India" />
      </div>
      <div className="w-full px-5 md:px-8 max-w-[1800px] mx-auto">
        {/* Top Row: Location Headline + Portfolio Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-start">
          {/* Left Copy */}
          <div className="lg:col-span-5">
            <h2 className="text-2xl sm:text-3xl md:text-[34px] font-bold tracking-[-0.03em] leading-[1.12]">
              <span className="block text-white">Based in Ahmedabad.</span>
              <span className="block text-white/75">
                Building fast React,
                <br />
                Next.js, WordPress &amp;
                <br />
                UI/UX websites.
              </span>
            </h2>
          </div>

          {/* Right 4 Cards */}
          <div className="lg:col-span-7 flex flex-col items-start lg:items-end">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 w-full">
              {cards.map((card) => (
                <div
                  key={card.topLeft}
                  className={`footer-card ${card.rotate} rounded-none border-2 border-[#111111] shadow-[3px_3px_0_#111111] p-3 transition-all duration-200 ease-out hover:rotate-0 hover:-translate-y-1.5 hover:shadow-[5px_5px_0_#111111] ${
                    card.isHome
                      ? "bg-[#A3E635] text-[#111111]"
                      : "bg-white text-[#111111]"
                  }`}
                >
                  <div className="flex items-center justify-between text-[10px] font-semibold">
                    <span className="truncate">{card.topLeft}</span>
                    <span className="font-mono text-[#111111]/75">{card.topRight}</span>
                  </div>
                  <div className="mt-1.5 text-2xl sm:text-[26px] font-bold tracking-tight tabular-nums leading-none">
                    {card.value}
                  </div>
                  <div className="mt-2.5 text-[11px] font-medium text-[#111111]/85 truncate">
                    {card.status}
                  </div>
                  <div className="mt-1.5 relative h-1.5 w-full rounded-none bg-black/10 overflow-hidden">
                    <div
                      className="absolute inset-y-0 left-0 bg-[#111111] rounded-none transition-all duration-500"
                      style={{ width: `${card.pct}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>

            {/* Lime Availability Pill */}
            <div className="mt-4 self-center">
              <span className="inline-block -rotate-1 px-4 py-1.5 rounded-none bg-[#A3E635] border-2 border-[#111111] shadow-[2px_2px_0_#111111] text-[10px] sm:text-[11px] font-bold text-[#111111] transition-all duration-200 hover:rotate-0 hover:-translate-y-0.5 hover:shadow-[4px_4px_0_#111111]">
                ✦ open to full-time roles · IST / Remote
              </span>
            </div>
          </div>
        </div>

        {/* Middle Row: Tilted Social Pills + Back to Top */}
        <div className="mt-12 md:mt-16 flex flex-wrap items-center justify-between gap-4">
          <nav aria-label="Footer social and resume links" className="flex flex-wrap items-center gap-2.5">
            {SOCIAL_PILLS.map((pill) => (
              <a
                key={pill.label}
                href={pill.href}
                target={pill.external ? "_blank" : undefined}
                rel={pill.external ? "noopener noreferrer" : undefined}
                download={pill.download}
                aria-label={pill.ariaLabel}
                itemProp={pill.external && !pill.download ? "sameAs" : undefined}
                className={`${pill.rotate} group inline-flex items-center gap-1 rounded-none border-2 border-[#111111] bg-white text-[#111111] px-4 py-1.5 text-xs font-bold shadow-[2px_2px_0_#111111] hover:bg-[#A3E635] hover:rotate-0 hover:-translate-y-0.5 hover:shadow-[4px_4px_0_#111111] active:translate-y-0 active:shadow-[1px_1px_0_#111111] transition-all duration-200`}
              >
                <span>{pill.label}</span>
                <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
              </a>
            ))}
          </nav>

          <button
            type="button"
            onClick={scrollToTop}
            className="group inline-flex items-center gap-1.5 rounded-none bg-white text-[#111111] px-4 py-2 text-xs font-semibold shadow-[0_8px_20px_-6px_rgba(0,0,0,0.3)] hover:scale-[1.04] hover:shadow-[0_12px_24px_-6px_rgba(0,0,0,0.38)] cursor-pointer transition-all duration-200"
          >
            <ArrowUp className="w-3.5 h-3.5 transition-transform duration-200 group-hover:-translate-y-0.5" />
            <span>Back to top</span>
          </button>
        </div>

        {/* Oversized White Wordmark */}
        <div className="mt-10 md:mt-14 pb-6 md:pt-12 overflow-visible select-none">
          <div className="footer-wordmark w-full text-center font-bold tracking-[-0.055em] leading-[0.86] text-white whitespace-nowrap text-[clamp(2.1rem,10.2vw,9rem)]">
            <span
              tabIndex={0}
              aria-describedby="tooltip-harsh"
              className="group/h relative inline-block text-white md:cursor-pointer md:hover:text-[#A3E635] md:focus:text-[#A3E635] transition-colors duration-200 focus:outline-none"
            >
              Hasmat
              <span
                id="tooltip-harsh"
                role="tooltip"
                className="hidden md:block pointer-events-none absolute -top-14 left-1/2 -translate-x-1/2 translate-y-2 opacity-0 scale-90 rotate-2 group-hover/h:opacity-100 group-hover/h:translate-y-0 group-hover/h:scale-100 group-focus/h:opacity-100 group-focus/h:translate-y-0 group-focus/h:scale-100 transition-all duration-200 ease-out whitespace-nowrap rounded-none border-2 border-[#111111] bg-white text-[#111111] px-4 py-1.5 text-sm font-bold tracking-normal shadow-[3px_3px_0_#111111] z-20"
              >
                You can also call me Harsh 😊
              </span>
            </span>{" "}
            <span
              tabIndex={0}
              aria-describedby="tooltip-fullname"
              className="group/b relative inline-block text-white md:cursor-pointer md:hover:text-[#A3E635] md:focus:text-[#A3E635] transition-colors duration-200 focus:outline-none"
            >
              B.
              {/* Cool Tooltip on B. hover/focus (desktop only) */}
              <span
                id="tooltip-fullname"
                role="tooltip"
                className="hidden md:block pointer-events-none absolute -top-14 left-1/2 -translate-x-1/2 translate-y-2 opacity-0 scale-90 -rotate-2 group-hover/b:opacity-100 group-hover/b:translate-y-0 group-hover/b:scale-100 group-focus/b:opacity-100 group-focus/b:translate-y-0 group-focus/b:scale-100 transition-all duration-200 ease-out whitespace-nowrap rounded-none border-2 border-[#111111] bg-[#A3E635] text-[#111111] px-4 py-1.5 text-sm font-bold tracking-normal shadow-[3px_3px_0_#111111] z-20"
              >
                Hasmat Balchandbhai Patel
              </span>
            </span>{" "}
            <span
              tabIndex={0}
              aria-describedby="tooltip-samaj"
              className="group/p relative inline-block text-white md:cursor-pointer md:hover:text-[#A3E635] md:focus:text-[#A3E635] transition-colors duration-200 focus:outline-none"
            >
              Patel
              <span
                id="tooltip-samaj"
                role="tooltip"
                className="hidden md:block pointer-events-none absolute -top-14 left-1/2 -translate-x-1/2 translate-y-2 opacity-0 scale-90 rotate-2 group-hover/p:opacity-100 group-hover/p:translate-y-0 group-hover/p:scale-100 group-focus/p:opacity-100 group-focus/p:translate-y-0 group-focus/p:scale-100 transition-all duration-200 ease-out whitespace-nowrap rounded-none border-2 border-[#111111] bg-white text-[#111111] px-4 py-1.5 text-sm font-bold tracking-normal shadow-[3px_3px_0_#111111] z-20"
              >
                48 Gam Kadva Patidar Samaj
              </span>
            </span>
          </div>
        </div>

        {/* Bottom Copyright Strip */}
        <div className="pt-5 border-t border-white/15 flex flex-col sm:flex-row items-center justify-between gap-2 text-[11px] text-white/75">
          <span>
            &copy; {new Date().getFullYear()}{" "}
            <Link href="/" className="hover:text-white underline-offset-4 hover:underline transition-colors">
              Hasmat B. Patel
            </Link>
          </span>
          <span>
            <span className="text-[#ff6b8b]" aria-hidden="true">
              ♥
            </span>{" "}
            Designed &amp; coded with love in Ahmedabad
          </span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
