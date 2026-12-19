"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { useEffect } from "react";

gsap.registerPlugin(ScrollTrigger);

/**
 * Initializes Lenis smooth scrolling synced with GSAP ScrollTrigger.
 */
export const SmoothScroll = () => {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const lenis = new Lenis({
      lerp: 0.09,
      smoothWheel: true,
    });

    lenis.on("scroll", ScrollTrigger.update);

    const update = (time: number) => {
      lenis.raf(time * 1000);
    };

    const onRouteChanged = () => {
      lenis.scrollTo(0, { immediate: true });
      window.setTimeout(() => ScrollTrigger.refresh(), 120);
    };

    window.addEventListener("portfolio:route-changed", onRouteChanged);
    gsap.ticker.add(update);
    gsap.ticker.lagSmoothing(0);

    return () => {
      window.removeEventListener("portfolio:route-changed", onRouteChanged);
      gsap.ticker.remove(update);
      lenis.destroy();
    };
  }, []);

  return null;
};
