"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowLeft, ArrowRight, ArrowUpRight, ChevronsRight } from "lucide-react";
import Link from "next/link";
import { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { workData } from "@/data/work-data";
import { ImageWithLoader } from "../shared/image-with-loader";
import { V2SkyCanvas } from "./v2-sky-canvas";

gsap.registerPlugin(ScrollTrigger);

const WHEEL_SLUGS = [
  "collegeease",
  "sm92",
  "divorcex",
  "aciesinternational",
  "goodfellowfarms",
  "dustwun",
  "spindelsanera",
  "mukandsumi",
];

type FilterKey = "all" | "react" | "wordpress";

type SpatialMetrics = {
  winW: number;
  winH: number;
  ox: number;
  oy: number;
  extW: number;
  extH: number;
  extX: number;
  extY: number;
  sv: number;
  holeW: number;
  holeH: number;
  cx: number;
  cy: number;
};

/**
 * Exact spatial matrix from the simplyworks hm-stage inline script:
 * - Window frame source: 2688 x 1520
 * - Window cutout hole:  2039 x 1135 centered at (1337.5, 739.5)
 * - Exterior stage:      16:9 scaled to cleanly cover the window cutout
 */
function computeSpatialMetrics(vw: number, vh: number): SpatialMetrics {
  const Ww = Math.max(vw, (vh * 2688) / 1520);
  const Wh = (Ww * 1520) / 2688;
  const k = Ww / 2688;
  const ox = (vw - Ww) / 2;
  const oy = (vh - Wh) / 2;

  const HW = 2040 * k;
  const HH = 1135 * k;
  const sx = ox + 1344 * k;
  const sy = oy + 739.5 * k;

  const VW = Math.max(vw, (vh * 16) / 9);
  const VH = (VW * 9) / 16;

  const s0 = Math.max((HW * 1.12) / VW, (HH * 1.12) / VH);
  const sr = Math.max(
    (2 * Math.max(sx, vw - sx)) / VW,
    (2 * Math.max(sy, vh - sy)) / VH
  );
  const sv = Math.max(
    s0,
    Math.min(Math.max((HW * 1.02) / VW, (HH * 1.02) / VH), sr)
  );

  return {
    winW: Ww,
    winH: Wh,
    ox,
    oy,
    extW: VW,
    extH: VH,
    extX: sx - (VW * sv) / 2,
    extY: sy - (VH * sv) / 2,
    sv,
    holeW: HW,
    holeH: HH,
    cx: sx,
    cy: sy,
  };
}

export const V2HeroWheel = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const extRef = useRef<HTMLDivElement>(null);
  const winRef = useRef<HTMLDivElement>(null);
  const copyRef = useRef<HTMLDivElement>(null);
  const shadeRef = useRef<HTMLDivElement>(null);
  const metricsRef = useRef<SpatialMetrics | null>(null);
  const pinTriggerRef = useRef<ScrollTrigger | null>(null);

  const [filter, setFilter] = useState<FilterKey>("all");
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [wheelProgress, setWheelProgress] = useState(0); // 0 = tucked hub, 1 = expanded 360° wheel
  const [wheelInteractive, setWheelInteractive] = useState(false);
  const [copyHidden, setCopyHidden] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  const wheelItems = useMemo(
    () =>
      WHEEL_SLUGS.map((slug) => workData.find((w) => w.slug === slug)).filter(
        (w): w is (typeof workData)[number] => Boolean(w)
      ),
    []
  );

  const filteredItems = useMemo(
    () =>
      filter === "all"
        ? wheelItems
        : wheelItems.filter((w) => w.category === filter),
    [filter, wheelItems]
  );

  const safeIdx = selectedIdx % Math.max(1, filteredItems.length);
  const activeWork = filteredItems[safeIdx] ?? wheelItems[0];

  const handleFilter = (next: FilterKey) => {
    setFilter(next);
    setSelectedIdx(0);
  };

  const prev = () =>
    setSelectedIdx((i) => (i - 1 + filteredItems.length) % filteredItems.length);
  const next = () =>
    setSelectedIdx((i) => (i + 1) % filteredItems.length);

  // Exact inline spatial matrix synced on mount & resize
  useLayoutEffect(() => {
    const st = stageRef.current;
    const ext = extRef.current;
    const win = winRef.current;
    const copy = copyRef.current;
    const shade = shadeRef.current;
    if (!st || !ext || !win || !copy) return;

    const applyLayout = () => {
      const vw = st.clientWidth || window.innerWidth;
      const vh = st.clientHeight || window.innerHeight;
      setIsMobile(vw < 640);

      const m = computeSpatialMetrics(vw, vh);
      metricsRef.current = m;

      win.style.width = `${m.winW}px`;
      win.style.height = `${m.winH}px`;
      win.style.transform = `translate(${m.ox}px, ${m.oy}px) scale(1)`;

      ext.style.width = `${m.extW}px`;
      ext.style.height = `${m.extH}px`;
      ext.style.transform = `translate(${m.extX}px, ${m.extY}px) scale(${m.sv})`;

      let cy: string;
      if (vw / vh < 0.8) {
        cy = `${Math.min(62, Math.max(42, (m.cy / vh) * 100))}%`;
      } else {
        const h = copy.offsetHeight / 2;
        const winTop = m.oy + 172 * (m.winH / 1520);
        // Guarantee eyebrow clears header/bevel AND trust line clears rooftop billboard spotlights
        const minCenter = Math.max(winTop + h + 28, h + 102);
        cy = `${(
          (Math.min(vh - h - 24, Math.max(minCenter, m.cy - m.holeH * 0.175)) / vh) *
          100
        ).toFixed(2)}%`;
      }
      st.style.setProperty("--cyc", cy);
      st.style.setProperty("--cy", "54%");

      if (shade) {
        shade.style.setProperty("--bw", `${copy.offsetWidth}px`);
        shade.style.setProperty("--bh", `${copy.offsetHeight}px`);
      }
    };

    applyLayout();
    window.addEventListener("resize", applyLayout);
    return () => window.removeEventListener("resize", applyLayout);
  }, []);

  // Scroll-scrubbed timeline matching simplyworks:
  // Hero -> zoom through window hole -> flat dark -> b0/b1/b2 beats -> split wordmark -> wheel bloom
  useEffect(() => {
    const stage = stageRef.current;
    const ext = extRef.current;
    const win = winRef.current;
    if (!stage || !ext || !win) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      setWheelProgress(1);
      setWheelInteractive(true);
      return;
    }

    const ctx = gsap.context(() => {
      // Continuous ambient Ahmedabad Metro glide between station dome and right heritage building
      gsap.fromTo(
        ".hm-train",
        { x: -16 },
        {
          x: 24,
          duration: 13,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
        }
      );

      // Multi-layer scroll-scrubbed parallax (Awwwards depth stack: sky -> distant -> mid -> river -> viaduct)
      // Foreground right building & rooftop billboard stay locked together so the sign never detaches.
      const parallaxPlanes: { selector: string; x: number; y: number }[] = [
        { selector: ".hm-kites-layer", x: -46, y: -22 },
        { selector: ".hm-far-skyline", x: -82, y: 34 },
        { selector: ".hm-mid-buildings", x: -56, y: 20 },
        { selector: ".hm-riverfront", x: -34, y: 12 },
        { selector: ".hm-trees", x: -18, y: 4 },
        { selector: ".hm-viaduct", x: 14, y: -6 },
        { selector: ".hm-train-parallax", x: 14, y: -6 },
      ];

      const tl = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          trigger: stage,
          start: "top top",
          end: "+=380%",
          pin: true,
          scrub: 0.65,
          anticipatePin: 1,
          onUpdate: (self) => {
            const p = self.progress;
            // Toggle dark header state instantaneously when flat dark wash covers the top bar
            const isDark = p >= 0.23;
            if (sectionRef.current?.getAttribute("data-v2-dark") !== String(isDark)) {
              sectionRef.current?.setAttribute("data-v2-dark", String(isDark));
              window.dispatchEvent(new CustomEvent("v2:surface", { detail: isDark }));
            }
            // Disable hero copy pointer events as soon as fade begins
            setCopyHidden(p >= 0.1);
            // Expand wheel smoothly between 0.75 and 0.90 (gives split wordmark clean breathing room)
            const wp = Math.max(0, Math.min(1, (p - 0.75) / 0.15));
            setWheelProgress(wp);
            setWheelInteractive(p >= 0.82);
          },
        },
      });

      pinTriggerRef.current = tl.scrollTrigger ?? null;

      // 0.00 -> 0.14: Fade hero copy, shade, skip & scroll cue
      tl.to([".hm-copy", ".hm-shade", ".hm-skip", ".hm-cue"], {
        opacity: 0,
        duration: 0.12,
      }, 0.02);

      // 0.02 -> 0.30: Depth-sorted city parallax while zooming through the studio window
      parallaxPlanes.forEach(({ selector, x, y }) => {
        tl.to(selector, { x, y, duration: 0.28, ease: "power1.inOut" }, 0.02);
      });

      // 0.04 -> 0.30: Push window frame past camera using exact base coordinates (origin-top-left)
      tl.to(win, {
        scale: 2.55,
        x: () => {
          const m = metricsRef.current;
          return m ? m.cx - (m.cx - m.ox) * 2.55 : 0;
        },
        y: () => {
          const m = metricsRef.current;
          return m ? m.cy - (m.cy - m.oy) * 2.55 : 0;
        },
        opacity: 0,
        duration: 0.26,
        ease: "power2.in",
      }, 0.04);

      tl.to(ext, {
        scale: () => (metricsRef.current?.sv ?? 1) * 1.65,
        x: () => (metricsRef.current?.extX ?? 0) - (metricsRef.current?.extW ?? 1440) * 0.16,
        y: () => (metricsRef.current?.extY ?? 0) + (metricsRef.current?.extH ?? 810) * 0.05,
        duration: 0.28,
        ease: "power2.inOut",
      }, 0.04);

      // 0.22 -> 0.29: Reveal flat #161513 dark layer + hm-fly cleanly before Beat 01
      tl.to(".hm-flat", { opacity: 1, duration: 0.07 }, 0.22);
      tl.to(".hm-fly", { opacity: 1, duration: 0.05 }, 0.24);

      // 0.30 -> 0.42: Beat 01
      tl.fromTo(".hm-b0", { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 0.04 }, 0.3);
      tl.to(".hm-b0", { opacity: 0, y: -16, duration: 0.04 }, 0.39);

      // 0.44 -> 0.56: Beat 02
      tl.fromTo(".hm-b1", { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 0.04 }, 0.44);
      tl.to(".hm-b1", { opacity: 0, y: -16, duration: 0.04 }, 0.53);

      // 0.67 -> 0.78: Fade Beat 03 out, reveal hasmat [hub] patel lockup cleanly, then split wordmark to birth wheel
      tl.to(".hm-b2", { opacity: 0, y: -16, duration: 0.04 }, 0.67);
      tl.fromTo(".hm-center", { opacity: 0, scale: 0.92 }, { opacity: 1, scale: 1, duration: 0.035 }, 0.685);
      tl.to(".hm-wl", { x: -42, opacity: 0, duration: 0.05 }, 0.72);
      tl.to(".hm-wr", { x: 42, opacity: 0, duration: 0.05 }, 0.72);
      tl.to(".hm-mini", { opacity: 1, rotation: 180, duration: 0.14 }, 0.76);
      tl.fromTo(
        ".hm-head",
        { opacity: 0, y: 14 },
        { opacity: 1, y: 0, duration: 0.09 },
        0.79
      );
      tl.fromTo(
        [".hm-panel", ".hm-ctrl"],
        { opacity: 0, y: 14 },
        { opacity: 1, y: 0, duration: 0.09 },
        0.8
      );
    }, sectionRef);

    // Silky damped pointer-move parallax on non-touch desktop (zero React re-renders)
    const isFinePointer = window.matchMedia("(pointer: fine)").matches;
    let cleanupPointer: (() => void) | undefined;

    if (isFinePointer) {
      const pointerSpecs: { el: Element | null; mx: number; my: number }[] = [
        { el: stage.querySelector(".hm-kites-ptr"), mx: 18, my: 11 },
        { el: stage.querySelector(".hm-far-ptr"), mx: 24, my: 10 },
        { el: stage.querySelector(".hm-mid-ptr"), mx: 15, my: 7 },
        { el: stage.querySelector(".hm-river-ptr"), mx: 8, my: 4 },
        { el: stage.querySelector(".hm-trees-ptr"), mx: 4, my: 2 },
      ];

      const setters = pointerSpecs
        .filter((s): s is { el: Element; mx: number; my: number } => Boolean(s.el))
        .map(({ el, mx, my }) => ({
          qx: gsap.quickTo(el, "x", { duration: 0.9, ease: "power3.out" }),
          qy: gsap.quickTo(el, "y", { duration: 0.9, ease: "power3.out" }),
          mx,
          my,
        }));

      const onPointerMove = (e: PointerEvent) => {
        if ((pinTriggerRef.current?.progress ?? 0) > 0.16) return;
        const nx = (e.clientX / window.innerWidth - 0.5) * 2;
        const ny = (e.clientY / window.innerHeight - 0.5) * 2;
        setters.forEach(({ qx, qy, mx, my }) => {
          qx(-nx * mx);
          qy(-ny * my);
        });
      };

      const onPointerLeave = () => {
        setters.forEach(({ qx, qy }) => {
          qx(0);
          qy(0);
        });
      };

      stage.addEventListener("pointermove", onPointerMove, { passive: true });
      stage.addEventListener("pointerleave", onPointerLeave, { passive: true });
      cleanupPointer = () => {
        stage.removeEventListener("pointermove", onPointerMove);
        stage.removeEventListener("pointerleave", onPointerLeave);
      };
    }

    return () => {
      cleanupPointer?.();
      pinTriggerRef.current = null;
      ctx.revert();
    };
  }, []);

  const skipIntro = () => {
    const trigger = pinTriggerRef.current;
    if (trigger) {
      const targetY = trigger.start + (trigger.end - trigger.start) * 0.94;
      window.scrollTo({ top: targetY, behavior: "smooth" });
    }
  };

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  // Smoothly interpolate card dimensions & orbit radius between tucked hub (wp=0) and full wheel (wp=1)
  const easeOut = 1 - Math.pow(1 - wheelProgress, 3);
  const cardW = isMobile
    ? 14 + (92 - 14) * easeOut
    : 15 + (144 - 15) * easeOut;
  const cardH = isMobile
    ? 24 + (64 - 24) * easeOut
    : 26 + (96 - 26) * easeOut;
  const cardRadius = isMobile
    ? 7 + (10 - 7) * easeOut
    : 8 + (14 - 8) * easeOut;
  const orbitR = isMobile
    ? 34 + (120 - 34) * easeOut
    : 36 + (192 - 36) * easeOut;
  const hubSize = isMobile
    ? 18 + (52 - 18) * easeOut
    : 20 + (72 - 20) * easeOut;

  // Rotate the wheel so the selected card aligns cleanly to the top
  const activeWheelIndex = wheelItems.findIndex((w) => w.slug === activeWork.slug);
  const wheelAngleDeg =
    -(activeWheelIndex >= 0 ? activeWheelIndex : 0) * (360 / wheelItems.length);

  const filters: { key: FilterKey; label: string; count: number }[] = [
    { key: "all", label: "All", count: wheelItems.length },
    {
      key: "react",
      label: "React & Next.js",
      count: wheelItems.filter((w) => w.category === "react").length,
    },
    {
      key: "wordpress",
      label: "WordPress",
      count: wheelItems.filter((w) => w.category === "wordpress").length,
    },
  ];

  return (
    <section
      id="v2-hero"
      ref={sectionRef}
      className="hm-section relative w-full bg-[#161513]"
      data-theme="light"
      aria-label="Hasmat Patel studio window intro and selected work wheel"
    >
      <div
        ref={stageRef}
        data-hm="stage"
        className="hm-stage relative h-[100svh] min-h-[620px] w-full overflow-hidden bg-[#eedfc5]"
        style={{ "--cyc": "46.26%", "--cy": "54%" } as React.CSSProperties}
      >
        {/* === hm-ext: Exact 16:9 scaled exterior container (origin-top-left matches inline matrix math!) === */}
        <div
          ref={extRef}
          data-hm="ext"
          className="hm-ext absolute top-0 left-0 origin-top-left will-change-transform"
          style={{ visibility: "visible" }}
        >
          {/* Poster / Illustrated sky + skyline + viaduct + train + billboard */}
          <div
            className="hm-poster absolute inset-0"
            style={{
              background:
                "linear-gradient(180deg, #6cb6ef 0%, #9cd0f6 38%, #d2eafa 66%, #eff5f9 80%, #f4ebd8 100%)",
            }}
          >
            {/* Volumetric Three.js GLSL morning sky, Mie sun glow & drifting FBM cumulus clouds */}
            <V2SkyCanvas />

            {/* Subtle Uttarayan kites drifting in the far left sky (Ahmedabad touch) */}
            <div className="hm-kites-layer pointer-events-none hidden sm:block absolute top-[14%] left-[9%] w-[120px] md:w-[155px] will-change-transform">
              <div className="hm-kites-ptr will-change-transform">
                <svg
                  aria-hidden="true"
                  viewBox="0 0 260 180"
                  className="w-full h-auto opacity-85"
                >
                  <g className="hm-kite-sway" style={{ animationDelay: "0s" }}>
                    <g transform="translate(36, 44) rotate(-18)">
                      <polygon points="0,-16 14,0 0,18 -14,0" fill="#d9481c" />
                      <polygon points="0,18 6,26 -6,26" fill="#d9481c" />
                      <line x1="0" y1="-16" x2="0" y2="18" stroke="#f6f3ec" strokeWidth="1.2" opacity="0.8" />
                      <path d="M-14,0 Q0,-8 14,0" fill="none" stroke="#f6f3ec" strokeWidth="1.2" opacity="0.8" />
                      <path d="M0,26 Q-12,48 -6,74" fill="none" stroke="#161513" strokeWidth="0.9" opacity="0.35" />
                    </g>
                  </g>
                  <g className="hm-kite-sway" style={{ animationDelay: "-2.4s", animationDuration: "8.8s" }}>
                    <g transform="translate(116, 26) rotate(14) scale(0.75)">
                      <polygon points="0,-16 14,0 0,18 -14,0" fill="#f4b740" />
                      <polygon points="0,18 6,26 -6,26" fill="#f4b740" />
                      <line x1="0" y1="-16" x2="0" y2="18" stroke="#161513" strokeWidth="1" opacity="0.4" />
                      <path d="M0,26 Q10,50 4,76" fill="none" stroke="#161513" strokeWidth="0.9" opacity="0.3" />
                    </g>
                  </g>
                  <g className="hm-kite-sway" style={{ animationDelay: "-4.6s", animationDuration: "6.4s" }}>
                    <g transform="translate(178, 68) rotate(-8) scale(0.55)">
                      <polygon points="0,-16 14,0 0,18 -14,0" fill="#1b75bc" />
                      <polygon points="0,18 6,26 -6,26" fill="#1b75bc" />
                      <path d="M0,26 Q-8,46 -12,72" fill="none" stroke="#161513" strokeWidth="0.9" opacity="0.3" />
                    </g>
                  </g>
                </svg>
              </div>
            </div>

            {/* Cityscape, Viaduct, Train & Arched Right Building */}
            <svg
              aria-hidden="true"
              viewBox="0 0 1920 700"
              preserveAspectRatio="xMidYMax slice"
              className="pointer-events-none absolute bottom-0 inset-x-0 w-full h-[68%]"
            >
              {/* Distant pale blue skyline with depth facets & spires */}
              <g className="hm-far-skyline">
                <g className="hm-far-ptr">
                {/* Tall stepped glass tower */}
                <rect x="420" y="138" width="44" height="420" fill="#c3d8e8" />
                <rect x="464" y="138" width="22" height="420" fill="#adc6d9" />
                <rect x="434" y="106" width="38" height="32" fill="#c9deed" />
                <rect x="451" y="40" width="4" height="66" fill="#a2bdd1" />
                <rect x="462" y="60" width="3" height="46" fill="#a2bdd1" />
                {[165, 195, 225, 255, 285, 315, 345].map((y) => (
                  <line key={`t1-${y}`} x1="428" y1={y} x2="458" y2={y} stroke="#dbe9f4" strokeWidth="3" opacity="0.7" />
                ))}

                {/* Twin-setback modern tower */}
                <rect x="502" y="192" width="66" height="366" fill="#c9dceb" />
                <rect x="568" y="192" width="24" height="366" fill="#b4cce0" />
                <rect x="514" y="170" width="54" height="22" fill="#d3e3f0" />
                {[215, 245, 275, 305, 335].map((y) => (
                  <line key={`t2-${y}`} x1="510" y1={y} x2="562" y2={y} stroke="#e3eef6" strokeWidth="2.5" opacity="0.65" />
                ))}

                {/* Tapered landmark spire (subtle GIFT City silhouette) */}
                <path d="M608 158h56l8 400h-72Z" fill="#bed4e6" />
                <path d="M664 158h14l8 400h-22Z" fill="#a9c3d8" />
                <rect x="622" y="128" width="28" height="30" fill="#c9deee" />
                <rect x="634" y="88" width="4" height="40" fill="#9fb9cf" />

                {/* Low horizon towers leaving center sky crisp & open */}
                <rect x="698" y="218" width="76" height="340" fill="#c8dceb" />
                <rect x="774" y="218" width="22" height="340" fill="#b4cce0" />
                <rect x="816" y="190" width="84" height="368" fill="#c3d8e8" />
                <rect x="900" y="190" width="26" height="368" fill="#adc6d9" />
                <rect x="968" y="232" width="96" height="326" fill="#cbe0ee" />
                <rect x="1142" y="182" width="86" height="376" fill="#c0d6e7" />
                <rect x="1228" y="182" width="22" height="376" fill="#abc5d9" />
                <rect x="1298" y="230" width="78" height="328" fill="#c9deec" />
                </g>
              </g>

              {/* Detailed warm sandstone, ochre & terracotta mid-rise buildings */}
              <g className="hm-mid-buildings">
                <g className="hm-mid-ptr">
                {/* Far-left corner building (lit front + shaded side + parapet) */}
                <rect x="0" y="278" width="78" height="360" fill="#e6cfa9" />
                <rect x="78" y="278" width="28" height="360" fill="#c9ab80" />
                <rect x="-2" y="268" width="110" height="12" fill="#d3b489" />
                <rect x="8" y="248" width="44" height="20" fill="#dec299" />
                {[306, 344, 382, 420, 458].map((wy) =>
                  [14, 42].map((wx) => (
                    <g key={`bl-${wx}-${wy}`}>
                      <rect x={wx} y={wy} width="16" height="24" rx="2" fill="#9c7c57" />
                      <rect x={wx + 2} y={wy + 2} width="12" height="9" fill="#c5d7e0" opacity="0.55" />
                      <rect x={wx - 2} y={wy + 24} width="20" height="4" fill="#c6a678" />
                    </g>
                  ))
                )}

                {/* Warm ochre heritage mid-rise with arched top floor */}
                <rect x="106" y="328" width="96" height="310" fill="#e8c38c" />
                <rect x="202" y="328" width="24" height="310" fill="#c79e64" />
                <rect x="100" y="318" width="130" height="12" fill="#d4aa6e" />
                <rect x="122" y="294" width="64" height="24" fill="#edd0a2" />
                <rect x="118" y="288" width="72" height="6" fill="#c99f65" />
                {[120, 148, 176].map((wx) => (
                  <g key={`ba-${wx}`}>
                    <path d={`M${wx} 366v-16a8 8 0 0 1 16 0v16Z`} fill="#8f653c" />
                    <rect x={wx} y={388} width="16" height="22" rx="1.5" fill="#9b7045" />
                    <rect x={wx} y={426} width="16" height="22" rx="1.5" fill="#9b7045" />
                    <rect x={wx - 2} y={410} width="20" height="4" fill="#c99f65" />
                    <rect x={wx - 2} y={448} width="20" height="4" fill="#c99f65" />
                  </g>
                ))}

                {/* Tall cream sandstone tower (sunlit left + deep shadow right) */}
                <rect x="226" y="226" width="84" height="412" fill="#f0ddbe" />
                <rect x="310" y="226" width="30" height="412" fill="#cfb38b" />
                <rect x="220" y="216" width="124" height="12" fill="#dac099" />
                <rect x="242" y="186" width="56" height="30" fill="#e8d0ab" />
                <rect x="260" y="158" width="22" height="28" fill="#f2e1c4" />
                <rect x="270" y="132" width="3" height="26" fill="#9c8668" />
                {[250, 294, 338, 382, 426].map((wy) =>
                  [240, 266, 290].map((wx) => (
                    <g key={`bt-${wx}-${wy}`}>
                      <rect x={wx} y={wy} width="13" height="26" rx="1" fill="#8f7859" />
                      <rect x={wx + 2} y={wy + 2} width="9" height="10" fill="#d1e2ec" opacity="0.55" />
                    </g>
                  ))
                )}

                {/* Warm terracotta block beside tall tower */}
                <rect x="340" y="294" width="76" height="344" fill="#d9a079" />
                <rect x="416" y="294" width="22" height="344" fill="#b87f5a" />
                <rect x="336" y="286" width="106" height="10" fill="#c28962" />
                {[318, 354, 390, 426].map((wy) => (
                  <g key={`tr-${wy}`}>
                    <rect x="352" y={wy} width="52" height="12" rx="1" fill="#7c5640" opacity="0.72" />
                    <rect x="348" y={wy + 12} width="60" height="4" fill="#efc6a4" opacity="0.8" />
                  </g>
                ))}

                {/* Lower midground stepped courtyard blocks (keeps center sky clear) */}
                <rect x="448" y="388" width="104" height="250" fill="#e8d2ad" />
                <rect x="552" y="388" width="22" height="250" fill="#cbb187" />
                <rect x="444" y="380" width="134" height="10" fill="#d3ba91" />
                {[464, 492, 520].map((wx) => (
                  <g key={`mb1-${wx}`}>
                    <rect x={wx} y="410" width="14" height="20" rx="1" fill="#a2855f" />
                    <rect x={wx} y="446" width="14" height="20" rx="1" fill="#a2855f" />
                  </g>
                ))}

                <rect x="582" y="416" width="118" height="222" fill="#e0c59b" />
                <rect x="700" y="416" width="26" height="222" fill="#c2a376" />
                <rect x="578" y="408" width="152" height="9" fill="#cab083" />

                <rect x="734" y="396" width="108" height="242" fill="#eddcb9" />
                <rect x="842" y="396" width="24" height="242" fill="#cfb790" />
                <rect x="730" y="388" width="140" height="9" fill="#d8c199" />

                {/* Right-side architectural towers flanking the billboard */}
                <rect x="1560" y="324" width="108" height="314" fill="#e8d0ad" />
                <rect x="1668" y="324" width="28" height="314" fill="#c9ad85" />
                <rect x="1556" y="314" width="144" height="10" fill="#d4b890" />
                {[350, 388, 426].map((wy) =>
                  [1576, 1606, 1636].map((wx) => (
                    <rect key={`r1-${wx}-${wy}`} x={wx} y={wy} width="15" height="22" rx="1.5" fill="#9c7e59" />
                  ))
                )}

                <rect x="1696" y="254" width="114" height="384" fill="#dfc093" />
                <rect x="1810" y="254" width="28" height="384" fill="#bd9b6c" />
                <rect x="1690" y="244" width="152" height="12" fill="#c9a87a" />
                <rect x="1716" y="218" width="74" height="26" fill="#ebd2ab" />
                {[284, 326, 368, 410].map((wy) =>
                  [1714, 1746, 1778].map((wx) => (
                    <g key={`r2-${wx}-${wy}`}>
                      <rect x={wx} y={wy} width="16" height="26" rx="2" fill="#8b6944" />
                      <rect x={wx - 2} y={wy + 26} width="20" height="4" fill="#c9a87a" />
                    </g>
                  ))
                )}

                <rect x="1838" y="310" width="90" height="328" fill="#ebd7b8" />
                <rect x="1834" y="302" width="94" height="10" fill="#d3b992" />
                </g>
              </g>

              {/* Sabarmati Riverfront (Ahmedabad): concrete promenade, lampposts, water & Atal Bridge */}
              <g className="hm-riverfront">
                <g className="hm-river-ptr">
                <defs>
                  <linearGradient id="hm-sabarmati-water" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#77b5d4" />
                    <stop offset="55%" stopColor="#94c6de" />
                    <stop offset="100%" stopColor="#b5d9ea" />
                  </linearGradient>
                </defs>

                {/* Upper concrete embankment, terraced lawn amphitheater & Sabarmati promenade */}
                <rect x="0" y="550" width="1100" height="7" fill="#efe9dc" />
                <rect x="0" y="557" width="1100" height="10" fill="#6f8b4e" />
                <rect x="0" y="567" width="1100" height="4" fill="#d8d1c2" />
                <rect x="0" y="571" width="1100" height="4" fill="#c2b8a6" />
                {/* Terraced lawn steps echoing Sabarmati Riverfront gardens */}
                <rect x="192" y="559" width="180" height="2" fill="#89a863" opacity="0.88" />
                <rect x="206" y="563" width="152" height="2" fill="#5d783f" opacity="0.88" />
                <rect x="404" y="559" width="136" height="2" fill="#89a863" opacity="0.88" />
                <rect x="416" y="563" width="112" height="2" fill="#5d783f" opacity="0.88" />
                {/* Promenade railing */}
                <line x1="0" y1="548" x2="1100" y2="548" stroke="#faf7f0" strokeWidth="2.5" />
                {/* Classic Sabarmati Riverfront lamppost silhouettes */}
                {[210, 320, 430, 520, 910].map((lx) => (
                  <g key={`lp-${lx}`}>
                    <line x1={lx} y1="548" x2={lx} y2="533" stroke="#5f666c" strokeWidth="2" />
                    <circle cx={lx} cy="531" r="2.8" fill="#fff2c2" opacity="0.95" />
                  </g>
                ))}

                {/* Calm sunlit Sabarmati River water band */}
                <rect x="0" y="575" width="1100" height="96" fill="url(#hm-sabarmati-water)" />
                {/* Soft animated water shimmer reflections */}
                <g className="hm-water-shimmer">
                  {[
                    [180, 592, 95],
                    [310, 610, 115],
                    [440, 588, 76],
                    [560, 622, 140],
                    [755, 608, 108],
                    [920, 616, 86],
                  ].map(([wx, wy, ww]) => (
                    <rect
                      key={`ws-${wx}`}
                      x={wx}
                      y={wy}
                      width={ww}
                      height="3"
                      rx="1.5"
                      fill="#eaf6fc"
                      opacity="0.62"
                    />
                  ))}
                </g>

                {/* Iconic Atal Pedestrian Bridge — asymmetric white steel diagrid truss, V-piers & kite-color canopies */}
                <g transform="translate(556, 498) scale(1.04)">
                  {/* Dark riverfront concrete abutments */}
                  <polygon points="-8,92 14,76 22,94 -8,96" fill="#5e656c" />
                  <polygon points="300,92 278,76 270,94 300,96" fill="#5e656c" />

                  {/* Sculptural white V-shaped river piers anchored in Sabarmati */}
                  <g stroke="#f4f6f8" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round">
                    <line x1="88" y1="84" x2="96" y2="105" />
                    <line x1="104" y1="84" x2="96" y2="105" />
                    <line x1="196" y1="84" x2="204" y2="105" />
                    <line x1="212" y1="84" x2="204" y2="105" />
                  </g>
                  <ellipse cx="96" cy="106" rx="7" ry="2.2" fill="#56616a" />
                  <ellipse cx="204" cy="106" rx="7" ry="2.2" fill="#56616a" />

                  {/* Multi-colored triangular kite-inspired tensile fabric canopies (from real Atal Bridge photo) */}
                  {[
                    { x: 28, top: 64, fill: "#1b75bc" },
                    { x: 52, top: 53, fill: "#d9481c" },
                    { x: 76, top: 44, fill: "#f4b740" },
                    { x: 100, top: 40, fill: "#1f8a70" },
                    { x: 124, top: 41, fill: "#1b75bc" },
                    { x: 148, top: 45, fill: "#d9481c" },
                    { x: 172, top: 50, fill: "#f4b740" },
                    { x: 196, top: 55, fill: "#1f8a70" },
                    { x: 220, top: 59, fill: "#d9481c" },
                    { x: 244, top: 62, fill: "#1b75bc" },
                  ].map((c, idx) => (
                    <polygon
                      key={`ab-kite-${idx}`}
                      points={`${c.x},${c.top + 3} ${c.x + 22},${c.top + 1} ${c.x + 11},${c.top + 20}`}
                      fill={c.fill}
                      opacity="0.88"
                    />
                  ))}

                  {/* Bridge lower deck slab */}
                  <path
                    d="M4 86 Q 112 72 288 86"
                    fill="none"
                    stroke="#dce2e7"
                    strokeWidth="6.5"
                    strokeLinecap="round"
                  />
                  {/* Sweeping asymmetric upper chord (peaks slightly left-of-center like the real bridge) */}
                  <path
                    d="M4 85 C 62 28, 128 24, 288 60"
                    fill="none"
                    stroke="#fcfbfa"
                    strokeWidth="5.5"
                    strokeLinecap="round"
                  />
                  {/* White tubular diamond-lattice diagrid struts */}
                  <g stroke="#f7f9fa" strokeWidth="2.1" strokeLinecap="round" opacity="0.95">
                    {[18, 42, 66, 90, 114, 138, 162, 186, 210, 234, 258].map((rx, idx) => {
                      const t = (rx - 4) / 284;
                      const topY =
                        85 * (1 - t) * (1 - t) +
                        2 * 30 * (1 - t) * t +
                        60 * t * t;
                      const deckY = 86 - Math.sin(t * Math.PI) * 7;
                      return (
                        <g key={`ab-d-${idx}`}>
                          <line x1={rx} y1={topY + 3} x2={rx + 18} y2={deckY} />
                          <line x1={rx + 18} y1={topY + 2} x2={rx} y2={deckY} />
                        </g>
                      );
                    })}
                  </g>
                  {/* Soft multicolor reflection shimmer on Sabarmati water */}
                  <path
                    d="M12 108 Q 112 146 280 108"
                    fill="none"
                    stroke="#eaf6fc"
                    strokeWidth="3.5"
                    opacity="0.46"
                  />
                  <line x1="88" y1="114" x2="112" y2="114" stroke="#f4b740" strokeWidth="2" opacity="0.35" />
                  <line x1="150" y1="116" x2="176" y2="116" stroke="#d9481c" strokeWidth="2" opacity="0.3" />
                  <line x1="196" y1="114" x2="220" y2="114" stroke="#1b75bc" strokeWidth="2" opacity="0.32" />
                </g>
                </g>
              </g>

              {/* Soft green riverbank neem/banyan tree clusters framing the Sabarmati edge */}
              <g className="hm-trees">
                <g className="hm-trees-ptr">
                  <circle cx="42" cy="672" r="44" fill="#7c8f52" />
                  <circle cx="118" cy="678" r="40" fill="#8ea162" />
                  <circle cx="218" cy="682" r="36" fill="#6f8248" />
                  <circle cx="380" cy="684" r="32" fill="#829457" />
                  <circle cx="515" cy="684" r="34" fill="#76894e" />
                  <circle cx="912" cy="680" r="38" fill="#6d8047" />
                  <circle cx="964" cy="674" r="44" fill="#879a5d" />
                  <rect x="0" y="666" width="1140" height="40" fill="#667843" />
                </g>
              </g>

              {/* Elevated Modern Concrete Ahmedabad Metro Viaduct + Curved Arch Station Canopy */}
              <g className="hm-viaduct">
                {/* Iconic curved steel-truss arch station canopy — framed cleanly inside left window bevel */}
                <g transform="translate(206, 378) scale(0.86)">
                  {/* Lower white/grey concrete concourse base */}
                  <rect x="0" y="76" width="268" height="62" fill="#d8dbe0" />
                  <rect x="0" y="68" width="268" height="10" fill="#bfc4ca" />
                  {/* Curved arch roof dome */}
                  <path
                    d="M-10 66 Q 134 2 278 66 L268 74 Q 134 18 0 74 Z"
                    fill="#595d62"
                    stroke="#3e4247"
                    strokeWidth="2"
                  />
                  {/* Translucent skylight ribs along the curved roof */}
                  <path
                    d="M6 68 Q 134 20 262 68"
                    fill="none"
                    stroke="#e7eef3"
                    strokeWidth="3"
                    strokeDasharray="16 8"
                    opacity="0.72"
                  />
                  {/* Vermilion brand band */}
                  <rect x="10" y="72" width="248" height="4" fill="#d9481c" />
                  {/* Station concourse vertical truss struts */}
                  {[26, 62, 98, 134, 170, 206, 242].map((sx) => (
                    <line key={sx} x1={sx} y1="38" x2={sx} y2="74" stroke="#505459" strokeWidth="2.5" opacity="0.75" />
                  ))}
                  {/* Roof-mounted station nameplate sits clearly ABOVE passing metro coaches */}
                  <rect x="36" y="30" width="196" height="24" rx="4" fill="#161513" stroke="#f3ede1" strokeWidth="1.2" strokeOpacity="0.4" />
                  <text
                    x="134"
                    y="45.5"
                    textAnchor="middle"
                    fill="#f3ede1"
                    fontSize="10"
                    fontWeight="700"
                    letterSpacing="1.05"
                  >
                    AHMEDABAD METRO
                  </text>
                </g>

                {/* Thin pale-grey safety railing along top deck */}
                <rect x="0" y="489" width="1180" height="2" fill="#a0a7ae" />
                <rect x="0" y="494" width="1180" height="1.5" fill="#b4bac0" />
                {Array.from({ length: 42 }).map((_, i) => (
                  <rect key={`rl-${i}`} x={i * 28} y="489" width="1.8" height="12" fill="#8b9299" />
                ))}
                {/* Sweeping curved concrete box-girder viaduct (matching photo arch underside) */}
                <path
                  d="M0 500 H1180 V538 Q 920 538 720 546 Q 480 554 270 572 V500 Z"
                  fill="#c2c7cc"
                />
                <rect x="0" y="500" width="1180" height="5" fill="#3a3d42" />
                <rect x="0" y="505" width="1180" height="11" fill="#e1e4e7" />
                <path
                  d="M0 532 Q 480 526 1180 530 V538 Q 480 544 0 562 Z"
                  fill="#9ca2a9"
                />
                {/* Modern single cylindrical concrete piers — wide river span keeps Atal Bridge clear */}
                {[210, 468, 938].map((cx) => (
                  <g key={cx}>
                    <rect x={cx - 8} y="544" width="54" height="12" rx="3" fill="#adb3b9" />
                    <rect x={cx} y="556" width="38" height="148" fill="#bfc4c9" />
                    <rect x={cx + 24} y="556" width="14" height="148" fill="#a3a9b0" />
                  </g>
                ))}
              </g>

              {/* Multi-Car Brushed-Steel Elevated Metro Train riding on rails */}
              <g className="hm-train-parallax">
              <g className="hm-train" transform="translate(468, 452) scale(0.86)">
                <defs>
                  <linearGradient id="hm-car-body" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#f5f6f7" />
                    <stop offset="45%" stopColor="#e1e4e8" />
                    <stop offset="100%" stopColor="#c4c9cf" />
                  </linearGradient>
                  <linearGradient id="hm-car-glass" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#1b1e22" />
                    <stop offset="52%" stopColor="#3c3329" />
                    <stop offset="82%" stopColor="#8a6838" />
                    <stop offset="100%" stopColor="#26201a" />
                  </linearGradient>
                </defs>

                {/* Car 1 (rear) */}
                <g transform="translate(0, 0)">
                  <rect x="24" y="-5" width="44" height="6" rx="2" fill="#8b8378" />
                  <rect x="112" y="-5" width="40" height="6" rx="2" fill="#8b8378" />
                  <path
                    d="M12 0h162a4 4 0 0 1 4 4v42a4 4 0 0 1-4 4H8a8 8 0 0 1-8-8V12A12 12 0 0 1 12 0Z"
                    fill="url(#hm-car-body)"
                    stroke="#5a534a"
                    strokeWidth="2"
                  />
                  <rect x="2" y="10" width="174" height="21" rx="2" fill="#1d2024" />
                  <rect x="1" y="34" width="176" height="5" fill="#d9481c" />
                  <rect x="8" y="3" width="164" height="3.5" rx="1.5" fill="#ffffff" opacity="0.75" />
                  <rect x="14" y="12" width="28" height="17" rx="3" fill="url(#hm-car-glass)" />
                  <rect x="52" y="10" width="24" height="36" rx="2" fill="#dad2c3" stroke="#7d7569" strokeWidth="1.2" />
                  <line x1="64" y1="10" x2="64" y2="46" stroke="#7d7569" strokeWidth="1.2" />
                  <rect x="55" y="14" width="7" height="13" rx="1.5" fill="url(#hm-car-glass)" />
                  <rect x="66" y="14" width="7" height="13" rx="1.5" fill="url(#hm-car-glass)" />
                  <rect x="86" y="12" width="32" height="17" rx="3" fill="url(#hm-car-glass)" />
                  <rect x="128" y="10" width="24" height="36" rx="2" fill="#dad2c3" stroke="#7d7569" strokeWidth="1.2" />
                  <line x1="140" y1="10" x2="140" y2="46" stroke="#7d7569" strokeWidth="1.2" />
                  <rect x="131" y="14" width="7" height="13" rx="1.5" fill="url(#hm-car-glass)" />
                  <rect x="142" y="14" width="7" height="13" rx="1.5" fill="url(#hm-car-glass)" />
                  <rect x="159" y="12" width="13" height="17" rx="2" fill="url(#hm-car-glass)" />
                  <rect x="24" y="49" width="42" height="5" rx="2" fill="#2f2a26" />
                  <circle cx="33" cy="54" r="4.5" fill="#1e1b18" stroke="#6f675e" strokeWidth="1.2" />
                  <circle cx="57" cy="54" r="4.5" fill="#1e1b18" stroke="#6f675e" strokeWidth="1.2" />
                  <rect x="112" y="49" width="42" height="5" rx="2" fill="#2f2a26" />
                  <circle cx="121" cy="54" r="4.5" fill="#1e1b18" stroke="#6f675e" strokeWidth="1.2" />
                  <circle cx="145" cy="54" r="4.5" fill="#1e1b18" stroke="#6f675e" strokeWidth="1.2" />
                </g>

                {/* Accordion coupler 1 */}
                <rect x="177" y="6" width="14" height="38" fill="#3b3631" />
                <line x1="181" y1="6" x2="181" y2="44" stroke="#59524a" strokeWidth="1.5" />
                <line x1="187" y1="6" x2="187" y2="44" stroke="#59524a" strokeWidth="1.5" />

                {/* Car 2 (middle) */}
                <g transform="translate(190, 0)">
                  {/* Twin raised roof AC pods */}
                  <rect x="20" y="-7" width="50" height="8" rx="2.5" fill="#dfe2e5" stroke="#a6acb3" strokeWidth="1" />
                  <rect x="26" y="-5" width="38" height="3.5" rx="1" fill="#5e646b" opacity="0.7" />
                  <rect x="108" y="-7" width="50" height="8" rx="2.5" fill="#dfe2e5" stroke="#a6acb3" strokeWidth="1" />
                  <rect x="114" y="-5" width="38" height="3.5" rx="1" fill="#5e646b" opacity="0.7" />
                  <rect
                    x="0"
                    y="0"
                    width="178"
                    height="50"
                    rx="4"
                    fill="url(#hm-car-body)"
                    stroke="#5a534a"
                    strokeWidth="2"
                  />
                  <rect x="1" y="10" width="176" height="21" rx="2" fill="#1d2024" />
                  <rect x="1" y="34" width="176" height="5" fill="#d9481c" />
                  <rect x="8" y="3" width="162" height="3.5" rx="1.5" fill="#ffffff" opacity="0.75" />
                  <rect x="10" y="12" width="32" height="17" rx="3" fill="url(#hm-car-glass)" />
                  <rect x="52" y="10" width="24" height="36" rx="2" fill="#dad2c3" stroke="#7d7569" strokeWidth="1.2" />
                  <line x1="64" y1="10" x2="64" y2="46" stroke="#7d7569" strokeWidth="1.2" />
                  <rect x="55" y="14" width="7" height="13" rx="1.5" fill="url(#hm-car-glass)" />
                  <rect x="66" y="14" width="7" height="13" rx="1.5" fill="url(#hm-car-glass)" />
                  <rect x="86" y="12" width="32" height="17" rx="3" fill="url(#hm-car-glass)" />
                  <rect x="128" y="10" width="24" height="36" rx="2" fill="#dad2c3" stroke="#7d7569" strokeWidth="1.2" />
                  <line x1="140" y1="10" x2="140" y2="46" stroke="#7d7569" strokeWidth="1.2" />
                  <rect x="131" y="14" width="7" height="13" rx="1.5" fill="url(#hm-car-glass)" />
                  <rect x="142" y="14" width="7" height="13" rx="1.5" fill="url(#hm-car-glass)" />
                  <rect x="159" y="12" width="13" height="17" rx="2" fill="url(#hm-car-glass)" />
                  <rect x="24" y="49" width="42" height="5" rx="2" fill="#2f2a26" />
                  <circle cx="33" cy="54" r="4.5" fill="#1e1b18" stroke="#6f675e" strokeWidth="1.2" />
                  <circle cx="57" cy="54" r="4.5" fill="#1e1b18" stroke="#6f675e" strokeWidth="1.2" />
                  <rect x="112" y="49" width="42" height="5" rx="2" fill="#2f2a26" />
                  <circle cx="121" cy="54" r="4.5" fill="#1e1b18" stroke="#6f675e" strokeWidth="1.2" />
                  <circle cx="145" cy="54" r="4.5" fill="#1e1b18" stroke="#6f675e" strokeWidth="1.2" />
                </g>

                {/* Accordion coupler 2 */}
                <rect x="367" y="6" width="14" height="38" fill="#3b3631" />
                <line x1="371" y1="6" x2="371" y2="44" stroke="#59524a" strokeWidth="1.5" />
                <line x1="377" y1="6" x2="377" y2="44" stroke="#59524a" strokeWidth="1.5" />

                {/* Car 3 (front sloped driver cab) */}
                <g transform="translate(380, 0)">
                  <rect x="24" y="-5" width="46" height="6" rx="2" fill="#8b8378" />
                  <path
                    d="M4 0h148c18 0 32 10 40 28l4 14a8 8 0 0 1-8 8H4a4 4 0 0 1-4-4V4a4 4 0 0 1 4-4Z"
                    fill="url(#hm-car-body)"
                    stroke="#5a534a"
                    strokeWidth="2"
                  />
                  <path d="M1 10h162c11 0 18 8 23 21H1Z" fill="#1d2024" />
                  <path d="M1 34h192l1 5H1Z" fill="#d9481c" />
                  <rect x="8" y="3" width="136" height="4" rx="2" fill="#ffffff" opacity="0.7" />
                  <rect x="12" y="12" width="32" height="17" rx="3" fill="url(#hm-car-glass)" />
                  <rect x="54" y="10" width="24" height="36" rx="2" fill="#dad2c3" stroke="#7d7569" strokeWidth="1.2" />
                  <line x1="66" y1="10" x2="66" y2="46" stroke="#7d7569" strokeWidth="1.2" />
                  <rect x="57" y="14" width="7" height="13" rx="1.5" fill="url(#hm-car-glass)" />
                  <rect x="68" y="14" width="7" height="13" rx="1.5" fill="url(#hm-car-glass)" />
                  <rect x="88" y="12" width="32" height="17" rx="3" fill="url(#hm-car-glass)" />
                  <path
                    d="M134 6h20c12 0 22 9 27 23H134Z"
                    fill="url(#hm-car-glass)"
                  />
                  <line x1="145" y1="8" x2="138" y2="27" stroke="#9ec4df" strokeWidth="2.5" opacity="0.55" strokeLinecap="round" />
                  <ellipse cx="188" cy="39" rx="5" ry="3" fill="#fff0b8" />
                  <circle cx="176" cy="25" r="2.2" fill="#f4c678" />
                  <rect x="24" y="49" width="42" height="5" rx="2" fill="#2f2a26" />
                  <circle cx="33" cy="54" r="4.5" fill="#1e1b18" stroke="#6f675e" strokeWidth="1.2" />
                  <circle cx="57" cy="54" r="4.5" fill="#1e1b18" stroke="#6f675e" strokeWidth="1.2" />
                  <rect x="118" y="49" width="46" height="5" rx="2" fill="#2f2a26" />
                  <circle cx="128" cy="54" r="4.5" fill="#1e1b18" stroke="#6f675e" strokeWidth="1.2" />
                  <circle cx="154" cy="54" r="4.5" fill="#1e1b18" stroke="#6f675e" strokeWidth="1.2" />
                </g>
              </g>
              </g>

              {/* Foreground Right Arched Building & Billboard Supports */}
              <g>
                <rect x="1002" y="462" width="930" height="248" fill="#e8bf84" />
                <rect x="988" y="448" width="944" height="20" fill="#d6a766" />
                {[1060, 1156, 1252, 1348, 1520, 1616, 1712, 1808].map((wx) => (
                  <g key={wx}>
                    <path
                      d={`M${wx} 620V548a29 29 0 0 1 58 0v72Z`}
                      fill="#945633"
                      stroke="#6b3d24"
                      strokeWidth="3"
                    />
                    {/* Sidi Saiyyed jali-inspired filigree curve */}
                    <path
                      d={`M${wx + 29} 568 C ${wx + 12} 548, ${wx + 10} 532, ${wx + 29} 522 C ${wx + 48} 532, ${wx + 46} 548, ${wx + 29} 568 Z`}
                      fill="none"
                      stroke="#e8bf84"
                      strokeWidth="1.6"
                      opacity="0.5"
                    />
                    <line x1={wx + 29} y1="519" x2={wx + 29} y2="620" stroke="#6b3d24" strokeWidth="2.5" />
                    <line x1={wx} y1="570" x2={wx + 58} y2="570" stroke="#6b3d24" strokeWidth="2.5" />
                    <rect x={wx - 6} y="618" width="70" height="8" rx="3" fill="#c99652" />
                  </g>
                ))}
              </g>
            </svg>

            {/* Rooftop Billboard with attached spotlights & support legs inside exterior coordinate space */}
            <div
              aria-hidden="true"
              className="flex items-center justify-center absolute left-[64.8%] bottom-[24.2%] w-[20.6%] h-[15.2%] rounded-[12px] border-[4px] border-[#3d3934] bg-gradient-to-b from-[#33312e] via-[#1f1e1c] to-[#171614] shadow-[0_18px_38px_-10px_rgba(22,21,19,0.52)] -rotate-[0.6deg]"
            >
              {/* Attached top spotlights */}
              <div className="absolute -top-4 inset-x-0 flex justify-around px-6 pointer-events-none">
                {[0, 1, 2].map((i) => (
                  <div key={i} className="flex flex-col items-center">
                    <span className="w-5 h-2 rounded-[3px] bg-[#5e5347]" />
                    <span className="w-1 h-2 bg-[#3d3832]" />
                  </div>
                ))}
              </div>
              {/* Attached bottom support legs */}
              <div className="absolute -bottom-8 inset-x-0 flex justify-around px-8 pointer-events-none">
                <span className="w-2 h-8 bg-[#2a2622]" />
                <span className="w-2 h-8 bg-[#2a2622]" />
              </div>

              <div className="inline-flex items-center gap-1.5 font-extrabold tracking-[-0.04em] text-[#f6f3ec] leading-none text-[clamp(0.92rem,1.6vw,1.72rem)]">
                <span>hasmat patel</span>
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  className="w-[0.68em] h-[0.68em] text-[#e85526]"
                >
                  <path
                    d="M12 2V22M3.34 7L20.66 17M20.66 7L3.34 17"
                    stroke="currentColor"
                    strokeWidth="3.2"
                    strokeLinecap="round"
                  />
                </svg>
              </div>
            </div>
          </div>
        </div>

        {/* === hm-win: Exact 2688x1520 rounded studio window cutout overlay (origin-top-left!) === */}
        <div
          ref={winRef}
          data-hm="win"
          aria-hidden="true"
          className="hm-win pointer-events-none absolute top-0 left-0 origin-top-left will-change-transform"
        >
          <svg
            viewBox="0 0 2688 1520"
            preserveAspectRatio="none"
            className="w-full h-full block"
          >
            <defs>
              <mask id="hm-window-hole">
                <rect width="2688" height="1520" fill="#ffffff" />
                <rect x="324" y="172" width="2040" height="1135" rx="96" fill="#000000" />
              </mask>
              <linearGradient id="hm-wall-grad" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#dcc59e" />
                <stop offset="14%" stopColor="#f1e3c9" />
                <stop offset="50%" stopColor="#f4e8d2" />
                <stop offset="86%" stopColor="#f1e3c9" />
                <stop offset="100%" stopColor="#dcc59e" />
              </linearGradient>
            </defs>
            {/* Outer warm plaster wall with rounded hole */}
            <rect
              width="2688"
              height="1520"
              fill="url(#hm-wall-grad)"
              mask="url(#hm-window-hole)"
            />
            {/* Beveled inner window sill & jamb (clean, no mug or plant props) */}
            <rect
              x="324"
              y="172"
              width="2040"
              height="1135"
              rx="96"
              fill="none"
              stroke="#cbb48c"
              strokeWidth="26"
            />
            <rect
              x="312"
              y="160"
              width="2064"
              height="1159"
              rx="106"
              fill="none"
              stroke="#fbf3e3"
              strokeWidth="12"
              opacity="0.7"
            />
          </svg>
        </div>

        {/* === hm-shade: Soft sky halo behind hero copy === */}
        <div
          ref={shadeRef}
          data-hm="shade"
          aria-hidden="true"
          className="hm-shade pointer-events-none absolute left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full blur-[48px]"
          style={{
            top: "var(--cyc)",
            width: "calc(var(--bw, 820px) * 1.18)",
            height: "calc(var(--bh, 340px) * 1.25)",
            background:
              "radial-gradient(closest-side, rgba(214,236,252,0.52), rgba(214,236,252,0))",
          }}
        />

        {/* === hm-grain: Subtle warm paper texture === */}
        <div
          data-hm="grain"
          aria-hidden="true"
          className="hm-grain pointer-events-none absolute inset-0 opacity-[0.06]"
          style={{
            backgroundImage:
              "radial-gradient(rgba(22,21,19,0.9) 1px, transparent 1px)",
            backgroundSize: "4px 4px",
          }}
        />

        {/* === hm-flat: Solid warm charcoal wash === */}
        <div
          data-hm="flat"
          aria-hidden="true"
          className="hm-flat pointer-events-none absolute inset-0 bg-[#161513] opacity-0"
        />

        {/* === hm-fly: Story Beats + Splitting Wordmark Radial Wheel === */}
        <div
          data-hm="fly"
          className="hm-fly absolute inset-0 opacity-0 pointer-events-none"
        >
          {/* Beat 01 */}
          <div className="hm-beat hm-b0 opacity-0 absolute inset-0 flex flex-col items-center justify-center px-6 text-center text-[#f3ede1]">
            <div className="hm-lbl v2-mono text-[11px] uppercase tracking-[0.18em] text-[#e85526] mb-3">
              01 · The idea
            </div>
            <p className="max-w-3xl text-3xl sm:text-5xl md:text-6xl font-bold tracking-[-0.035em] leading-[1.04] !text-[#f3ede1]">
              Every launch starts as one{" "}
              <em className="v2-serif italic font-normal text-[#e85526]">simple</em>{" "}
              idea.
            </p>
          </div>

          {/* Beat 02 */}
          <div className="hm-beat hm-b1 opacity-0 absolute inset-0 flex flex-col items-center justify-center px-6 text-center text-[#f3ede1]">
            <div className="hm-lbl v2-mono text-[11px] uppercase tracking-[0.18em] text-[#e85526] mb-3">
              02 · The build
            </div>
            <p className="max-w-3xl text-3xl sm:text-5xl md:text-6xl font-bold tracking-[-0.035em] leading-[1.04] !text-[#f3ede1]">
              I turn it into a site that{" "}
              <em className="v2-serif italic font-normal text-[#e85526]">works.</em>
            </p>
          </div>

          {/* Beat 03 */}
          <div className="hm-beat hm-b2 opacity-0 absolute inset-0 flex flex-col items-center justify-center px-6 text-center text-[#f3ede1]">
            <div className="hm-lbl v2-mono text-[11px] uppercase tracking-[0.18em] text-[#e85526] mb-3">
              03 · The loop
            </div>
            <p className="max-w-3xl text-3xl sm:text-5xl md:text-6xl font-bold tracking-[-0.035em] leading-[1.04] !text-[#f3ede1]">
              Each launch sharpens the next. That&apos;s how it{" "}
              <em className="v2-serif italic font-normal text-[#f4b740]">compounds.</em>
            </p>
          </div>

          {/* hm-head: Wheel Title + Filter Pills */}
          <div
            data-hm="head"
            className={`hm-head opacity-0 absolute top-20 sm:top-24 inset-x-0 px-5 text-center z-40 ${
              wheelInteractive ? "pointer-events-auto" : "pointer-events-none"
            }`}
          >
            <div className="hm-lbl v2-mono text-[10px] sm:text-[11px] uppercase tracking-[0.18em] text-[#a39b8c] mb-1">
              Selected work
            </div>
            <h2 className="text-3xl sm:text-5xl font-bold tracking-[-0.035em] text-[#f3ede1]">
              Turn the{" "}
              <em className="v2-serif italic font-normal text-[#e85526]">wheel.</em>
            </h2>
            <div
              className="hm-inds mt-4 inline-flex flex-wrap items-center justify-center gap-1.5"
              role="group"
              aria-label="Filter by stack"
            >
              {filters.map((f) => {
                const active = filter === f.key;
                return (
                  <button
                    key={f.key}
                    type="button"
                    aria-pressed={active}
                    onClick={() => handleFilter(f.key)}
                    className={`rounded-full px-3.5 py-1.5 v2-mono text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.08em] transition-colors cursor-pointer ${
                      active
                        ? "bg-[#e85526] text-[#161513]"
                        : "border border-[#f3ede1]/18 text-[#f3ede1]/80 hover:border-[#e85526]"
                    }`}
                  >
                    {f.label}{" "}
                    <span className={active ? "text-[#161513]/70" : "text-[#a39b8c]"}>
                      {f.count}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* hm-center: Splitting Wordmark + Hub + 8 Orbiting hm-card Items */}
          <div
            data-hm="center"
            className="hm-center opacity-0 absolute left-1/2 top-[56%] -translate-x-1/2 -translate-y-1/2 flex items-center justify-center"
          >
            {/* Splitting wordmark */}
            <div
              aria-hidden="true"
              className="pointer-events-none flex items-center text-2xl sm:text-4xl font-extrabold tracking-[-0.045em] text-[#f3ede1] whitespace-nowrap"
            >
              <span className="hm-wl inline-block mr-3">hasmat</span>
              <div
                data-hm="hub"
                className="hm-hub relative rounded-full bg-[#161513] flex items-center justify-center shrink-0"
                style={{
                  width: `${hubSize}px`,
                  height: `${hubSize}px`,
                  boxShadow: "inset 0 0 0 6px #f6f3ec",
                }}
              >
                <svg
                  data-hm="mini"
                  viewBox="0 0 100 100"
                  className="hm-mini opacity-0 text-[#f3ede1]"
                  style={{ width: `${hubSize * 0.44}px`, height: `${hubSize * 0.44}px` }}
                  aria-hidden="true"
                >
                  <g fill="currentColor">
                    <rect x="42" y="6" width="16" height="28" rx="8" />
                    <rect x="42" y="66" width="16" height="28" rx="8" />
                    <rect x="6" y="42" width="28" height="16" rx="8" />
                    <rect x="66" y="42" width="28" height="16" rx="8" fill="#e85526" />
                    <rect x="42" y="6" width="16" height="28" rx="8" transform="rotate(45 50 50)" />
                    <rect x="42" y="66" width="16" height="28" rx="8" transform="rotate(45 50 50)" />
                    <rect x="6" y="42" width="28" height="16" rx="8" transform="rotate(45 50 50)" />
                    <rect x="66" y="42" width="28" height="16" rx="8" transform="rotate(45 50 50)" />
                  </g>
                  <circle cx="50" cy="50" r="10" fill="none" stroke="currentColor" strokeWidth="9" />
                </svg>
              </div>
              <span className="hm-wr inline-block ml-3">patel</span>
            </div>

            {/* 8 Rotating Orbiting Cards */}
            <div
              className={`absolute left-1/2 top-1/2 w-0 h-0 transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                wheelInteractive ? "pointer-events-auto" : "pointer-events-none"
              }`}
              style={{ transform: `rotate(${wheelAngleDeg}deg)` }}
            >
              {wheelItems.map((item, idx) => {
                const angle = idx * (360 / wheelItems.length);
                const matches = filter === "all" || item.category === filter;
                const isActive = item.slug === activeWork.slug;

                return (
                  <button
                    key={item.slug}
                    type="button"
                    data-hm-card="true"
                    aria-label={`Select ${item.title}`}
                    onClick={() => {
                      const nextIdx = filteredItems.findIndex((f) => f.slug === item.slug);
                      if (nextIdx >= 0) setSelectedIdx(nextIdx);
                    }}
                    style={{
                      width: `${cardW}px`,
                      height: `${cardH}px`,
                      borderRadius: `${cardRadius}px`,
                      marginLeft: `${-cardW / 2}px`,
                      marginTop: `${-cardH / 2}px`,
                      transform: `rotate(${angle}deg) translateY(${-orbitR}px) scale(${
                        isActive ? 1.12 : matches ? 1 : 0.85
                      })`,
                      background: isActive ? "#e85526" : "#f6f3ec",
                    }}
                    className={`hm-card absolute left-0 top-0 overflow-hidden border transition-all duration-300 cursor-pointer ${
                      isActive
                        ? "border-[#e85526] z-20 shadow-[0_24px_48px_-14px_rgba(232,85,38,0.55)]"
                        : matches
                          ? "border-[#f3ede1]/20 opacity-90 hover:opacity-100"
                          : "border-[#f3ede1]/10 opacity-20"
                    }`}
                  >
                    <div
                      className="hm-bar flex items-center gap-1 px-2 py-1 bg-[#161513]/92 border-b border-[#f3ede1]/10"
                      style={{ opacity: easeOut }}
                    >
                      <i className="w-1.5 h-1.5 rounded-full bg-[#e85526]" />
                      <i className="w-1.5 h-1.5 rounded-full bg-[#f4b740]" />
                      <i className="w-1.5 h-1.5 rounded-full bg-[#f3ede1]/35" />
                    </div>
                    <div
                      className="relative w-full"
                      style={{
                        height: easeOut > 0.25 ? "calc(100% - 14px)" : "100%",
                        opacity: Math.max(0, (easeOut - 0.15) / 0.85),
                      }}
                    >
                      <ImageWithLoader
                        src={item.image}
                        alt={item.title}
                        fallbackLabel={item.title}
                        fill
                        sizes="160px"
                        className="object-cover"
                      />
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* hm-panel: Bottom-Left Active Project Card */}
          <div
            data-hm="panel"
            aria-live="polite"
            className={`hm-panel opacity-0 absolute bottom-16 sm:bottom-8 left-5 md:left-10 max-w-xs sm:max-w-sm z-40 ${
              wheelInteractive ? "pointer-events-auto" : "pointer-events-none"
            }`}
          >
            <div className="hm-lbl v2-mono text-[11px] uppercase tracking-[0.12em] text-[#e85526] tabular-nums">
              {String(safeIdx + 1).padStart(2, "0")} / {String(filteredItems.length).padStart(2, "0")}
            </div>
            <h3 className="mt-1 text-2xl sm:text-3xl font-bold tracking-[-0.03em] text-[#f3ede1]">
              {activeWork.title}
            </h3>
            <div className="hm-ind text-xs sm:text-sm text-[#a39b8c]">
              {activeWork.category === "react" ? "React & Next.js" : "Custom WordPress"}
            </div>
            <div className="hm-btns mt-4 flex flex-wrap items-center gap-2">
              <Link
                href={`/works/${activeWork.slug}`}
                className="hm-btn inline-flex items-center gap-1.5 rounded-full bg-[#e85526] hover:bg-[#d14419] text-[#161513] px-4 py-2 v2-mono text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.08em] transition-colors"
              >
                <span>View project</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
              <a
                href="#v2-recent"
                className="hm-btn o inline-flex items-center rounded-full border border-[#f3ede1]/22 px-4 py-2 v2-mono text-[10px] sm:text-[11px] uppercase tracking-[0.08em] text-[#f3ede1] hover:border-[#e85526] transition-colors"
              >
                All work
              </a>
            </div>
          </div>

          {/* hm-ctrl: Bottom-Right Arrows & Dots */}
          <div
            data-hm="ctrl"
            className={`hm-ctrl opacity-0 absolute bottom-16 sm:bottom-8 right-5 md:right-10 flex items-center gap-3 z-40 ${
              wheelInteractive ? "pointer-events-auto" : "pointer-events-none"
            }`}
          >
            <button
              type="button"
              data-hm="prev"
              onClick={prev}
              aria-label="Previous project"
              className="w-10 h-10 rounded-full border border-[#f3ede1]/22 inline-flex items-center justify-center text-[#f3ede1] hover:bg-[#e85526] hover:border-[#e85526] hover:text-[#161513] transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
            <div className="hm-dots hidden sm:flex items-center gap-1.5">
              {filteredItems.map((it, idx) => (
                <button
                  key={it.slug}
                  type="button"
                  onClick={() => setSelectedIdx(idx)}
                  aria-label={`Select ${it.title}`}
                  className={`h-1.5 rounded-full transition-all cursor-pointer ${
                    idx === safeIdx ? "w-5 bg-[#e85526]" : "w-1.5 bg-[#f3ede1]/28"
                  }`}
                />
              ))}
            </div>
            <button
              type="button"
              data-hm="next"
              onClick={next}
              aria-label="Next project"
              className="w-10 h-10 rounded-full border border-[#f3ede1]/22 inline-flex items-center justify-center text-[#f3ede1] hover:bg-[#e85526] hover:border-[#e85526] hover:text-[#161513] transition-colors cursor-pointer"
            >
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* === hm-copy: Exact --cyc centered overlay === */}
        <div
          ref={copyRef}
          data-hm="copy"
          className={`hm-copy absolute left-1/2 w-[min(92vw,860px)] text-center z-20 ${
            copyHidden ? "pointer-events-none" : "pointer-events-auto"
          }`}
          style={{ top: "var(--cyc)", transform: "translate(-50%, -50%)" }}
        >
          <div className="hm-eb v2-mono text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.2em] text-[#161513]/75 mb-4">
            UI Design <span className="text-[#d9481c]">·</span> React &amp; Next.js{" "}
            <span className="text-[#d9481c]">·</span> WordPress
          </div>
          <h1 className="text-[clamp(2.4rem,6.1vw,5.4rem)] font-bold tracking-[-0.04em] leading-[0.96] text-[#161513]">
            Design crafted into fast, clean{" "}
            <em className="v2-serif italic font-normal text-[#d9481c] tracking-[-0.01em] pr-1">
              code.
            </em>
          </h1>
          <p className="hm-sub mt-4 sm:mt-5 max-w-lg mx-auto text-sm sm:text-base md:text-[17px] text-[#161513]/80 leading-[1.48] font-medium">
            Hasmat Patel — UI Designer &amp; Frontend Developer with 8+ years
            building responsive, accessible web interfaces.
          </p>
          <div className="hm-ctas mt-6 sm:mt-7 flex flex-wrap items-center justify-center gap-3">
            <a
              href="/hasmat-resume.pdf"
              download
              target="_blank"
              rel="noopener noreferrer"
              className="hm-go group inline-flex items-center gap-2 rounded-full bg-[#d14419] hover:bg-[#e85526] text-[#fbf9f4] px-6 py-3 text-sm font-semibold transition-all hover:-translate-y-0.5 shadow-[0_14px_28px_-12px_rgba(189,58,16,0.65)] cursor-pointer"
            >
              <span>Download Resume</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </a>
            <button
              type="button"
              onClick={skipIntro}
              className="hm-ghost inline-flex items-center rounded-full border border-[#161513]/25 bg-[#fbf9f4]/75 backdrop-blur-sm hover:bg-[#fbf9f4] hover:border-[#d9481c] text-[#161513] px-6 py-3 text-sm font-semibold transition-all hover:-translate-y-0.5 cursor-pointer"
            >
              See my work
            </button>
          </div>
          <div className="hm-trust mt-5 v2-mono text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.14em] text-[#161513]/72">
            Open to opportunities <span className="text-[#d9481c]">·</span> Ahmedabad · IST / Remote
          </div>
        </div>

        {/* === hm-skip: Bottom-center Skip Intro Pill === */}
        <button
          type="button"
          data-hm="skip"
          onClick={skipIntro}
          className="hm-skip inline-flex items-center gap-1.5 rounded-full bg-[#161513]/85 backdrop-blur-sm text-[#f3ede1] px-4 py-2 v2-mono text-[10px] font-bold uppercase tracking-[0.14em] absolute bottom-4 left-1/2 -translate-x-1/2 z-30 hover:bg-[#d14419] transition-colors cursor-pointer"
        >
          <span>Skip intro</span>
          <ChevronsRight className="w-3.5 h-3.5" aria-hidden="true" />
        </button>

        {/* === hm-cue: Bottom-right Scroll Cue === */}
        <button
          type="button"
          data-hm="cue"
          onClick={() => scrollTo("v2-disciplines")}
          aria-label="Scroll down"
          className="hm-cue hidden sm:inline-flex items-center gap-2 rounded-full bg-[#161513] text-[#f3ede1] border border-[#f3ede1]/15 px-4 py-2 v2-mono text-[10px] font-bold uppercase tracking-[0.14em] absolute bottom-4 right-5 z-30 hover:bg-[#d14419] transition-colors cursor-pointer"
        >
          <span>Scroll</span>
          <svg width="12" height="16" viewBox="0 0 14 18" aria-hidden="true">
            <path
              d="M7 1v16M2 12l5 5 5-5"
              stroke="currentColor"
              strokeWidth="1.6"
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>
      </div>
      <span id="after-intro" className="hm-end" aria-hidden="true" />
    </section>
  );
};
