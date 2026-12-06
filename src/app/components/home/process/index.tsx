"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useRef, useState } from "react";
import * as THREE from "three";

gsap.registerPlugin(ScrollTrigger);

type ProcessStep = {
  num: string;
  title: string;
  description: string;
  tags: string[];
  iconPath: string;
};

const PROCESS_STEPS: ProcessStep[] = [
  {
    num: "01",
    title: "Discovery & Brief",
    description:
      "A clear kickoff around your goals, target audience, timeline, and technical requirements before any code is written.",
    tags: ["Goals", "Scope", "Timeline"],
    iconPath: "M4 5h16v11H9.5L5 19.5V16H4V5Z",
  },
  {
    num: "02",
    title: "UX & Figma Design",
    description:
      "Wireframes, layout hierarchy, and responsive design tokens in Figma so mobile, tablet, and desktop feel intentional.",
    tags: ["Wireframes", "Figma", "Design Tokens"],
    iconPath: "M3.5 4.5h7v7h-7v-7Zm0 9.5h7v5.5h-7V14Zm10-9.5h7v15h-7v-15Z",
  },
  {
    num: "03",
    title: "Frontend Development",
    description:
      "Building responsive React, Next.js, or WordPress interfaces with reusable components, assisted by AI tools for faster iteration.",
    tags: ["React & Next.js", "WordPress", "MCP"],
    iconPath: "M8.5 7.5 3.5 12l5 4.5M15.5 7.5l5 4.5-5 4.5M13.5 5.5l-3 13",
  },
  {
    num: "04",
    title: "Motion & Performance",
    description:
      "Adding GSAP or Lenis scroll interactions where they help usability while checking asset sizes, Core Web Vitals, and semantic HTML.",
    tags: ["GSAP", "Lenis", "Performance"],
    iconPath: "M13 2.5 4.5 14h6.5l-1 7.5L19.5 10H13V2.5Z",
  },
  {
    num: "05",
    title: "QA & Launch",
    description:
      "Cross-browser and real-device testing, final polish, and a smooth production launch with clean documentation.",
    tags: ["Device QA", "Launch", "Handover"],
    iconPath: "M12 3 4.5 6v6c0 4.6 3.2 8.2 7.5 9.5 4.3-1.3 7.5-4.9 7.5-9.5V6L12 3Zm-3 9.2 2 2 4-4",
  },
];

const PARTICLE_COUNT = 1400;

/**
 * Samples an SVG Path2D onto a dot-matrix grid and maps it to a fixed 3D particle target buffer.
 */
function sampleIconTargets(path: string): Float32Array {
  const size = 240;
  const offscreen = document.createElement("canvas");
  offscreen.width = size;
  offscreen.height = size;
  const octx = offscreen.getContext("2d");

  const targets = new Float32Array(PARTICLE_COUNT * 3);
  if (!octx) return targets;

  octx.clearRect(0, 0, size, size);
  octx.save();
  octx.scale(size / 24, size / 24);
  octx.strokeStyle = "#ffffff";
  octx.lineWidth = 2.1;
  octx.lineCap = "round";
  octx.lineJoin = "round";
  octx.stroke(new Path2D(path));
  octx.restore();

  const img = octx.getImageData(0, 0, size, size).data;
  const step = 4;
  const rawPoints: [number, number][] = [];

  for (let y = step / 2; y < size; y += step) {
    for (let x = step / 2; x < size; x += step) {
      const idx = (Math.floor(y) * size + Math.floor(x)) * 4;
      if (img[idx + 3] > 36) {
        const nx = (x / size - 0.5) * 3.35;
        const ny = -(y / size - 0.5) * 3.35;
        rawPoints.push([nx, ny]);
      }
    }
  }

  if (rawPoints.length === 0) return targets;

  for (let i = 0; i < PARTICLE_COUNT; i++) {
    const pt = rawPoints[i % rawPoints.length];
    targets[i * 3] = pt[0];
    targets[i * 3 + 1] = pt[1];
    targets[i * 3 + 2] = 0;
  }

  return targets;
}

