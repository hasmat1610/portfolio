"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

const VERTEX_SHADER = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`;

/**
 * Volumetric Ahmedabad morning sky shader:
 * - Rayleigh cerulean-to-warm-horizon gradient matching golden-hour metro references
 * - Soft solar disc with Mie halo, corona & delicate haze shafts
 * - Multi-octave FBM cumulus & wispy cirrus clouds with directional silver-lining shading
 * - Leaves center sky airy and bright for crisp dark hero headline legibility
 */
const FRAGMENT_SHADER = /* glsl */ `
  precision highp float;

  varying vec2 vUv;

  uniform float uTime;
  uniform vec2 uResolution;
  uniform vec2 uMouse;

  float hash21(vec2 p) {
    p = fract(p * vec2(123.34, 456.21));
    p += dot(p, p + 45.32);
    return fract(p.x * p.y);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    float a = hash21(i);
    float b = hash21(i + vec2(1.0, 0.0));
    float c = hash21(i + vec2(0.0, 1.0));
    float d = hash21(i + vec2(1.0, 1.0));
    return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
  }

  float fbm(vec2 p) {
    float v = 0.0;
    float amp = 0.5;
    mat2 rot = mat2(0.80, 0.60, -0.60, 0.80);
    for (int i = 0; i < 5; i++) {
      v += amp * noise(p);
      p = rot * p * 2.03 + vec2(11.7, 7.3);
      amp *= 0.5;
    }
    return v;
  }

  void main() {
    vec2 uv = vUv;
    float aspect = uResolution.x / max(uResolution.y, 1.0);

    // Subtle damped pointer parallax shifted by sky height
    vec2 ptr = uMouse * (0.018 + 0.022 * uv.y);

    // Aspect-corrected coordinates for circular sun & natural cloud proportions
    vec2 p = (uv - 0.5) * vec2(aspect, 1.0);
    vec2 sunUv = vec2(0.76, 0.81) + uMouse * vec2(0.010, 0.007);
    vec2 sunP = (sunUv - 0.5) * vec2(aspect, 1.0);
    vec2 toSun = p - sunP;
    float sunDist = length(toSun);

    // === 1. Sky Gradient (cerulean zenith -> airy blue -> warm golden Ahmedabad mist) ===
    vec3 zenith = vec3(0.32, 0.64, 0.89);
    vec3 midSky = vec3(0.57, 0.81, 0.96);
    vec3 horizon = vec3(0.95, 0.92, 0.85);
    vec3 warmHaze = vec3(0.97, 0.88, 0.72);

    float h1 = smoothstep(0.28, 0.96, uv.y);
    float h2 = smoothstep(0.08, 0.58, uv.y);
    vec3 sky = mix(horizon, midSky, h2);
    sky = mix(sky, zenith, h1);

    // Warm golden scattering along lower horizon & sun side
    float horizonMist = exp(-max(uv.y - 0.20, 0.0) * 5.2);
    sky = mix(sky, warmHaze, horizonMist * 0.42);

    // === 2. Atmospheric Sun Core, Mie Glow & Subtle Rays ===
    float glowWide = exp(-sunDist * 2.15);
    float glowMid = exp(-sunDist * 7.2);
    float disc = smoothstep(0.068, 0.036, sunDist);

    float angle = atan(toSun.y, toSun.x);
    float rays = pow(max(0.0, sin(angle * 7.0 + uTime * 0.06) * 0.5 + 0.5), 4.0);
    rays *= exp(-sunDist * 4.4) * smoothstep(0.03, 0.14, sunDist);

    sky += vec3(1.0, 0.86, 0.60) * glowWide * 0.24;
    sky += vec3(1.0, 0.93, 0.74) * glowMid * 0.46;
    sky += vec3(1.0, 0.96, 0.84) * rays * 0.065;
    sky = mix(sky, vec3(1.0, 0.985, 0.92), clamp(disc * 0.94, 0.0, 1.0));

    // === 3. High Wispy Cirrus Streaks ===
    vec2 cirrusUv = vec2((uv.x + ptr.x * 0.35) * aspect * 2.2 + uTime * 0.005, uv.y * 5.4);
    float cirrus = fbm(cirrusUv * vec2(1.0, 1.9));
    cirrus = smoothstep(0.58, 0.88, cirrus) * smoothstep(0.48, 0.76, uv.y) * smoothstep(1.02, 0.82, uv.y);
    sky = mix(sky, vec3(0.99, 0.98, 0.95), cirrus * 0.30);

    // === 4. Volumetric Cumulus Cloud Deck (gentle framing, open center for headline!) ===
    float tSlow = uTime * 0.011;
    vec2 cloudCoord = vec2((uv.x - ptr.x * 0.8) * aspect * 2.15 + tSlow, (uv.y - ptr.y * 0.5) * 3.1);

    // Slightly warp domain for soft organic billow edges
    vec2 warp = vec2(
      fbm(cloudCoord * 0.85 + vec2(3.1, 1.4)),
      fbm(cloudCoord * 0.85 + vec2(7.8, 5.2))
    );
    float baseNoise = fbm(cloudCoord + (warp - 0.5) * 0.65);

    // Edge-weighted cloud envelope: lush clouds upper-left & mid-right, softer clear center
    float centerClear = smoothstep(0.08, 0.44, abs(uv.x - 0.50));
    float bandMask = smoothstep(0.28, 0.56, uv.y) * smoothstep(1.02, 0.72, uv.y);
    float density = smoothstep(0.46 - 0.10 * centerClear, 0.78, baseNoise) * bandMask;
    density *= mix(0.46, 1.0, centerClear);

    // Directional sun-lit silver lining
    vec2 sunDir = normalize(sunUv - uv + vec2(0.0001));
    float litSample = fbm(cloudCoord + (warp - 0.5) * 0.65 + sunDir * 0.14);
    float lighting = clamp(0.58 + (baseNoise - litSample) * 2.3 + glowWide * 0.42, 0.0, 1.0);

    vec3 cloudShadow = vec3(0.76, 0.85, 0.93);
    vec3 cloudBright = mix(vec3(0.99, 0.985, 0.96), vec3(1.0, 0.94, 0.81), glowWide * 0.65);
    vec3 cloudColor = mix(cloudShadow, cloudBright, lighting);

    sky = mix(sky, cloudColor, clamp(density * 0.92, 0.0, 0.94));

    // === 5. Subtle Lower Secondary Mist Deck drifting softly right behind the skyline ===
    vec2 lowCoord = vec2((uv.x - ptr.x * 1.1) * aspect * 3.1 + uTime * 0.017 + 9.2, (uv.y - ptr.y * 0.6) * 4.5);
    float lowDensity = smoothstep(0.54, 0.84, fbm(lowCoord)) * smoothstep(0.24, 0.40, uv.y) * smoothstep(0.62, 0.42, uv.y);
    lowDensity *= mix(0.32, 0.75, centerClear);
    vec3 lowColor = mix(vec3(0.89, 0.93, 0.97), vec3(1.0, 0.94, 0.83), glowWide * 0.5);
    sky = mix(sky, lowColor, lowDensity * 0.45);

    // Fine anti-banding film dither
    sky += (hash21(gl_FragCoord.xy) - 0.5) * 0.006;

    gl_FragColor = vec4(sky, 1.0);
  }
