"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useRef, useState } from "react";
import * as THREE from "three";

gsap.registerPlugin(ScrollTrigger);

type ProcessStage = {
  num: string;
  title: string;
  description: string;
  iconPath: string;
  iconLabel: string;
};

const PROCESS_STAGES: ProcessStage[] = [
  {
    num: "01",
    title: "Understand the Brief",
    description:
      "Understand the product, requirements, users and what the interface needs to achieve.",
    iconPath: "M4 5h16v11H9.5L5 19.5V16H4V5Z M8 9h8 M8 12.5h5",
    iconLabel: "Product brief and user requirements",
  },
  {
    num: "02",
    title: "Break Down the Design",
    description:
      "Review Figma layouts, identify reusable patterns, plan components and understand responsive behavior before development.",
    iconPath: "M3.5 4.5h7v7h-7v-7Zm0 9.5h7v5.5h-7V14Zm10-9.5h7v15h-7v-15Z",
    iconLabel: "Layout structure and reusable component grid",
  },
  {
    num: "03",
    title: "Build with Purpose",
    description:
      "Translate designs into reusable, maintainable frontend components using React, Next.js or WordPress according to project requirements.",
    iconPath: "M8.5 7.5 3.5 12l5 4.5M15.5 7.5l5 4.5-5 4.5M13.5 5.5l-3 13",
    iconLabel: "Component architecture and frontend code",
  },
  {
    num: "04",
    title: "Refine Every Detail",
    description:
      "Fine-tune spacing, typography, responsive layouts, interactions and animations to achieve visual accuracy and usability.",
    iconPath: "M4 7h16 M4 12h16 M4 17h16 M9 5v4 M15 10v4 M11 15v4",
    iconLabel: "Precision tuning for spacing, type, and motion",
  },
  {
    num: "05",
    title: "Test, Polish & Deliver",
    description:
      "Check functionality, browser compatibility, accessibility and performance before preparing the final implementation.",
    iconPath:
      "M12 3 4.5 6v6c0 4.6 3.2 8.2 7.5 9.5 4.3-1.3 7.5-4.9 7.5-9.5V6L12 3Zm-3 9.2 2 2 4-4",
    iconLabel: "Quality, accessibility, and performance verification",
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
  octx.lineWidth = 2.0;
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
  const reducedRenderRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    targetsRef.current = PROCESS_STAGES.map((s) => sampleIconTargets(s.iconPath));
    currentTargetsRef.current = targetsRef.current[0];

    const width = container.clientWidth || 380;
    const height = container.clientHeight || 380;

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
      size: 0.052,
      transparent: true,
      opacity: 0.92,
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

    const renderOnce = () => {
      const posAttr = geometry.getAttribute("position") as THREE.BufferAttribute;
      const pos = posAttr.array as Float32Array;
      const tgt = currentTargetsRef.current;
      if (tgt) {
        pos.set(tgt);
        posAttr.needsUpdate = true;
      }
      renderer.render(scene, camera);
    };

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth || 380;
      const h = container.clientHeight || 380;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      if (reducedMotion) renderOnce();
    };

    window.addEventListener("resize", handleResize);

    if (reducedMotion) {
      reducedRenderRef.current = renderOnce;
      renderOnce();

      return () => {
        reducedRenderRef.current = null;
        window.removeEventListener("resize", handleResize);
        geometry.dispose();
        material.dispose();
        renderer.dispose();
        if (renderer.domElement.parentNode === container) {
          container.removeChild(renderer.domElement);
        }
      };
    }

    renderer.domElement.addEventListener("pointermove", handlePointerMove);
    renderer.domElement.addEventListener("pointerleave", handlePointerLeave);

    const animate = () => {
      const posAttr = geometry.getAttribute("position") as THREE.BufferAttribute;
      const pos = posAttr.array as Float32Array;
      const tgt = currentTargetsRef.current;
      const vel = velocitiesRef.current;

      if (tgt) {
        const spring = 0.075;
        const damping = 0.8;
        const repelRadius = 0.72;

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
              const push = ((repelRadius - dist) / repelRadius) * 0.07;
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
        posAttr.needsUpdate = true;
      }

      points.rotation.y += (pointer.nx * 0.16 - points.rotation.y) * 0.05;
      points.rotation.x += (-pointer.ny * 0.14 - points.rotation.x) * 0.05;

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

    if (reducedRenderRef.current) {
      reducedRenderRef.current();
      return;
    }

    if (prevIndexRef.current !== activeIndex) {
      prevIndexRef.current = activeIndex;
      const vel = velocitiesRef.current;
      for (let i = 0; i < PARTICLE_COUNT; i++) {
        const ix = i * 3;
        vel[ix] += (Math.random() - 0.5) * 0.14;
        vel[ix + 1] += (Math.random() - 0.5) * 0.14;
        vel[ix + 2] += (Math.random() - 0.5) * 0.18;
      }
    }
  }, [activeIndex]);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="w-[320px] h-[320px] xl:w-[400px] xl:h-[400px] cursor-crosshair"
    />
  );
};