const ThreeParticleIcon = ({ activeIndex }: { activeIndex: number }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const targetsRef = useRef<Float32Array[]>([]);
  const currentTargetsRef = useRef<Float32Array | null>(null);
  const velocitiesRef = useRef<Float32Array>(new Float32Array(PARTICLE_COUNT * 3));
  const prevIndexRef = useRef(0);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    targetsRef.current = PROCESS_STEPS.map((s) => sampleIconTargets(s.iconPath));
    currentTargetsRef.current = targetsRef.current[0];

    const width = container.clientWidth || 420;
    const height = container.clientHeight || 420;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
    camera.position.z = 5.0;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    } catch {
      return;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    container.appendChild(renderer.domElement);

    const positions = new Float32Array(PARTICLE_COUNT * 3);
    positions.set(currentTargetsRef.current);

    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));

    const material = new THREE.PointsMaterial({
      color: new THREE.Color("#ff4d1c"),
      size: 0.055,
      transparent: true,
      opacity: 0.94,
      sizeAttenuation: true,
    });

    const points = new THREE.Points(geometry, material);
    scene.add(points);

    const pointer = { x: 999, y: 999, nx: 0, ny: 0, active: false };
    let rafId = 0;

    const handlePointerMove = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      const rect = renderer.domElement.getBoundingClientRect();
      const ndcX = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const ndcY = -(((e.clientY - rect.top) / rect.height) * 2 - 1);
      pointer.nx = ndcX;
      pointer.ny = ndcY;
      const halfH = Math.tan((42 * Math.PI) / 360) * 5.0;
      const halfW = halfH * (rect.width / rect.height);
      pointer.x = ndcX * halfW;
      pointer.y = ndcY * halfH;
      pointer.active = true;
    };

    const handlePointerLeave = () => {
      pointer.active = false;
      pointer.nx = 0;
      pointer.ny = 0;
    };

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth || 420;
      const h = container.clientHeight || 420;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    renderer.domElement.addEventListener("pointermove", handlePointerMove);
    renderer.domElement.addEventListener("pointerleave", handlePointerLeave);
    window.addEventListener("resize", handleResize);

    const animate = () => {
      const posAttr = geometry.getAttribute("position") as THREE.BufferAttribute;
      const pos = posAttr.array as Float32Array;
      const tgt = currentTargetsRef.current;
      const vel = velocitiesRef.current;

      if (tgt) {
        if (reducedMotion) {
          pos.set(tgt);
        } else {
          const spring = 0.085;
          const damping = 0.78;
          const repelRadius = 0.8;

          for (let i = 0; i < PARTICLE_COUNT; i++) {
            const ix = i * 3;
            const iy = ix + 1;
            const iz = ix + 2;

            let fx = (tgt[ix] - pos[ix]) * spring;
            let fy = (tgt[iy] - pos[iy]) * spring;
            const fz = (tgt[iz] - pos[iz]) * spring;

            if (pointer.active) {
              const dx = pos[ix] - pointer.x;
              const dy = pos[iy] - pointer.y;
              const dist = Math.hypot(dx, dy);
              if (dist < repelRadius && dist > 0.001) {
                const push = ((repelRadius - dist) / repelRadius) * 0.095;
                fx += (dx / dist) * push;
                fy += (dy / dist) * push;
              }
            }

            vel[ix] = (vel[ix] + fx) * damping;
            vel[iy] = (vel[iy] + fy) * damping;
            vel[iz] = (vel[iz] + fz) * damping;

            pos[ix] += vel[ix];
            pos[iy] += vel[iy];
            pos[iz] += vel[iz];
          }
        }
        posAttr.needsUpdate = true;
      }

      if (!reducedMotion) {
        points.rotation.y += (pointer.nx * 0.22 - points.rotation.y) * 0.06;
        points.rotation.x += (-pointer.ny * 0.18 - points.rotation.x) * 0.06;
      }

      renderer.render(scene, camera);
      rafId = requestAnimationFrame(animate);
    };

    rafId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(rafId);
      renderer.domElement.removeEventListener("pointermove", handlePointerMove);
      renderer.domElement.removeEventListener("pointerleave", handlePointerLeave);
      window.removeEventListener("resize", handleResize);
      geometry.dispose();
      material.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  useEffect(() => {
    const nextTargets = targetsRef.current[activeIndex];
    if (!nextTargets) return;
    currentTargetsRef.current = nextTargets;

    if (prevIndexRef.current !== activeIndex) {
      prevIndexRef.current = activeIndex;
      const vel = velocitiesRef.current;
      for (let i = 0; i < PARTICLE_COUNT; i++) {
        const ix = i * 3;
        vel[ix] += (Math.random() - 0.5) * 0.28;
        vel[ix + 1] += (Math.random() - 0.5) * 0.28;
        vel[ix + 2] += (Math.random() - 0.5) * 0.35;
      }
    }
  }, [activeIndex]);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="w-[280px] h-[280px] sm:w-[360px] sm:h-[360px] lg:w-[440px] lg:h-[440px] cursor-crosshair"
    />
  );
};