`;

export const V2SkyCanvas = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const isFinePointer = window.matchMedia("(pointer: fine)").matches;

    let renderer: THREE.WebGLRenderer | null = null;
    let scene: THREE.Scene | null = null;
    let camera: THREE.OrthographicCamera | null = null;
    let geometry: THREE.PlaneGeometry | null = null;
    let material: THREE.ShaderMaterial | null = null;
    let rafId = 0;
    let paused = false;
    let disposed = false;

    const targetMouse = { x: 0, y: 0 };
    const currentMouse = { x: 0, y: 0 };

    try {
      scene = new THREE.Scene();
      camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);

      renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: false,
        powerPreference: "low-power",
      });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
      renderer.domElement.className = "w-full h-full block";
      renderer.domElement.setAttribute("aria-hidden", "true");
      container.appendChild(renderer.domElement);

      const width = container.clientWidth || 1280;
      const height = container.clientHeight || 720;
      renderer.setSize(width, height, false);

      geometry = new THREE.PlaneGeometry(2, 2);
      material = new THREE.ShaderMaterial({
        vertexShader: VERTEX_SHADER,
        fragmentShader: FRAGMENT_SHADER,
        depthTest: false,
        depthWrite: false,
        uniforms: {
          uTime: { value: 12.0 },
          uResolution: { value: new THREE.Vector2(width, height) },
          uMouse: { value: new THREE.Vector2(0, 0) },
        },
      });

      const mesh = new THREE.Mesh(geometry, material);
      scene.add(mesh);

      const renderOnce = (elapsed: number) => {
        if (!renderer || !scene || !camera || !material || disposed) return;
        material.uniforms.uTime.value = elapsed;
        currentMouse.x += (targetMouse.x - currentMouse.x) * 0.06;
        currentMouse.y += (targetMouse.y - currentMouse.y) * 0.06;
        material.uniforms.uMouse.value.set(currentMouse.x, currentMouse.y);
        renderer.render(scene, camera);
      };

      // Render crisp initial frame immediately
      renderOnce(12.0);

      const onResize = () => {
        if (!renderer || !material || !container || disposed) return;
        const w = Math.max(1, container.clientWidth);
        const h = Math.max(1, container.clientHeight);
        renderer.setSize(w, h, false);
        material.uniforms.uResolution.value.set(w, h);
        if (reduced || paused) {
          renderOnce(material.uniforms.uTime.value);
        }
      };

      const resizeObserver = new ResizeObserver(onResize);
      resizeObserver.observe(container);

      const onPointerMove = (e: PointerEvent) => {
        if (paused) return;
        targetMouse.x = (e.clientX / window.innerWidth - 0.5) * 2;
        targetMouse.y = -(e.clientY / window.innerHeight - 0.5) * 2;
      };

      const onPointerLeave = () => {
        targetMouse.x = 0;
        targetMouse.y = 0;
      };

      if (isFinePointer && !reduced) {
        window.addEventListener("pointermove", onPointerMove, { passive: true });
        document.addEventListener("pointerleave", onPointerLeave, { passive: true });
      }

      const startTime = performance.now();
      const loop = (now: number) => {
        if (disposed || paused) return;
        renderOnce(12.0 + (now - startTime) * 0.001);
        rafId = requestAnimationFrame(loop);
      };

      // Automatically pause GPU work once hero scrolls behind the dark story-beat stage
      const onSurface = (e: Event) => {
        const isDark = Boolean((e as CustomEvent<boolean>).detail);
        if (isDark === paused) return;
        paused = isDark;
        if (paused) {
          cancelAnimationFrame(rafId);
        } else if (!reduced) {
          rafId = requestAnimationFrame(loop);
        }
      };

      window.addEventListener("v2:surface", onSurface);

      const onContextLost = (e: Event) => {
        e.preventDefault();
        cancelAnimationFrame(rafId);
      };
      renderer.domElement.addEventListener("webglcontextlost", onContextLost);

      if (!reduced) {
        rafId = requestAnimationFrame(loop);
      }

      return () => {
        disposed = true;
        cancelAnimationFrame(rafId);
        resizeObserver.disconnect();
        window.removeEventListener("v2:surface", onSurface);
        if (isFinePointer && !reduced) {
          window.removeEventListener("pointermove", onPointerMove);
          document.removeEventListener("pointerleave", onPointerLeave);
        }
        renderer?.domElement.removeEventListener("webglcontextlost", onContextLost);
        geometry?.dispose();
        material?.dispose();
        renderer?.dispose();
        if (renderer?.domElement.parentNode === container) {
          container.removeChild(renderer.domElement);
        }
      };
    } catch {
      // Graceful fallback: parent container already displays matching warm CSS sky gradient
      geometry?.dispose();
      material?.dispose();
      renderer?.dispose();
      return undefined;
    }
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 w-full h-full"
    />
  );
};
