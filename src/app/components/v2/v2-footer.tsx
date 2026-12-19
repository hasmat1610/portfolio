"use client";

import { ArrowRight, ArrowUp, ArrowUpRight, Check, Copy } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import { workData } from "@/data/work-data";
import { OrangeAsterisk } from "./v2-header";

const EMAIL = "hasmat1610@gmail.com";

export const V2Footer = () => {
  const [copied, setCopied] = useState(false);
  const [istTime, setIstTime] = useState("--:--");

  useEffect(() => {
    const tick = () => {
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
    tick();
    const t = window.setInterval(tick, 15000);
    return () => window.clearInterval(t);
  }, []);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${EMAIL}`;
    }
  };

  return (
    <>
      {/* Pre-Footer Cream CTA with Ghosted Watermark */}
      <section className="relative overflow-hidden bg-[#f6f3ec] text-[#161513] py-24 md:py-32 px-5 md:px-10 text-center">
        <div
          aria-hidden="true"
          className="pointer-events-none select-none absolute inset-0 flex items-center justify-center overflow-hidden"
        >
          <span className="whitespace-nowrap text-[clamp(4.5rem,14vw,12rem)] font-extrabold tracking-[-0.05em] text-[#161513]/[0.04]">
            hasmat patel ✳ ui &amp; frontend
          </span>
        </div>

        <div className="relative z-10 max-w-3xl mx-auto">
          <h2 className="text-[clamp(2.4rem,5.4vw,4.8rem)] font-bold tracking-[-0.035em] leading-[1.0] text-[#161513]">
            Looking for a UI &amp; frontend{" "}
            <em className="v2-serif italic font-normal text-[#d9481c]">partner?</em>
          </h2>
          <p className="mt-5 text-base sm:text-lg text-[#4d483f] max-w-lg mx-auto leading-relaxed">
            View my resume or reach out directly to discuss senior UI design,
            React/Next.js, or custom WordPress roles.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <a
              href="/hasmat-resume.pdf"
              download
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 rounded-full bg-[#d14419] hover:bg-[#e85526] text-[#fbf9f4] px-6 py-3.5 text-sm font-semibold transition-all hover:-translate-y-0.5 shadow-[0_18px_36px_-18px_rgba(217,72,28,0.65)]"
            >
              <span>Download Resume</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </a>
            <a
              href={`mailto:${EMAIL}`}
              className="inline-flex items-center gap-2 rounded-full border border-[#161513]/18 bg-[#fbf9f4] hover:border-[#d9481c] text-[#161513] px-6 py-3.5 text-sm font-semibold transition-all hover:-translate-y-0.5"
            >
              <span>Email me directly</span>
              <ArrowUpRight className="w-4 h-4 text-[#d9481c]" />
            </a>
          </div>
          <p className="mt-6 v2-mono text-[11px] uppercase tracking-[0.14em] text-[#6f685c]">
            Open to opportunities · Ahmedabad · IST / Remote
          </p>
        </div>
      </section>

      {/* Heavy Dark Footer */}
      <footer
        id="v2-footer"
        role="contentinfo"
        className="relative overflow-hidden bg-[#161513] text-[#f3ede1] pt-20 md:pt-28 pb-8 px-5 md:px-10"
      >
        {/* Subtle orbital ring */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-40 right-1/2 translate-x-1/2 w-[780px] h-[780px] rounded-full border border-[#f3ede1]/[0.05]"
        />

        <div className="relative z-10 w-full max-w-[1520px] mx-auto">
          {/* Oversized Mixed-Font Statement */}
          <div className="text-center pb-14 md:pb-20 border-b border-[#f3ede1]/14">
            <h2 className="text-[clamp(2.4rem,6.4vw,5.6rem)] font-bold tracking-[-0.04em] leading-[0.98] text-[#f3ede1]">
              ALWAYS{" "}
              <em className="v2-serif italic font-normal text-[#e85526]">
                shipping
              </em>{" "}
              WITH{" "}
              <span className="relative inline-block">
                <em className="v2-serif italic font-normal text-[#f4b740]">
                  craft
                </em>
                <svg
                  viewBox="0 0 220 18"
                  fill="none"
                  aria-hidden="true"
                  className="w-full h-3.5 text-[#e85526] -mt-1"
                >
                  <path
                    d="M3 13C55 3 155 2 217 11"
                    stroke="currentColor"
                    strokeWidth="4"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
              .
            </h2>
          </div>

          {/* 3-Column Sitemap + Center Contact Card */}
          <div className="py-12 md:py-16 grid grid-cols-1 md:grid-cols-12 gap-10 items-start">
            <div className="md:col-span-4 grid grid-cols-2 gap-6">
              <div>
                <p className="v2-mono text-[10px] uppercase tracking-[0.14em] text-[#a39b8c] mb-4">
                  Pages
                </p>
                <ul className="space-y-2.5 text-sm text-[#f3ede1]/85">
                  <li><a href="#v2-hero" className="hover:text-[#e85526]">Home</a></li>
                  <li><a href="#v2-work" className="hover:text-[#e85526]">Work Wheel</a></li>
                  <li><a href="#v2-disciplines" className="hover:text-[#e85526]">Disciplines</a></li>
                  <li><a href="#v2-process" className="hover:text-[#e85526]">Process</a></li>
                  <li><a href="#v2-faq" className="hover:text-[#e85526]">FAQ</a></li>
                </ul>
              </div>
              <div>
                <p className="v2-mono text-[10px] uppercase tracking-[0.14em] text-[#a39b8c] mb-4">
                  Case Studies
                </p>
                <ul className="space-y-2.5 text-sm text-[#f3ede1]/85">
                  <li><Link href="/works/collegeease" className="hover:text-[#e85526]">CollegeEase</Link></li>
                  <li><Link href="/works/sm92" className="hover:text-[#e85526]">SM92</Link></li>
                  <li><Link href="/works/aciesinternational" className="hover:text-[#e85526]">Acies Int.</Link></li>
                  <li><Link href="/works/goodfellowfarms" className="hover:text-[#e85526]">Goodfellow</Link></li>
                  <li><Link href="/works/divorcex" className="hover:text-[#e85526]">DivorceX</Link></li>
                </ul>
              </div>
            </div>

            <div className="md:col-span-4 rounded-[24px] border border-[#f3ede1]/14 bg-[#221f1b] p-6 text-center flex flex-col items-center gap-4">
              <OrangeAsterisk className="w-8 h-8 text-[#e85526]" />
              <div>
                <p className="v2-mono text-[10px] uppercase tracking-[0.14em] text-[#a39b8c]">
                  Ahmedabad · IST
                </p>
                <p className="mt-1 text-3xl font-bold tabular-nums text-[#f3ede1]">
                  {istTime}
                </p>
              </div>
              <button
                type="button"
                onClick={copyEmail}
                className="inline-flex items-center gap-2 rounded-full bg-[#d14419] hover:bg-[#e85526] text-[#fbf9f4] px-5 py-2.5 v2-mono text-[11px] font-bold uppercase tracking-[0.1em] transition-colors cursor-pointer"
              >
                {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copied ? "Copied email!" : "Copy email"}</span>
              </button>
            </div>

            <div className="md:col-span-4 grid grid-cols-2 gap-6 md:pl-8">
              <div>
                <p className="v2-mono text-[10px] uppercase tracking-[0.14em] text-[#a39b8c] mb-4">
                  Disciplines
                </p>
                <ul className="space-y-2.5 text-sm text-[#f3ede1]/85">
                  <li>React &amp; Next.js</li>
                  <li>Custom WordPress</li>
                  <li>UI Engineering</li>
                  <li>AI &amp; MCP</li>
                </ul>
              </div>
              <div>
                <p className="v2-mono text-[10px] uppercase tracking-[0.14em] text-[#a39b8c] mb-4">
                  Connect
                </p>
                <ul className="space-y-2.5 text-sm text-[#f3ede1]/85">
                  <li>
                    <a href="https://github.com/hasmat1610" target="_blank" rel="noopener noreferrer" className="hover:text-[#e85526]">
                      GitHub ↗
                    </a>
                  </li>
                  <li>
                    <a href="https://www.linkedin.com/in/hasmat-patel/" target="_blank" rel="noopener noreferrer" className="hover:text-[#e85526]">
                      LinkedIn ↗
                    </a>
                  </li>
                  <li>
                    <a href="tel:+919265804775" className="hover:text-[#e85526]">
                      +91 92658 04775
                    </a>
                  </li>
                  <li>
                    <Link href="/" className="text-[#f4b740] hover:text-[#e85526]">
                      View V1 Design →
                    </Link>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* Client / Project Marquee */}
          <div className="py-5 border-t border-b border-[#f3ede1]/12 overflow-hidden">
            <div className="flex w-max items-center gap-10 animate-hero-marquee v2-mono text-xs uppercase tracking-[0.14em] text-[#a39b8c]">
              {[0, 1].map((dup) => (
                <div key={dup} className="flex items-center gap-10 shrink-0">
                  {workData.map((w) => (
                    <span key={`${dup}-${w.slug}`} className="inline-flex items-center gap-10">
                      <span className="hover:text-[#f3ede1] transition-colors">{w.title}</span>
                      <span className="text-[#e85526]">✳</span>
                    </span>
                  ))}
                </div>
              ))}
            </div>
          </div>

          {/* Bottom Legal / Top Bar */}
          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 v2-mono text-[10px] uppercase tracking-[0.12em] text-[#a39b8c]">
            <span>&copy; {new Date().getFullYear()} Hasmat B. Patel · Version 2</span>
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              className="inline-flex items-center gap-1.5 hover:text-[#f3ede1] cursor-pointer transition-colors"
            >
              <span>Back to top</span>
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </footer>
    </>
  );
};