const ProcessSec = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;

    const mm = gsap.matchMedia();

    mm.add("(min-width: 768px) and (prefers-reduced-motion: no-preference)", () => {
      ScrollTrigger.create({
        trigger: stage,
        start: "top top",
        end: "+=1200",
        pin: true,
        pinType: "transform",
        scrub: true,
        anticipatePin: 1,
        onUpdate: (self) => {
          const next = Math.min(
            PROCESS_STEPS.length - 1,
            Math.floor(self.progress * PROCESS_STEPS.length)
          );
          setActiveIndex((prev) => (prev !== next ? next : prev));
        },
      });
    });

    const refreshId = setTimeout(() => ScrollTrigger.refresh(), 150);

    return () => {
      clearTimeout(refreshId);
      mm.revert();
    };
  }, []);

  const current = PROCESS_STEPS[activeIndex];
  const dialRadius = 380;
  const dialStepDeg = 11;

  return (
    <section
      ref={sectionRef}
      id="process"
      aria-labelledby="process-heading"
      className="bg-[#0c0c0c] text-white border-t border-white/10"
    >
      <div
        ref={stageRef}
        className="relative overflow-hidden min-h-dvh w-full flex flex-col justify-between pt-20 pb-12 md:pt-24 md:pb-16"
        style={{
          backgroundImage:
            "radial-gradient(rgba(255,255,255,0.06) 1px, transparent 1px)",
          backgroundSize: "22px 22px",
        }}
      >
        {/* Left Orbital Dial Ring (Desktop — hugs left edge with zero text overlap) */}
        <div
          aria-hidden="true"
          className="hidden md:block pointer-events-none absolute -left-[575px] lg:-left-[545px] xl:-left-[520px] top-1/2 -translate-y-1/2 w-[760px] h-[760px] rounded-full border border-white/15"
        >
          <div
            className="w-full h-full relative transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
            style={{ transform: `rotate(${-activeIndex * dialStepDeg}deg)` }}
          >
            {PROCESS_STEPS.map((step, idx) => {
              const angle = idx * dialStepDeg;
              const rad = (angle * Math.PI) / 180;
              const x = dialRadius + Math.cos(rad) * dialRadius;
              const y = dialRadius + Math.sin(rad) * dialRadius;
              const isActive = idx === activeIndex;

              return (
                <button
                  key={step.num}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  style={{
                    left: `${x}px`,
                    top: `${y}px`,
                    transform: `translate(-50%, -50%) rotate(${activeIndex * dialStepDeg}deg)`,
                  }}
                  className="pointer-events-auto absolute flex items-center gap-3 cursor-pointer focus:outline-none"
                  aria-label={`View step ${step.num}: ${step.title}`}
                >
                  <span
                    className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
                      isActive
                        ? "bg-[#ff4d1c] shadow-[0_0_18px_5px_rgba(255,77,28,0.8)] scale-125"
                        : "bg-[#0c0c0c] border border-white/35"
                    }`}
                  />
                  <span
                    className={`text-sm font-mono font-bold transition-colors ${
                      isActive
                        ? "text-white text-base"
                        : "text-white/30 hover:text-white/70"
                    }`}
                  >
                    {step.num}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Top Bar */}
        <div className="relative z-10 w-full px-5 md:px-10 max-w-[1800px] mx-auto flex items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-3 md:gap-4 md:pl-[250px] lg:pl-[300px] xl:pl-[340px]">
            <span className="inline-flex items-center gap-2 text-[10px] font-mono uppercase tracking-[0.12em] text-white/70">
              <span className="w-1.5 h-1.5 rounded-full bg-[#ff4d1c]" aria-hidden="true" />
              <span>How It Works</span>
            </span>
            <h2
              id="process-heading"
              className="text-sm sm:text-base font-medium text-white/90"
            >
              How I take a project from design to development.
            </h2>
          </div>

          <span className="text-xs font-mono text-white/60 tabular-nums shrink-0">
            <strong className="text-white">{current.num}</strong> / 0{PROCESS_STEPS.length}
          </span>
        </div>

        {/* Center Content + Right Three.js Particle Icon */}
        <div className="relative z-10 w-full px-5 md:px-10 max-w-[1800px] mx-auto my-auto py-8 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Center Copy — generous left padding clears the orbital dial completely */}
          <div className="lg:col-span-7 md:pl-[250px] lg:pl-[300px] xl:pl-[340px]">
            <span className="inline-block text-[11px] font-mono uppercase tracking-[0.14em] text-[#ff4d1c] font-semibold mb-3">
              Step {current.num}
            </span>

            <h3 className="text-4xl sm:text-5xl md:text-6xl font-semibold tracking-[-0.04em] leading-[1.03] text-white">
              {current.title}
            </h3>

            <p className="mt-4 text-sm sm:text-base text-white/65 leading-relaxed max-w-lg">
              {current.description}
            </p>

            {/* Step Pills */}
            <div className="mt-6 flex flex-wrap gap-2">
              {current.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-3.5 py-1 rounded-full border border-white/15 text-[11px] font-medium text-white/75"
                >
                  {tag}
                </span>
              ))}
            </div>

            {/* Mobile-only Step Switcher (hidden on desktop where the orbital dial lives) */}
            <div className="mt-8 flex md:hidden items-center gap-2">
              {PROCESS_STEPS.map((step, idx) => (
                <button
                  key={step.num}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  className={`px-3 py-1 rounded-[6px] text-xs font-mono transition-colors cursor-pointer ${
                    idx === activeIndex
                      ? "bg-[#ff4d1c] text-white font-semibold"
                      : "bg-white/5 text-white/50 hover:text-white hover:bg-white/10"
                  }`}
                >
                  {step.num}
                </button>
              ))}
            </div>
          </div>

          {/* Right Three.js Particle Icon */}
          <div className="lg:col-span-5 flex items-center justify-center">
            <ThreeParticleIcon activeIndex={activeIndex} />
          </div>
        </div>

        {/* Bottom Spacer */}
        <div className="h-4" aria-hidden="true" />
      </div>
    </section>
  );
};

export default ProcessSec;
