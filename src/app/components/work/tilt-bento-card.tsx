"use client";

import { useCallback, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";

export interface TiltBentoCardProps {
  slug: string;
  title: string;
  category: string;
  image: string;
  summary?: string;
  outcomeBadge?: string;
  stack?: string[];
  /** Pastel Light mode backdrop hex (e.g. "#dceef2") */
  backdropColor?: string;
  /** Optional Dark mode backdrop hex */
  darkBackdropColor?: string;
  priority?: boolean;
  sizes?: string;
  className?: string;
}

export function TiltBentoCard({
  slug,
  title,
  category,
  image,
  summary,
  outcomeBadge,
  stack = [],
  backdropColor = "#eaeae8",
  darkBackdropColor = "#1d1f26",
  priority = false,
  sizes = "(max-width: 768px) 100vw, 50vw",
  className = "",
}: TiltBentoCardProps) {
  const cardRef = useRef<HTMLAnchorElement | null>(null);
  const [tiltStyle, setTiltStyle] = useState<{
    transform: string;
    shineX: number;
    shineY: number;
    active: boolean;
  }>({
    transform: "perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)",
    shineX: 50,
    shineY: 50,
    active: false,
  });

  const handlePointerMove = useCallback(
    (event: React.PointerEvent<HTMLAnchorElement>) => {
      if (event.pointerType !== "mouse") return;
      if (
        typeof window !== "undefined" &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches
      ) {
        return;
      }

      const el = cardRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const px = (event.clientX - rect.left) / rect.width;
      const py = (event.clientY - rect.top) / rect.height;

      const maxTilt = 5.5;
      const rotateY = (px - 0.5) * (maxTilt * 2);
      const rotateX = (0.5 - py) * (maxTilt * 2);

      setTiltStyle({
        transform: `perspective(1000px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) scale3d(1.01, 1.01, 1.01)`,
        shineX: Math.round(px * 100),
        shineY: Math.round(py * 100),
        active: true,
      });
    },
    [],
  );

  const handlePointerLeave = useCallback(() => {
    setTiltStyle((prev) => ({
      ...prev,
      transform: "perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)",
      active: false,
    }));
  }, []);

  const cardVars = {
    "--card-bg": backdropColor,
    "--card-bg-dark": darkBackdropColor,
  } as React.CSSProperties;

  return (
    <Link
      ref={cardRef}
      href={`/work/${slug}`}
      data-bento-card
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      style={{
        ...cardVars,
        transform: tiltStyle.transform,
      }}
      className={`group relative flex flex-col overflow-hidden rounded-3xl border border-[var(--border)] bg-[var(--surface-card,var(--surface))] transition-[transform,border-color,box-shadow] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform hover:border-[var(--ink)]/30 hover:shadow-[0_24px_48px_-24px_rgba(0,0,0,0.22)] ${className}`}
    >
      {/* Subtle radial specular shine overlay */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-20 transition-opacity duration-300"
        style={{
          opacity: tiltStyle.active ? 1 : 0,
          background: `radial-gradient(circle 340px at ${tiltStyle.shineX}% ${tiltStyle.shineY}%, rgba(255,255,255,0.22), transparent 65%)`,
        }}
      />

      {/* Architectural corner crosshair ticks */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-3 left-3 z-20 h-2.5 w-2.5 border-t border-l border-[var(--ink)]/35 transition-colors duration-300 group-hover:border-[#f55b37]"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-3 right-3 z-20 h-2.5 w-2.5 border-t border-r border-[var(--ink)]/35 transition-colors duration-300 group-hover:border-[#f55b37]"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-3 left-3 z-20 h-2.5 w-2.5 border-b border-l border-[var(--ink)]/35 transition-colors duration-300 group-hover:border-[#f55b37]"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-3 right-3 z-20 h-2.5 w-2.5 border-b border-r border-[var(--ink)]/35 transition-colors duration-300 group-hover:border-[#f55b37]"
      />

      {/* Pastel / themed visual stage */}
      <div className="relative m-2.5 mb-0 overflow-hidden rounded-2xl bg-[var(--card-bg)] p-4 pb-0 dark:bg-[var(--card-bg-dark)] sm:p-5 sm:pb-0">
        {/* Top-right frosted circular arrow */}
        <span
          aria-hidden="true"
          className="absolute top-3.5 right-3.5 z-10 inline-flex h-9 w-9 items-center justify-center rounded-full border border-black/10 bg-white/75 text-[#18181b] backdrop-blur-md transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105 group-hover:bg-[#f55b37] group-hover:text-white dark:border-white/15 dark:bg-black/55 dark:text-white dark:group-hover:bg-[#f55b37]"
        >
          <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </span>

        {/* Screenshot frame */}
        <div className="relative aspect-[16/10] w-full overflow-hidden rounded-t-xl border border-b-0 border-black/10 bg-[var(--surface)] shadow-sm dark:border-white/10 md:aspect-auto md:h-56 lg:h-[264px]">
          <Image
            src={image}
            alt={`${title} interface preview`}
            fill
            priority={priority}
            sizes={sizes}
            className="object-cover object-top transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
          />
        </div>

        {/* Bottom-left pill label */}
        <div className="pointer-events-none absolute bottom-3.5 left-3.5 z-10 flex flex-wrap items-center gap-1.5">
          <span className="rounded-full border border-black/10 bg-white/85 px-3 py-1 text-[11px] font-semibold tracking-wide text-[#18181b] backdrop-blur-md dark:border-white/15 dark:bg-black/65 dark:text-white">
            {category}
          </span>
          {outcomeBadge ? (
            <span className="rounded-full border border-[#f55b37]/30 bg-[#f55b37]/90 px-2.5 py-1 text-[11px] font-semibold text-white backdrop-blur-md">
              {outcomeBadge}
            </span>
          ) : null}
        </div>
      </div>

      {/* Card body + THE CASE STUDY -> footer bar */}
      <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
        <div>
          <h3 className="text-xl font-semibold tracking-[-0.02em] text-[var(--ink)] transition-colors duration-200 group-hover:text-[#f55b37]">
            {title}
          </h3>
          {summary ? (
            <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-[var(--muted)]">
              {summary}
            </p>
          ) : null}

          {stack.length > 0 ? (
            <div className="mt-4 flex flex-wrap gap-1.5">
              {stack.slice(0, 4).map((item) => (
                <span
                  key={item}
                  className="rounded-full border border-[var(--border)] bg-[var(--bg)]/70 px-2.5 py-0.5 text-[11px] font-medium text-[var(--muted)]"
                >
                  {item}
                </span>
              ))}
            </div>
          ) : null}
        </div>

        <div className="mt-5 flex items-center justify-between border-t border-[var(--border)] pt-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--ink)]">
          <span className="transition-colors duration-200 group-hover:text-[#f55b37]">
            THE CASE STUDY
          </span>
          <ArrowRight
            aria-hidden="true"
            className="h-4 w-4 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-1.5 group-hover:text-[#f55b37]"
          />
        </div>
      </div>
    </Link>
  );
}

export default TiltBentoCard;
