"use client";

import { useEffect, useRef } from "react";
import { useTheme } from "next-themes";

interface AmbientGridCanvasProps {
  className?: string;
}

interface Ripple {
  x: number;
  y: number;
  radius: number;
  maxRadius: number;
  speed: number;
  alpha: number;
  isCoral: boolean;
  lineWidth: number;
}

export function AmbientGridCanvas({ className = "" }: AmbientGridCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { resolvedTheme } = useTheme();
  const themeRef = useRef(resolvedTheme);

  useEffect(() => {
    themeRef.current = resolvedTheme;
  }, [resolvedTheme]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    let reduceMotion = motionQuery.matches;
    let rafId = 0;
    let inView = true;
    let pointerX = -9999;
    let pointerY = -9999;
    let lastSpawnX = -9999;
    let lastSpawnY = -9999;
    let lastSpawnTime = 0;
    let width = 0;
    let height = 0;

    const ripples: Ripple[] = [];
    const MAX_RIPPLES = 18;

    const spawnRipple = (
      x: number,
      y: number,
      options?: { burst?: boolean; isCoral?: boolean },
    ) => {
      const burst = options?.burst ?? false;
      if (burst) {
        const rings = [
          { maxRadius: 210, speed: 1.85, alpha: 0.42, isCoral: true, lineWidth: 1.5 },
          { maxRadius: 155, speed: 1.5, alpha: 0.34, isCoral: false, lineWidth: 1.2 },
          { maxRadius: 105, speed: 1.2, alpha: 0.28, isCoral: true, lineWidth: 1 },
        ];
        for (const ring of rings) {
          if (ripples.length >= MAX_RIPPLES) ripples.shift();
          ripples.push({ x, y, radius: 4, ...ring });
        }
        return;
      }

      if (ripples.length >= MAX_RIPPLES) ripples.shift();
      ripples.push({
        x,
        y,
        radius: 6,
        maxRadius: 135,
        speed: 1.25,
        alpha: 0.26,
        isCoral: options?.isCoral ?? false,
        lineWidth: 1.1,
      });
    };

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      width = parent.clientWidth;
      height = parent.clientHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const drawFrame = (time: number) => {
      if (width === 0 || height === 0) return;
      ctx.clearRect(0, 0, width, height);

      const dark = themeRef.current === "dark";
      const inkRgb = dark ? "228, 228, 231" : "24, 24, 27";
      const mutedRgb = dark ? "161, 161, 170" : "85, 85, 86";
      const coralRgb = "245, 91, 55";

      // 1. Subtle ambient concentric focal rings (d-a-d.gr water-ripple inspired)
      const cx1 = width * 0.52;
      const cy1 = height * 0.48;
      const maxAmbientR = Math.min(width, height) * 0.46;
      const ringCount = 5;

      for (let i = 0; i < ringCount; i++) {
        const phase = reduceMotion
          ? i / ringCount
          : ((time * 0.00018 + i / ringCount) % 1);
        const r = 24 + phase * maxAmbientR;
        const fade = (1 - phase) * (dark ? 0.14 : 0.11);

        ctx.beginPath();
        ctx.arc(cx1, cy1, r, 0, Math.PI * 2);
        ctx.strokeStyle =
          i === 0 ? `rgba(${coralRgb}, ${fade * 1.15})` : `rgba(${mutedRgb}, ${fade})`;
        ctx.lineWidth = 1;
        ctx.stroke();
      }

      // 2. Interactive expanding ripples
      for (let i = ripples.length - 1; i >= 0; i--) {
        const rip = ripples[i];
        rip.radius += rip.speed;
        const progress = rip.radius / rip.maxRadius;

        if (progress >= 1) {
          ripples.splice(i, 1);
          continue;
        }

        const currentAlpha = rip.alpha * (1 - progress) * (1 - progress * 0.4);
        ctx.beginPath();
        ctx.arc(rip.x, rip.y, rip.radius, 0, Math.PI * 2);
        ctx.strokeStyle = rip.isCoral
          ? `rgba(${coralRgb}, ${currentAlpha})`
          : `rgba(${inkRgb}, ${currentAlpha})`;
        ctx.lineWidth = rip.lineWidth;
        ctx.stroke();
      }

      // 3. Architectural ink-dot field reacting to ripples & pointer
      const gap = 30;
      const offsetX = (width % gap) / 2;
      const offsetY = (height % gap) / 2;

      for (let x = offsetX + gap / 2; x < width; x += gap) {
        for (let y = offsetY + gap / 2; y < height; y += gap) {
          const dx = x - pointerX;
          const dy = y - pointerY;
          const dist = Math.hypot(dx, dy);

          const ambientWave = reduceMotion
            ? 0
            : Math.sin(time * 0.0015 + x * 0.016 + y * 0.016) * 0.38;

          // Ripple crest displacement on nearby dots
          let rippleBoost = 0;
          for (let rIdx = 0; rIdx < ripples.length; rIdx++) {
            const rip = ripples[rIdx];
            const dRip = Math.abs(Math.hypot(x - rip.x, y - rip.y) - rip.radius);
            if (dRip < 26) {
              const strength = (1 - dRip / 26) * (1 - rip.radius / rip.maxRadius);
              rippleBoost += strength * 1.35;
            }
          }

          const pointerBoost = dist < 135 ? (1 - dist / 135) * 1.65 : 0;
          const radius = Math.max(0.85, 1.15 + ambientWave + pointerBoost + rippleBoost);
          const highlight = Math.min(1, (pointerBoost + rippleBoost) / 1.4);

          ctx.beginPath();
          ctx.arc(x, y, radius, 0, Math.PI * 2);
          if (highlight > 0.28) {
            ctx.fillStyle = `rgba(${coralRgb}, ${0.25 + highlight * 0.5})`;
          } else {
            ctx.fillStyle = `rgba(${mutedRgb}, ${dark ? 0.22 : 0.16})`;
          }
          ctx.fill();
        }
      }
    };

    const loop = (t: number) => {
      if (inView && !document.hidden) {
        drawFrame(t);
      }
      if (!reduceMotion) {
        rafId = window.requestAnimationFrame(loop);
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      if (reduceMotion) return;
      const rect = canvas.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      if (x < 0 || y < 0 || x > rect.width || y > rect.height) {
        pointerX = -9999;
        pointerY = -9999;
        return;
      }

      pointerX = x;
      pointerY = y;

      const now = performance.now();
      const moved = Math.hypot(x - lastSpawnX, y - lastSpawnY);
      if (moved > 42 && now - lastSpawnTime > 85) {
        lastSpawnX = x;
        lastSpawnY = y;
        lastSpawnTime = now;
        spawnRipple(x, y, { isCoral: Math.random() < 0.35 });
      }
    };

    const onPointerDown = (e: PointerEvent) => {
      if (reduceMotion) return;
      const rect = canvas.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      if (x >= 0 && y >= 0 && x <= rect.width && y <= rect.height) {
        spawnRipple(x, y, { burst: true });
      }
    };

    const onPointerLeave = () => {
      pointerX = -9999;
      pointerY = -9999;
    };

    const handleMotionChange = (event: MediaQueryListEvent) => {
      reduceMotion = event.matches;
      window.cancelAnimationFrame(rafId);
      if (reduceMotion) {
        ripples.length = 0;
        drawFrame(0);
      } else {
        rafId = window.requestAnimationFrame(loop);
      }
    };

    const ro = new ResizeObserver(() => {
      resize();
      if (reduceMotion) drawFrame(0);
    });
    if (canvas.parentElement) ro.observe(canvas.parentElement);

    const io = new IntersectionObserver(
      ([entry]) => {
        inView = entry?.isIntersecting ?? true;
      },
      { threshold: 0.02 },
    );
    io.observe(canvas);

    resize();
    motionQuery.addEventListener("change", handleMotionChange);
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerdown", onPointerDown, { passive: true });
    window.addEventListener("pointerleave", onPointerLeave, { passive: true });

    if (reduceMotion) {
      drawFrame(0);
    } else {
      rafId = window.requestAnimationFrame(loop);
    }

    return () => {
      window.cancelAnimationFrame(rafId);
      ro.disconnect();
      io.disconnect();
      motionQuery.removeEventListener("change", handleMotionChange);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointerleave", onPointerLeave);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 -z-10 ${className}`}
    />
  );
}

export default AmbientGridCanvas;