const ProcessSec = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const timelineRef = useRef<HTMLOListElement>(null);
  const stageRefs = useRef<(HTMLLIElement | null)[]>([]);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const el = sectionRef.current;
    const timelineEl = timelineRef.current;
    if (!el || !timelineEl) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const updateActiveStageFromScroll = () => {
      const focalY = window.innerHeight * 0.46;
      let closestIdx = 0;
      let minDistance = Number.POSITIVE_INFINITY;

      stageRefs.current.forEach((stageEl, idx) => {
        if (!stageEl) return;
        const rect = stageEl.getBoundingClientRect();
        const centerY = rect.top + rect.height / 2;
        const distance = Math.abs(centerY - focalY);
        if (distance < minDistance) {
          minDistance = distance;
          closestIdx = idx;
        }
      });

      setActiveIndex((prev) => (prev === closestIdx ? prev : closestIdx));
    };

    const ctx = gsap.context(() => {
      if (!reducedMotion) {
        gsap.fromTo(
          ".process-header-reveal",
          { y: 22, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.7,
            stagger: 0.08,
            ease: "power3.out",
            clearProps: "transform",
            scrollTrigger: {
              trigger: el,
              start: "top 80%",
              once: true,
            },
          }
        );

        gsap.fromTo(
          ".process-stage-item",
          { y: 24, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.65,
            stagger: 0.1,
            ease: "power3.out",
            clearProps: "transform",
            scrollTrigger: {
              trigger: timelineEl,
              start: "top 82%",
              once: true,
            },
          }
        );
      }

      ScrollTrigger.create({
        trigger: timelineEl,
        start: "top 75%",
        end: "bottom 25%",
        invalidateOnRefresh: true,
        onEnter: updateActiveStageFromScroll,
        onEnterBack: updateActiveStageFromScroll,
        onUpdate: updateActiveStageFromScroll,
      });
    }, sectionRef);

    const handleLoad = () => ScrollTrigger.refresh();
    window.addEventListener("load", handleLoad);

    return () => {
      window.removeEventListener("load", handleLoad);
      ctx.revert();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="process"
      aria-labelledby="process-heading"
      className="bg-[#0c0c0c] text-white border-t border-white/10 py-24 md:py-32"
      style={{
        backgroundImage:
          "radial-gradient(rgba(255,255,255,0.05) 1px, transparent 1px)",
        backgroundSize: "22px 22px",
      }}
    >
      <div className="w-full max-w-[1800px] mx-auto px-5 md:px-8">
        {/* Editorial Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 pb-14 md:pb-20 border-b border-white/12 items-end">
          <div className="lg:col-span-8">
            <div className="process-header-reveal inline-flex items-center gap-2 px-3 py-1 rounded-none border border-white/35 text-[10px] font-medium uppercase tracking-[0.06em] leading-none text-white mb-5">
              <span className="w-1.5 h-1.5 rounded-full bg-[#ff4d1c]" aria-hidden="true" />
              <span>How I Work</span>
            </div>
            <h2
              id="process-heading"
              className="process-header-reveal text-3xl sm:text-5xl lg:text-[56px] font-semibold tracking-[-0.04em] leading-[1.03] text-white max-w-3xl"
            >
              Good interfaces don&apos;t happen{" "}
              <span className="text-[#ff4d1c]">by accident.</span>
            </h2>
          </div>

          <div className="lg:col-span-4 lg:pb-1">
            <p className="process-header-reveal text-sm sm:text-base text-white/65 leading-relaxed max-w-md">
              A practical look at how I approach every frontend project, from the first
              design review to the final build.
            </p>
          </div>
        </div>

        {/* Continuous Editorial Journey + Aligned Particle Visual */}
        <div className="pt-8 md:pt-12 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left: Five Connected Stages */}
          <ol ref={timelineRef} className="process-timeline lg:col-span-7 flex flex-col">
            {PROCESS_STAGES.map((stage, idx) => {
              const isActive = idx === activeIndex;
              const isLast = idx === PROCESS_STAGES.length - 1;

              return (
                <li
                  key={stage.num}
                  ref={(el) => {
                    stageRefs.current[idx] = el;
                  }}
                  onFocus={() => setActiveIndex(idx)}
                  className="process-stage-item group flex gap-5 sm:gap-8"
                >
                  {/* Continuous Vertical Spine */}
                  <div className="flex flex-col items-center pt-[48px] sm:pt-[66px] shrink-0">
                    <button
                      type="button"
                      onClick={() => setActiveIndex(idx)}
                      aria-label={`Highlight stage ${stage.num}: ${stage.title}`}
                      className={`w-3 h-3 rounded-full transition-all duration-300 cursor-pointer focus:outline-none ${
                        isActive
                          ? "bg-[#ff4d1c] ring-4 ring-[#ff4d1c]/20 scale-110"
                          : "bg-white/20 group-hover:bg-white/50"
                      }`}
                    />
                    {!isLast && (
                      <div
                        aria-hidden="true"
                        className={`w-px flex-1 min-h-[3.5rem] mt-3 transition-colors duration-300 ${
                          idx < activeIndex ? "bg-[#ff4d1c]/45" : "bg-white/12"
                        }`}
                      />
                    )}
                  </div>

                  {/* Stage Content */}
                  <div
                    className={`flex-1 py-9 sm:py-12 ${
                      !isLast ? "border-b border-white/10" : ""
                    }`}
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex-1">
                        <div className="flex items-center gap-4 sm:gap-6">
                          <span
                            className={`w-10 sm:w-14 shrink-0 text-4xl sm:text-5xl font-mono font-light tracking-[-0.04em] leading-none tabular-nums transition-colors duration-300 ${
                              isActive
                                ? "text-[#ff4d1c]"
                                : "text-white/25 group-hover:text-white/55"
                            }`}
                          >
                            {stage.num}
                          </span>

                          <h3
                            className={`text-2xl sm:text-[30px] font-semibold tracking-[-0.03em] leading-[1.15] transition-colors duration-300 ${
                              isActive
                                ? "text-white"
                                : "text-white/75 group-hover:text-white"
                            }`}
                          >
                            {stage.title}
                          </h3>
                        </div>

                        <p
                          className={`mt-3 pl-14 sm:pl-20 text-sm sm:text-base leading-relaxed max-w-xl transition-colors duration-300 ${
                            isActive ? "text-white/75" : "text-white/55"
                          }`}
                        >
                          {stage.description}
                        </p>
                      </div>

                      {/* Mobile Stage-Aligned Illustration */}
                      <div
                        aria-hidden="true"
                        className="lg:hidden shrink-0 pt-1"
                      >
                        <svg
                          viewBox="0 0 24 24"
                          fill="none"
                          className={`w-11 h-11 sm:w-12 sm:h-12 transition-opacity duration-300 ${
                            isActive ? "opacity-100" : "opacity-60"
                          }`}
                        >
                          <path
                            d={stage.iconPath}
                            stroke="#ff4d1c"
                            strokeWidth="1.75"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeDasharray="1.5 2.4"
                          />
                        </svg>
                      </div>
                    </div>
                  </div>
                </li>
              );
            })}
          </ol>

          {/* Right: Desktop Sticky Three.js Particle Illustration Aligned to Active Stage */}
          <div className="hidden lg:flex lg:col-span-5 lg:sticky lg:top-28 flex-col items-center justify-center py-6">
            <ThreeParticleIcon activeIndex={activeIndex} />
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProcessSec;
