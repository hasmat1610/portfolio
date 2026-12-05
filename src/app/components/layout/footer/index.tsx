import Link from "next/link";
import { ArrowUpRight, FileText, Mail, Phone } from "lucide-react";
import { SITE_PROFILE } from "@/data/portfolio";

const FOOTER_PAGES = [
  { href: "/#work", label: "Selected Work" },
  { href: "/#experience", label: "Experience" },
  { href: "/#skills", label: "Skills & Process" },
  { href: SITE_PROFILE.resumePdf, label: "Resume PDF" },
];

const FOOTER_SKILLS = [
  "React.js & Next.js",
  "TypeScript & Astro",
  "Tailwind CSS & SCSS",
  "Figma MCP & Design Systems",
  "WordPress & Elementor",
  "GSAP, Lenis & WebGL",
];

export default function Footer() {
  return (
    <footer
      id="contact"
      className="relative mt-24 overflow-hidden bg-gradient-to-b from-[#141518] to-[#0b0b0c] text-[#f4f4f2] print:hidden"
    >
      {/* Subtle architectural top hairline + ambient horizon glow */}
      <div
        className="h-px w-full bg-gradient-to-r from-transparent via-white/15 to-transparent"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -top-40 left-1/2 h-80 w-[680px] -translate-x-1/2 rounded-full bg-[#f55b37]/[0.07] blur-3xl"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-[1200px] px-5 pt-16 pb-12 sm:px-8 sm:pt-24 sm:pb-14">
        {/* Top Conversation Band */}
        <div className="flex flex-col justify-between gap-10 border-b border-white/10 pb-14 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-3 py-1 font-mono text-[11px] uppercase tracking-[0.14em] text-[#a1a1aa]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#f55b37]" aria-hidden="true" />
              <span>Let&apos;s Connect &middot; {SITE_PROFILE.location}</span>
            </div>

            <h2 className="mt-5 text-4xl font-semibold tracking-[-0.03em] text-[#f4f4f2] sm:text-5xl sm:leading-[1.05]">
              It starts with a conversation<span className="text-[#f55b37]">.</span>
            </h2>

            <p className="mt-4 max-w-[54ch] text-base leading-relaxed text-[#a1a1aa]">
              {SITE_PROFILE.role} with {SITE_PROFILE.experienceBadge}. Available for product teams, design-system engineering, and high-craft web builds.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3.5">
            <a
              href={`mailto:${SITE_PROFILE.email}`}
              className="ink-btn h-12 rounded-full bg-[#f7f7f3] px-6 text-sm font-semibold text-[#18181b] hover:bg-white"
            >
              <span className="ink-btn-roll">
                <span className="ink-btn-primary">
                  <Mail className="h-4 w-4 text-[#f55b37]" aria-hidden="true" />
                  <span>{SITE_PROFILE.email}</span>
                </span>
                <span className="ink-btn-clone" aria-hidden="true">
                  <Mail className="h-4 w-4 text-[#f55b37]" />
                  <span>{SITE_PROFILE.email}</span>
                </span>
              </span>
            </a>

            <Link
              href={SITE_PROFILE.resumePdf}
              className="ink-btn h-12 rounded-full border border-white/20 bg-white/[0.05] px-6 text-sm font-semibold text-[#f4f4f2] hover:border-white/50 hover:bg-white/[0.1]"
            >
              <span className="ink-btn-roll">
                <span className="ink-btn-primary">
                  <FileText className="h-4 w-4 text-[#f55b37]" aria-hidden="true" />
                  <span>Resume PDF</span>
                  <ArrowUpRight className="h-4 w-4 opacity-70" aria-hidden="true" />
                </span>
                <span className="ink-btn-clone" aria-hidden="true">
                  <FileText className="h-4 w-4 text-[#f55b37]" />
                  <span>Resume PDF</span>
                  <ArrowUpRight className="h-4 w-4" />
                </span>
              </span>
            </Link>
          </div>
        </div>

        {/* Middle Directory Grid */}
        <div className="grid grid-cols-1 gap-10 py-12 sm:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="inline-flex items-center gap-3">
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] font-mono text-xs font-bold tracking-wider text-[#f4f4f2]">
                HP
              </span>
              <div>
                <p className="text-sm font-semibold text-[#f4f4f2]">{SITE_PROFILE.name}</p>
                <p className="font-mono text-[11px] text-[#a1a1aa]">{SITE_PROFILE.role}</p>
              </div>
            </div>

            <div className="mt-6 flex flex-col gap-3 text-sm text-[#a1a1aa]">
              <a
                href={SITE_PROFILE.phoneHref}
                className="inline-flex w-fit items-center gap-2 transition-colors duration-200 hover:text-[#f4f4f2]"
              >
                <Phone className="h-3.5 w-3.5 text-[#f55b37]" aria-hidden="true" />
                <span>{SITE_PROFILE.phoneDisplay}</span>
              </a>
              <div className="flex items-center gap-5 pt-1">
                <a
                  href={SITE_PROFILE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-1 transition-colors duration-200 hover:text-[#f4f4f2]"
                >
                  <span>LinkedIn</span>
                  <ArrowUpRight
                    className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </a>
                <a
                  href={SITE_PROFILE.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-1 transition-colors duration-200 hover:text-[#f4f4f2]"
                >
                  <span>GitHub</span>
                  <ArrowUpRight
                    className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </a>
              </div>
            </div>
          </div>

          <div className="lg:col-span-3">
            <h3 className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#a1a1aa]">
              Pages
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#d4d4d8]">
              {FOOTER_PAGES.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="inline-flex items-center gap-1.5 transition-colors duration-200 hover:text-[#f55b37]"
                  >
                    <span>{item.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-4">
            <h3 className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#a1a1aa]">
              Skills
            </h3>
            <ul className="mt-4 grid grid-cols-1 gap-x-4 gap-y-2 text-sm text-[#d4d4d8] sm:grid-cols-2">
              {FOOTER_SKILLS.map((skill) => (
                <li key={skill} className="text-[#a1a1aa]">
                  {skill}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="flex flex-col justify-between gap-3 border-t border-white/10 pt-6 font-mono text-xs text-[#71717a] sm:flex-row sm:items-center">
          <p>
            &copy; {new Date().getFullYear()} {SITE_PROFILE.name}. All rights reserved.
          </p>
          <p>{SITE_PROFILE.location} &middot; 90+ PageSpeed &amp; WCAG-first UI</p>
        </div>
      </div>
    </footer>
  );
}
