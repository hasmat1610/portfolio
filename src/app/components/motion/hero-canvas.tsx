"use client";

import { useEffect, useRef } from "react";
import { useTheme } from "next-themes";
import * as THREE from "three";

interface HeroCanvasProps {
  className?: string;
}

const CORAL_HEX = 0xf55b37;

const THEME_PALETTE = {
  light: {
    baseInk: 0x27272a,
    secondaryInk: 0x52555e,
    coral: CORAL_HEX,
    waveOpacity: 0.22,
    ribbonOpacity: 0.14,
    particleBase: 0x3f3f46,
    particlesOpacity: 0.42,
  },
  dark: {
    baseInk: 0xd4d4d8,
    secondaryInk: 0x94a3b8,
    coral: CORAL_HEX,
    waveOpacity: 0.24,
    ribbonOpacity: 0.16,
    particleBase: 0xe4e4e7,
    particlesOpacity: 0.46,
  },
} as const;

export function HeroCanvas({ className = "" }: HeroCanvasProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const { resolvedTheme } = useTheme();
  const resolvedThemeRef = useRef(resolvedTheme);
  resolvedThemeRef.current = resolvedTheme;

  const themeSyncRef = useRef<((dark: boolean) => void) | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      });
    } catch {
      return;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    renderer.setClearColor(0x000000, 0);

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || 600;
    renderer.setSize(width, height, false);
    renderer.domElement.style.width = "100%";
    renderer.domElement.style.height = "100%";
    renderer.domElement.style.display = "block";
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(44, width / height, 0.1, 100);
    camera.position.set(0, 1.35, 6.4);
    camera.lookAt(0, -0.1, 0);

    const rootGroup = new THREE.Group();
    scene.add(rootGroup);

    const updateGroupLayout = (w: number) => {
      if (w >= 768) {
        rootGroup.position.set(0.85, -0.35, 0);
        rootGroup.scale.setScalar(1);
      } else {
        rootGroup.position.set(0.15, -0.45, -0.6);
        rootGroup.scale.setScalar(0.82);
      }
    };
    updateGroupLayout(width);

    // 1. Primary flowing ink-wave wireframe terrain mesh
    const waveSegX = 56;
    const waveSegY = 26;
    const waveGeo = new THREE.PlaneGeometry(13.5, 6.8, waveSegX, waveSegY);
    const wavePos = waveGeo.attributes.position as THREE.BufferAttribute;
    const waveCount = wavePos.count;
    const waveBaseX = new Float32Array(waveCount);
    const waveBaseY = new Float32Array(waveCount);
    const waveColors = new Float32Array(waveCount * 3);

    for (let i = 0; i < waveCount; i++) {
      waveBaseX[i] = wavePos.getX(i);
      waveBaseY[i] = wavePos.getY(i);
    }
    waveGeo.setAttribute("color", new THREE.BufferAttribute(waveColors, 3));

    const waveMat = new THREE.MeshBasicMaterial({
      wireframe: true,
      vertexColors: true,
      transparent: true,
      opacity: THEME_PALETTE.light.waveOpacity,
      depthWrite: false,
    });

    const waveMesh = new THREE.Mesh(waveGeo, waveMat);
    waveMesh.rotation.x = -Math.PI * 0.37;
    waveMesh.rotation.z = -0.12;
    rootGroup.add(waveMesh);

    // 2. Secondary counter-flowing architectural ribbon
    const ribbonSegX = 44;
    const ribbonSegY = 10;
    const ribbonGeo = new THREE.PlaneGeometry(12, 2.8, ribbonSegX, ribbonSegY);
    const ribbonPos = ribbonGeo.attributes.position as THREE.BufferAttribute;
    const ribbonCount = ribbonPos.count;
    const ribbonBaseX = new Float32Array(ribbonCount);
    const ribbonBaseY = new Float32Array(ribbonCount);
    const ribbonColors = new Float32Array(ribbonCount * 3);

    for (let i = 0; i < ribbonCount; i++) {
      ribbonBaseX[i] = ribbonPos.getX(i);
      ribbonBaseY[i] = ribbonPos.getY(i);
    }
    ribbonGeo.setAttribute("color", new THREE.BufferAttribute(ribbonColors, 3));

    const ribbonMat = new THREE.MeshBasicMaterial({
      wireframe: true,
      vertexColors: true,
      transparent: true,
      opacity: THEME_PALETTE.light.ribbonOpacity,
      depthWrite: false,
    });

    const ribbonMesh = new THREE.Mesh(ribbonGeo, ribbonMat);
    ribbonMesh.position.set(-0.3, 0.42, -0.75);
    ribbonMesh.rotation.x = -Math.PI * 0.33;
    ribbonMesh.rotation.z = 0.08;
    rootGroup.add(ribbonMesh);

    // 3. Layered depth particles (ink/mist + warm #f55b37 coral accents)
    const particleCount = 108;
    const particlePositions = new Float32Array(particleCount * 3);
    const particleBase = new Float32Array(particleCount * 3);
    const particleColors = new Float32Array(particleCount * 3);
    const particleIsAccent = new Uint8Array(particleCount);

    for (let i = 0; i < particleCount; i++) {
      const i3 = i * 3;
      const px = (Math.random() - 0.5) * 11.5;
      const py = (Math.random() - 0.45) * 4.4;
      const pz = (Math.random() - 0.5) * 4.2;

      particlePositions[i3] = px;
      particlePositions[i3 + 1] = py;
      particlePositions[i3 + 2] = pz;

      particleBase[i3] = px;
      particleBase[i3 + 1] = py;
      particleBase[i3 + 2] = pz;

      particleIsAccent[i] = i % 5 === 0 ? 1 : 0;
    }

    const particlesGeo = new THREE.BufferGeometry();
    particlesGeo.setAttribute(
      "position",
      new THREE.BufferAttribute(particlePositions, 3),
    );
    particlesGeo.setAttribute(
      "color",
      new THREE.BufferAttribute(particleColors, 3),
    );

    const particlesMat = new THREE.PointsMaterial({
      size: 0.044,
      sizeAttenuation: true,
      vertexColors: true,
      transparent: true,
      opacity: THEME_PALETTE.light.particlesOpacity,
      depthWrite: false,
    });

    const particlePoints = new THREE.Points(particlesGeo, particlesMat);
    rootGroup.add(particlePoints);

    // Reusable color helpers to avoid per-frame allocations
    const baseColor = new THREE.Color();
    const secondaryColor = new THREE.Color();
    const coralColor = new THREE.Color(CORAL_HEX);
    const particleBaseColor = new THREE.Color();
    const tempColor = new THREE.Color();

    let currentIsDark = resolvedThemeRef.current === "dark";

    const applyThemePalette = (isDark: boolean) => {
      currentIsDark = isDark;
      const pal = isDark ? THEME_PALETTE.dark : THEME_PALETTE.light;
      baseColor.setHex(pal.baseInk);
      secondaryColor.setHex(pal.secondaryInk);
      particleBaseColor.setHex(pal.particleBase);

      waveMat.opacity = pal.waveOpacity;
      ribbonMat.opacity = pal.ribbonOpacity;
      particlesMat.opacity = pal.particlesOpacity;

      const pColorAttr = particlesGeo.attributes.color as THREE.BufferAttribute;
      for (let i = 0; i < particleCount; i++) {
        const c = particleIsAccent[i] ? coralColor : particleBaseColor;
        pColorAttr.setXYZ(i, c.r, c.g, c.b);
      }
      pColorAttr.needsUpdate = true;
    };

    const updateWaveGeometry = (t: number, pointerX: number, pointerY: number) => {
      const waveColorAttr = waveGeo.attributes.color as THREE.BufferAttribute;

      for (let i = 0; i < waveCount; i++) {
        const x = waveBaseX[i];
        const y = waveBaseY[i];

        const swell =
          Math.sin(x * 0.58 + t * 0.65) * 0.42 +
          Math.cos(y * 0.78 - t * 0.48) * 0.32 +
          Math.sin((x + y) * 0.42 + t * 0.36) * 0.22;

        // Subtle pointer-reactive crest lift
        const dx = x - pointerX * 3.8;
        const dy = y - pointerY * 2.2;
        const distSq = dx * dx + dy * dy;
        const pointerLift = Math.exp(-distSq * 0.18) * 0.45;

        const z = swell + pointerLift;
        wavePos.setZ(i, z);

        // Blend from base ink/mist to warm #f55b37 highlight on wave crests
        const crestFactor = THREE.MathUtils.clamp((z + 0.35) / 1.45, 0, 1);
        const accentMix = Math.pow(crestFactor, 2.35) * (currentIsDark ? 0.82 : 0.76);
        tempColor.copy(baseColor).lerp(coralColor, accentMix);
        waveColorAttr.setXYZ(i, tempColor.r, tempColor.g, tempColor.b);
      }
      wavePos.needsUpdate = true;
      waveColorAttr.needsUpdate = true;

      const ribbonColorAttr = ribbonGeo.attributes.color as THREE.BufferAttribute;
      for (let i = 0; i < ribbonCount; i++) {
        const x = ribbonBaseX[i];
        const y = ribbonBaseY[i];
        const z =
          Math.sin(x * 0.72 - t * 0.55) * 0.34 +
          Math.cos(y * 1.1 + t * 0.42) * 0.18;
        ribbonPos.setZ(i, z);

        const crestFactor = THREE.MathUtils.clamp((z + 0.28) / 0.85, 0, 1);
        tempColor
          .copy(secondaryColor)
          .lerp(coralColor, Math.pow(crestFactor, 2) * 0.65);
        ribbonColorAttr.setXYZ(i, tempColor.r, tempColor.g, tempColor.b);
      }
      ribbonPos.needsUpdate = true;
      ribbonColorAttr.needsUpdate = true;
    };

    applyThemePalette(currentIsDark);
    updateWaveGeometry(0, 0, 0);

    const renderOnce = () => {
      renderer.render(scene, camera);
    };

    themeSyncRef.current = (isDark: boolean) => {
      applyThemePalette(isDark);
      updateWaveGeometry(elapsedTime, pointerCurrent.x, pointerCurrent.y);
      renderOnce();
    };

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    let prefersReduced = motionQuery.matches;
    let isVisible = true;
    let rafId: number | null = null;
    let elapsedTime = 0;
    let lastTime = performance.now();

    const pointerTarget = { x: 0, y: 0 };
    const pointerCurrent = { x: 0, y: 0 };

    const handlePointerMove = (event: PointerEvent) => {
      if (prefersReduced) return;
      const nx = (event.clientX / window.innerWidth) * 2 - 1;
      const ny = -((event.clientY / window.innerHeight) * 2 - 1);
      pointerTarget.x = nx * 0.7;
      pointerTarget.y = ny * 0.5;
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });

    const animate = (now: number) => {
      if (prefersReduced || !isVisible || document.hidden) {
        rafId = null;
        return;
      }

      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;
      elapsedTime += dt;

      pointerCurrent.x += (pointerTarget.x - pointerCurrent.x) * 0.05;
      pointerCurrent.y += (pointerTarget.y - pointerCurrent.y) * 0.05;

      updateWaveGeometry(elapsedTime, pointerCurrent.x, pointerCurrent.y);

      // Gentle drift for depth particles
      const pAttr = particlesGeo.attributes.position as THREE.BufferAttribute;
      for (let i = 0; i < particleCount; i++) {
        const i3 = i * 3;
        const bx = particleBase[i3];
        const by = particleBase[i3 + 1];
        const bz = particleBase[i3 + 2];

        pAttr.setXYZ(
          i,
          bx + Math.sin(elapsedTime * 0.25 + i * 0.7) * 0.14,
          by + Math.cos(elapsedTime * 0.32 + i * 0.5) * 0.16,
          bz + Math.sin(elapsedTime * 0.2 + i * 0.9) * 0.1,
        );
      }
      pAttr.needsUpdate = true;

      rootGroup.rotation.y = pointerCurrent.x * 0.14;
      rootGroup.rotation.x = -pointerCurrent.y * 0.09;

      renderer.render(scene, camera);
      rafId = window.requestAnimationFrame(animate);
    };

    const startLoop = () => {
      if (prefersReduced) {
        renderOnce();
        return;
      }
      if (rafId === null && isVisible && !document.hidden) {
        lastTime = performance.now();
        rafId = window.requestAnimationFrame(animate);
      }
    };

    const stopLoop = () => {
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
      }
    };

    const handleMotionChange = (event: MediaQueryListEvent) => {
      prefersReduced = event.matches;
      if (prefersReduced) {
        stopLoop();
        rootGroup.rotation.set(0, 0, 0);
        updateWaveGeometry(0, 0, 0);
        renderOnce();
      } else {
        startLoop();
      }
    };
    motionQuery.addEventListener("change", handleMotionChange);

    const handleVisibilityChange = () => {
      if (document.hidden) {
        stopLoop();
      } else {
        startLoop();
      }
    };
    document.addEventListener("visibilitychange", handleVisibilityChange);

    const intersectionObserver = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
        if (isVisible) {
          startLoop();
        } else {
          stopLoop();
        }
      },
      { threshold: 0.01 },
    );
    intersectionObserver.observe(container);

    const resizeObserver = new ResizeObserver((entries) => {
      const entry = entries[0];
      if (!entry) return;
      const nextWidth = Math.max(1, Math.floor(entry.contentRect.width));
      const nextHeight = Math.max(1, Math.floor(entry.contentRect.height));

      camera.aspect = nextWidth / nextHeight;
      camera.updateProjectionMatrix();
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
      renderer.setSize(nextWidth, nextHeight, false);
      updateGroupLayout(nextWidth);
      renderOnce();
    });
    resizeObserver.observe(container);

    startLoop();

    return () => {
      stopLoop();
      themeSyncRef.current = null;
      window.removeEventListener("pointermove", handlePointerMove);
      motionQuery.removeEventListener("change", handleMotionChange);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      intersectionObserver.disconnect();
      resizeObserver.disconnect();

      waveGeo.dispose();
      ribbonGeo.dispose();
      particlesGeo.dispose();
      waveMat.dispose();
      ribbonMat.dispose();
      particlesMat.dispose();
      renderer.dispose();

      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  useEffect(() => {
    themeSyncRef.current?.(resolvedTheme === "dark");
  }, [resolvedTheme]);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      data-hero-canvas="true"
      className={`pointer-events-none absolute inset-0 -z-10 overflow-hidden [mask-image:radial-gradient(ellipse_at_64%_48%,black_32%,transparent_82%)] ${className}`}
    />
  );
}

export default HeroCanvas;
