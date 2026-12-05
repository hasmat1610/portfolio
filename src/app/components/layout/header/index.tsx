"use client";

import Link from "next/link";
import { useTheme } from "next-themes";
import { ArrowUpRight, FileText, Moon, Sun } from "lucide-react";
import { useEffect, useState } from "react";
import { SITE_PROFILE } from "@/data/portfolio";

const NAV_LINKS = [
  { href: "/#work", label: "Work" },
  { href: "/#experience", label: "Experience" },
  { href: "/#skills", label: "Skills" },
  { href: "/#contact", label: "Contact" },
];

export default function Header() {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const isDark = mounted && resolvedTheme === "dark";

  return (
    <header className="sticky top-0 z-40 border-b border-[var(--border)] bg-[var(--bg)]/85 backdrop-blur-md print:hidden">
      <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between gap-4 px-5 sm:px-8">
        <Link
          href="/"
          className="group inline-flex items-center gap-3 text-base font-semibold tracking-tight text-[var(--ink)]"
        >
          <span className="relative inline-flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface)] font-mono text-[11px] font-bold tracking-wider text-[var(--ink)] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105 group-hover:border-[var(--ink)]">
            HP
            <span
              className="absolute -right-0.5 -top-0.5 h-2 w-2 rounded-full bg-[var(--accent)] ring-2 ring-[var(--bg)]"
              aria-hidden="true"
            />
          </span>
          <span className="flex flex-col leading-none">
            <span className="text-[15px] font-semibold tracking-[-0.02em]">
              {SITE_PROFILE.name}
            </span>
            <span className="mt-0.5 hidden font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--muted)] sm:block">
              UI &amp; Frontend
            </span>
          </span>
        </Link>

        <nav
          aria-label="Primary Navigation"
          className="hidden items-center gap-7 text-sm font-medium text-[var(--muted)] md:flex"
        >
          {NAV_LINKS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="group relative py-1 transition-colors duration-200 hover:text-[var(--ink)]"
            >
              <span>{item.label}</span>
              <span
                className="absolute bottom-0 left-0 h-px w-0 bg-[var(--accent)] transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:w-full"
                aria-hidden="true"
              />
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2.5">
          <Link
            href={SITE_PROFILE.resumePdf}
            className="ink-btn h-9 rounded-full border border-[var(--border)] bg-[var(--surface-card)] px-4 text-xs font-semibold text-[var(--ink)] hover:border-[var(--ink)] sm:text-[13px]"
          >
            <span className="ink-btn-roll">
              <span className="ink-btn-primary">
                <FileText className="h-3.5 w-3.5 text-[var(--accent)]" aria-hidden="true" />
                <span>Resume PDF</span>
                <ArrowUpRight className="h-3.5 w-3.5 opacity-60" aria-hidden="true" />
              </span>
              <span className="ink-btn-clone" aria-hidden="true">
                <FileText className="h-3.5 w-3.5 text-[var(--accent)]" />
                <span>Resume PDF</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </span>
            </span>
          </Link>

          <button
            type="button"
            onClick={() => setTheme(isDark ? "light" : "dark")}
            aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
            title={isDark ? "Switch to light mode" : "Switch to dark mode"}
            className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface-card)] text-[var(--ink)] transition-[border-color,background-color,transform] duration-200 hover:border-[var(--ink)] hover:bg-[var(--surface)] active:scale-[0.95]"
          >
            {isDark ? (
              <Sun className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Moon className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>
    </header>
  );
}
