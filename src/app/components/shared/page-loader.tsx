"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { workData } from "@/data/work-data";

const LOADER_IMAGES = workData.map((w) => w.image);

export const PageLoader = () => {
  const [phase, setPhase] = useState<"loading" | "exiting" | "done">("loading");
  const [progress, setProgress] = useState(0);
  const [activeImage, setActiveImage] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setPhase("done");
      return;
    }

    const start = Date.now();
    const duration = 2200;
    let rafId = 0;
    let exitTimer: number | undefined;

    const tick = () => {
      const ratio = Math.max(0, Math.min(1, (Date.now() - start) / duration));
      setProgress(Math.round(ratio * 100));
      if (ratio < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        exitTimer = window.setTimeout(() => setPhase("exiting"), 220);
      }
    };

    rafId = requestAnimationFrame(tick);

    const imageTimer = window.setInterval(() => {
      setActiveImage((prev) => (prev + 1) % LOADER_IMAGES.length);
    }, 400);

    return () => {
      cancelAnimationFrame(rafId);
      window.clearInterval(imageTimer);
      if (exitTimer) window.clearTimeout(exitTimer);
    };
  }, []);

  useEffect(() => {
    if (phase !== "exiting") return;
    const id = window.setTimeout(() => setPhase("done"), 1070);
    return () => window.clearTimeout(id);
  }, [phase]);

  useEffect(() => {
    if (phase === "done") return;
    const prevHtmlOverflow = document.documentElement.style.overflow;
    const prevBodyOverflow = document.body.style.overflow;
    document.documentElement.style.overflow = "hidden";
    document.body.style.overflow = "hidden";
    return () => {
      document.documentElement.style.overflow = prevHtmlOverflow;
      document.body.style.overflow = prevBodyOverflow;
    };
  }, [phase]);

  if (phase === "done") return null;

  const isExiting = phase === "exiting";

  return (
    <div
      aria-hidden="true"
      data-site-loader=""
      className="fixed inset-0 z-[9000] overflow-hidden pointer-events-auto"
      style={{ backgroundColor: isExiting ? "transparent" : "#ffffff" }}
    >
      {/* 4-column staggered exit curtain */}
      <div className="absolute inset-0 flex">
        {Array.from({ length: 4 }).map((_, i) => (
          <div
            key={i}
            className="h-full flex-1 bg-white"
            style={{
              transform: isExiting ? "translateY(100%)" : "translateY(0%)",
              transitionProperty: "transform",
              transitionDuration: "750ms",
              transitionDelay: isExiting ? `${(3 - i) * 80}ms` : "0ms",
              transitionTimingFunction: "cubic-bezier(0.7, 0, 0.3, 1)",
            }}
          />
        ))}
      </div>

      {/* Centered cycling project showcase card */}
      <div
        className="pointer-events-none absolute inset-0 flex items-center justify-center transition-opacity duration-250 ease-out"
        style={{ opacity: isExiting ? 0 : 1 }}
      >
        <div className="relative aspect-[462/241] w-[min(calc(100vw-2.5rem),clamp(20rem,32vw,28.875rem))] overflow-hidden bg-[#eae8e3]">
          {LOADER_IMAGES.map((src, i) => (
            <div
              key={src}
              className="absolute inset-0 transition-opacity duration-250 ease-out"
              style={{ opacity: i === activeImage ? 1 : 0 }}
            >
              <Image
                src={src}
                alt=""
                fill
                sizes="(max-width: 480px) 320px, 462px"
                priority
                className="object-cover"
              />
            </div>
          ))}
        </div>
      </div>

      {/* Bottom-right percentage counter */}
      <div
        className="pointer-events-none absolute bottom-6 right-6 md:bottom-10 md:right-11 font-mono font-medium tracking-[-0.03em] text-[#0c0c0c] tabular-nums text-[clamp(28px,3vw,44px)] leading-none transition-opacity duration-250 ease-out"
        style={{ opacity: isExiting ? 0 : 1 }}
      >
        {progress}%
      </div>
    </div>
  );
};
