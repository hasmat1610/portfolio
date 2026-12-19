"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { ImageWithLoader } from "../../shared/image-with-loader";

type PortraitParticlesProps = {
  portraits: { src: string; alt: string }[];
  activeStep: number;
};

type SampledPortrait = {
  targets: Float32Array;
  colors: Float32Array;
  count: number;
};

function samplePortraitPixels(img: HTMLImageElement): SampledPortrait {
  const sampleW = 124;
  const sampleH = 146;
  const canvas = document.createElement("canvas");
  canvas.width = sampleW;
  canvas.height = sampleH;
  const ctx = canvas.getContext("2d");
  if (!ctx) {
    return { targets: new Float32Array(0), colors: new Float32Array(0), count: 0 };
  }

  ctx.fillStyle = "#ffffff";
  ctx.fillRect(0, 0, sampleW, sampleH);
  ctx.drawImage(img, 0, 0, sampleW, sampleH);

  const { data } = ctx.getImageData(0, 0, sampleW, sampleH);
  const pts: number[] = [];
  const cols: number[] = [];

  const worldW = 2.75;
  const worldH = 3.24;

  for (let y = 0; y < sampleH; y += 1) {
    for (let x = 0; x < sampleW; x += 1) {
      const idx = (y * sampleW + x) * 4;
      const r = data[idx];
      const g = data[idx + 1];
      const b = data[idx + 2];
      const luma = 0.299 * r + 0.587 * g + 0.114 * b;

      if (luma > 232) continue;
      const darkness = (255 - luma) / 255;
      if (darkness < 0.16 && Math.random() > 0.45) continue;

      const jitterX = (Math.random() - 0.5) * 0.008;
      const jitterY = (Math.random() - 0.5) * 0.008;
      const nx = (x / sampleW - 0.5) * worldW + jitterX;
      const ny = -(y / sampleH - 0.5) * worldH + jitterY;
      const nz = (darkness - 0.5) * 0.12;

      pts.push(nx, ny, nz);

      const boosted = Math.min(1, darkness * 1.85);
      const shade = Math.max(0.02, 0.24 - boosted * 0.22);
      cols.push(shade, shade, shade);
    }
  }

  return {
    targets: new Float32Array(pts),
    colors: new Float32Array(cols),
    count: pts.length / 3,
  };
}

function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new window.Image();
    img.crossOrigin = "anonymous";
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.src = src;
  });
}

