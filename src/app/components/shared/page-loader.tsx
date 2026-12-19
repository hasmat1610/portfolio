"use client";

import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { workData } from "@/data/work-data";

const LOADER_IMAGES = workData.slice(0, 6).map((w) => w.image);
const LOADER_SESSION_KEY = "hasmat_loader_seen";

export const PageLoader = () => {
  const pathname = usePathname();
  const isV2 = pathname?.startsWith("/v2");

  const [phase, setPhase] = useState<"loading" | "exiting" | "done">("loading");
  const [progress, setProgress] = useState(0);
  const [activeImage, setActiveImage] = useState(0);

  useEffect(() => {
    const alreadySeen =
      typeof window !== "undefined" &&
      window.sessionStorage.getItem(LOADER_SESSION_KEY) === "1";

    if (alreadySeen || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setPhase("done");
      return;
    }

    try {
      window.sessionStorage.setItem(LOADER_SESSION_KEY, "1");
    } catch {
      // ignore storage errors
    }

    const start = Date.now();
    const duration = 1200;
    let rafId = 0;
    let exitTimer: number | undefined;

    const tick = () => {
      const ratio = Math.max(0, Math.min(1, (Date.now() - start) / duration));
      setProgress(Math.round(ratio * 100));
      if (ratio < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        exitTimer = window.setTimeout(() => setPhase("exiting"), 160);
      }
    };

    rafId = requestAnimationFrame(tick);

    const imageTimer = window.setInterval(() => {
      setActiveImage((prev) => (prev + 1) % LOADER_IMAGES.length);
    }, 320);

    return () => {
      cancelAnimationFrame(rafId);
      window.clearInterval(imageTimer);
      if (exitTimer) window.clearTimeout(exitTimer);
    };
  }, []);

  useEffect(() => {
    if (phase !== "exiting") return;
    const id = window.setTimeout(() => setPhase("done"), 950);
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
  const panelBg = isV2 ? "bg-[#f6f3ec]" : "bg-white";
  const textColor = isV2 ? "text-[#161513]" : "text-[#0c0c0c]";
  const accentColor = isV2 ? "text-[#d9481c]" : "text-[#ff4d1c]";

  return (
    <div
      data-site-loader=""
      className="fixed inset-0 z-[9000] overflow-hidden pointer-events-auto"
      style={{
        backgroundColor: isExiting
          ? "transparent"
          : isV2
            ? "#f6f3ec"
            : "#ffffff",
      }}
    >
      {/* 4-column staggered exit curtain */}
      <div className="absolute inset-0 flex">
        {Array.from({ length: 4 }).map((_, i) => (
          <div
            key={i}
            className={`h-full flex-1 ${panelBg}`}
            style={{
              transform: isExiting ? "translateY(100%)" : "translateY(0%)",
              transitionProperty: "transform",
              transitionDuration: "720ms",
              transitionDelay: isExiting ? `${(3 - i) * 70}ms` : "0ms",
              transitionTimingFunction: "cubic-bezier(0.7, 0, 0.3, 1)",
            }}
          />
        ))}
      </div>

      {/* Top-left brand mark */}
      <div
        className={`pointer-events-none absolute top-6 left-6 md:top-8 md:left-10 flex items-center gap-1.5 font-extrabold tracking-[-0.04em] text-xl transition-opacity duration-250 ease-out ${textColor}`}
        style={{ opacity: isExiting ? 0 : 1 }}
      >
        <span>{isV2 ? "hasmat patel" : "Hasmat Patel"}</span>
        <span className={accentColor} aria-hidden="true">
          {isV2 ? "✳" : "·"}
        </span>
      </div>

      {/* Centered cycling project showcase card */}
      <div
        className="pointer-events-none absolute inset-0 flex items-center justify-center transition-opacity duration-250 ease-out"
        style={{ opacity: isExiting ? 0 : 1 }}
      >
        <div
          className={`relative aspect-[462/260] w-[min(calc(100vw-2.5rem),clamp(20rem,32vw,29rem))] overflow-hidden ${
            isV2
              ? "rounded-[20px] border border-[#e5dfd0] bg-[#efeadd] shadow-[0_24px_60px_-28px_rgba(22,21,19,0.28)]"
              : "bg-[#eae8e3]"
          }`}
        >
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
                priority={i === 0}
                className="object-cover"
              />
            </div>
          ))}
        </div>
      </div>

      {/* Bottom bar: Skip button + percentage counter */}
      <div
        className="absolute bottom-6 inset-x-6 md:bottom-10 md:inset-x-11 flex items-end justify-between transition-opacity duration-250 ease-out"
        style={{ opacity: isExiting ? 0 : 1 }}
      >
        <button
          type="button"
          onClick={() => setPhase("exiting")}
          className={`inline-flex items-center gap-1.5 px-4 py-2 text-[11px] font-bold uppercase tracking-[0.12em] cursor-pointer transition-colors ${
            isV2
              ? "rounded-full bg-[#161513] text-[#f3ede1] hover:bg-[#d14419] v2-mono"
              : "bg-[#0c0c0c] text-white hover:bg-[#ff4d1c] font-mono"
          }`}
        >
          <span>Skip intro</span>
          <span aria-hidden="true">»</span>
        </button>

        <div
          className={`pointer-events-none font-mono font-medium tracking-[-0.03em] tabular-nums text-[clamp(28px,3vw,44px)] leading-none ${
            isV2 ? "v2-mono text-[#d9481c]" : "text-[#0c0c0c]"
          }`}
        >
          {progress}%
        </div>
      </div>
    </div>
  );
};