export const PortraitParticles = ({ portraits, activeStep }: PortraitParticlesProps) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const morphWrapRef = useRef<HTMLDivElement>(null);
  const sampledRef = useRef<SampledPortrait[]>([]);
  const activeTargetsRef = useRef<Float32Array | null>(null);
  const targetColorsRef = useRef<Float32Array | null>(null);
  const velocitiesRef = useRef<Float32Array | null>(null);
  const geometryRef = useRef<THREE.BufferGeometry | null>(null);
  const maxCountRef = useRef(0);
  const isFirstStepRef = useRef(true);
  const [webglReady, setWebglReady] = useState(false);

  // Soft optical blur + gentle morph pulse + smooth color & particle glide between expressions
  useEffect(() => {
    const samples = sampledRef.current;
    const geometry = geometryRef.current;
    const maxCount = maxCountRef.current;
    if (!samples.length || !geometry || !maxCount) return;

    const sample = samples[activeStep] ?? samples[0];
    if (!sample || sample.count === 0) return;

    const nextTargets = new Float32Array(maxCount * 3);
    const nextColors = new Float32Array(maxCount * 3);

    for (let i = 0; i < maxCount; i++) {
      const srcIdx = (i % sample.count) * 3;
      const dstIdx = i * 3;
      nextTargets[dstIdx] = sample.targets[srcIdx];
      nextTargets[dstIdx + 1] = sample.targets[srcIdx + 1];
      nextTargets[dstIdx + 2] = sample.targets[srcIdx + 2];

      nextColors[dstIdx] = sample.colors[srcIdx];
      nextColors[dstIdx + 1] = sample.colors[srcIdx + 1];
      nextColors[dstIdx + 2] = sample.colors[srcIdx + 2];
    }

    activeTargetsRef.current = nextTargets;
    targetColorsRef.current = nextColors;

    // Gentle drift impulse instead of harsh scatter
    const vel = velocitiesRef.current;
    if (vel && !isFirstStepRef.current) {
      for (let i = 0; i < maxCount; i++) {
        const ix = i * 3;
        vel[ix] += (Math.random() - 0.5) * 0.008;
        vel[ix + 1] += (Math.random() - 0.5) * 0.008;
        vel[ix + 2] += (Math.random() - 0.5) * 0.014;
      }
    }

    // Subtle blur -> clear focus transition while the face re-forms
    const wrap = morphWrapRef.current;
    if (wrap && !isFirstStepRef.current) {
      wrap.style.transition = "filter 160ms ease-out, opacity 160ms ease-out, transform 160ms ease-out";
      wrap.style.filter = "blur(4.5px)";
      wrap.style.opacity = "0.72";
      wrap.style.transform = "scale(0.975)";

      const settleTimer = window.setTimeout(() => {
        if (!morphWrapRef.current) return;
        morphWrapRef.current.style.transition =
          "filter 460ms cubic-bezier(0.22, 1, 0.36, 1), opacity 460ms cubic-bezier(0.22, 1, 0.36, 1), transform 460ms cubic-bezier(0.22, 1, 0.36, 1)";
        morphWrapRef.current.style.filter = "blur(0px)";
        morphWrapRef.current.style.opacity = "1";
        morphWrapRef.current.style.transform = "scale(1)";
      }, 145);

      return () => window.clearTimeout(settleTimer);
    }

    isFirstStepRef.current = false;
  }, [activeStep]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container || !portraits.length) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reducedMotion) return;

    let disposed = false;
    let rafId = 0;
    let renderer: THREE.WebGLRenderer | null = null;
    let geometry: THREE.BufferGeometry | null = null;
    let material: THREE.PointsMaterial | null = null;
    let cleanupListeners: (() => void) | null = null;

    Promise.all(portraits.map((p) => loadImage(p.src)))
      .then((images) => {
        if (disposed || !container) return;

        const samples = images.map((img) => samplePortraitPixels(img));
        const maxCount = Math.max(...samples.map((s) => s.count));
        if (maxCount === 0) return;

        sampledRef.current = samples;
        maxCountRef.current = maxCount;

        const first = samples[0];
        const initialTargets = new Float32Array(maxCount * 3);
        const initialColors = new Float32Array(maxCount * 3);
        for (let i = 0; i < maxCount; i++) {
          const s = (i % first.count) * 3;
          const d = i * 3;
          initialTargets[d] = first.targets[s];
          initialTargets[d + 1] = first.targets[s + 1];
          initialTargets[d + 2] = first.targets[s + 2];
          initialColors[d] = first.colors[s];
          initialColors[d + 1] = first.colors[s + 1];
          initialColors[d + 2] = first.colors[s + 2];
        }
        activeTargetsRef.current = initialTargets;
        targetColorsRef.current = new Float32Array(initialColors);

        const width = container.clientWidth || 180;
        const height = container.clientHeight || 210;

        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(38, width / height, 0.1, 50);
        camera.position.z = 5.0;

        try {
          renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
        } catch {
          return;
        }

        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
        renderer.setSize(width, height);
        container.appendChild(renderer.domElement);

        const positions = new Float32Array(maxCount * 3);
        const velocities = new Float32Array(maxCount * 3);
        for (let i = 0; i < maxCount; i++) {
          const ix = i * 3;
          positions[ix] = initialTargets[ix] + (Math.random() - 0.5) * 1.1;
          positions[ix + 1] = initialTargets[ix + 1] + (Math.random() - 0.5) * 1.1;
          positions[ix + 2] = initialTargets[ix + 2] + (Math.random() - 0.5) * 0.8;
        }

        velocitiesRef.current = velocities;

        geometry = new THREE.BufferGeometry();
        geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
        geometry.setAttribute("color", new THREE.BufferAttribute(initialColors, 3));
        geometryRef.current = geometry;

        material = new THREE.PointsMaterial({
          size: 0.044,
          vertexColors: true,
          transparent: true,
          opacity: 1,
          sizeAttenuation: true,
        });

        const points = new THREE.Points(geometry, material);
        scene.add(points);

        const pointer = { x: 999, y: 999, active: false };
        let hasEntered = false;

        const observer = new IntersectionObserver(
          ([entry]) => {
            if (entry.isIntersecting) {
              hasEntered = true;
              observer.disconnect();
            }
          },
          { threshold: 0.2 }
        );
        observer.observe(container);

        const handlePointerMove = (e: PointerEvent) => {
          if (e.pointerType === "touch" || !renderer) return;
          const rect = renderer.domElement.getBoundingClientRect();
          const ndcX = ((e.clientX - rect.left) / rect.width) * 2 - 1;
          const ndcY = -(((e.clientY - rect.top) / rect.height) * 2 - 1);
          const halfH = Math.tan((38 * Math.PI) / 360) * 5.0;
          const halfW = halfH * (rect.width / rect.height);
          pointer.x = ndcX * halfW;
          pointer.y = ndcY * halfH;
          pointer.active = true;
        };

        const handlePointerLeave = () => {
          pointer.active = false;
        };

        const handleResize = () => {
          if (!container || !renderer) return;
          const w = container.clientWidth || 180;
          const h = container.clientHeight || 210;
          camera.aspect = w / h;
          camera.updateProjectionMatrix();
          renderer.setSize(w, h);
        };

        renderer.domElement.addEventListener("pointermove", handlePointerMove);
        renderer.domElement.addEventListener("pointerleave", handlePointerLeave);
        window.addEventListener("resize", handleResize);

        cleanupListeners = () => {
          observer.disconnect();
          renderer?.domElement.removeEventListener("pointermove", handlePointerMove);
          renderer?.domElement.removeEventListener("pointerleave", handlePointerLeave);
          window.removeEventListener("resize", handleResize);
        };

        setWebglReady(true);

        const animate = () => {
          if (disposed || !geometry || !renderer) return;
          const posAttr = geometry.getAttribute("position") as THREE.BufferAttribute;
          const pos = posAttr.array as Float32Array;
          const colAttr = geometry.getAttribute("color") as THREE.BufferAttribute;
          const col = colAttr.array as Float32Array;
          const tgt = activeTargetsRef.current;
          const tgtCol = targetColorsRef.current;

          if (tgt) {
            const spring = hasEntered ? 0.072 : 0.015;
            const damping = 0.84;
            const repelRadius = 0.55;
            let colorDirty = false;

            for (let i = 0; i < maxCount; i++) {
              const ix = i * 3;
              let vx = (velocities[ix] + (tgt[ix] - pos[ix]) * spring) * damping;
              let vy = (velocities[ix + 1] + (tgt[ix + 1] - pos[ix + 1]) * spring) * damping;
              const vz = (velocities[ix + 2] + (tgt[ix + 2] - pos[ix + 2]) * spring) * damping;

              if (pointer.active) {
                const dx = pos[ix] - pointer.x;
                const dy = pos[ix + 1] - pointer.y;
                const distSq = dx * dx + dy * dy;
                if (distSq < repelRadius * repelRadius && distSq > 0.0001) {
                  const dist = Math.sqrt(distSq);
                  const force = (1 - dist / repelRadius) * 0.06;
                  vx += (dx / dist) * force;
                  vy += (dy / dist) * force;
                }
              }

              velocities[ix] = vx;
              velocities[ix + 1] = vy;
              velocities[ix + 2] = vz;

              pos[ix] += vx;
              pos[ix + 1] += vy;
              pos[ix + 2] += vz;

              if (tgtCol) {
                const dc0 = tgtCol[ix] - col[ix];
                const dc1 = tgtCol[ix + 1] - col[ix + 1];
                const dc2 = tgtCol[ix + 2] - col[ix + 2];
                if (Math.abs(dc0) + Math.abs(dc1) + Math.abs(dc2) > 0.004) {
                  col[ix] += dc0 * 0.09;
                  col[ix + 1] += dc1 * 0.09;
                  col[ix + 2] += dc2 * 0.09;
                  colorDirty = true;
                }
              }
            }

            posAttr.needsUpdate = true;
            if (colorDirty) colAttr.needsUpdate = true;
          }

          renderer.render(scene, camera);
          rafId = requestAnimationFrame(animate);
        };

        animate();
      })
      .catch(() => {
        // Keep static image fallback if loading fails
      });

    return () => {
      disposed = true;
      if (rafId) cancelAnimationFrame(rafId);
      cleanupListeners?.();
      geometry?.dispose();
      material?.dispose();
      geometryRef.current = null;
      if (renderer) {
        renderer.dispose();
        if (renderer.domElement.parentNode === container) {
          container.removeChild(renderer.domElement);
        }
      }
    };
  }, [portraits]);

  const activePortrait = portraits[activeStep] ?? portraits[0];

  return (
    <div
      ref={morphWrapRef}
      aria-label={activePortrait?.alt ?? "Portrait"}
      role="img"
      className="relative w-full h-full will-change-[filter,opacity,transform]"
    >
      <div ref={containerRef} className="relative w-full h-full">
        {!webglReady && activePortrait && (
          <ImageWithLoader
            src={activePortrait.src}
            alt={activePortrait.alt}
            fallbackLabel="Hasmat Patel"
            fill
            sizes="(max-width: 640px) 155px, 180px"
            priority
            className="object-contain mix-blend-multiply brightness-[1.08] contrast-[1.18]"
          />
        )}
      </div>
    </div>
  );
};
