"use client";

import { useEffect, useRef } from "react";
import dynamic from "next/dynamic";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export const HeroCanvasDynamic = dynamic(() => import("./hero-canvas"), {
  ssr: false,
});

export const AmbientGridCanvasDynamic = dynamic(
  () => import("./ambient-grid-canvas"),
  {
    ssr: false,
  },
);

export function HomeAnimations({
  children,
}: {
  children: React.ReactNode;
}) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const container = containerRef.current;
    if (!container) return;

    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      // Keep primary LCP text (h1/p) immediately visible (opacity: 1) with transform-only entrance
      const lcpElements = container.querySelectorAll("[data-hero-lcp]");
      if (lcpElements.length > 0) {
        gsap.from(lcpElements, {
          y: 12,
          duration: 0.48,
          stagger: 0.06,
          ease: "power3.out",
          clearProps: "transform",
        });
      }

      // Stagger secondary hero items (badge, CTAs, floating skill tags, watermark)
      const heroItems = container.querySelectorAll("[data-hero-item]");
      if (heroItems.length > 0) {
        gsap.from(heroItems, {
          y: 16,
          opacity: 0,
          duration: 0.5,
          stagger: 0.06,
          delay: 0.04,
          ease: "power3.out",
          clearProps: "transform,opacity",
        });
      }

      // .ink-reveal gradient text sweeps on scroll (or immediately if above fold)
      const inkReveals = gsap.utils.toArray<HTMLElement>(".ink-reveal", container);
      inkReveals.forEach((el) => {
        const isLcp = el.hasAttribute("data-hero-lcp");
        gsap.fromTo(
          el,
          {
            backgroundPosition: "100% 50%",
            y: isLcp ? 0 : 12,
          },
          {
            backgroundPosition: "0% 50%",
            y: 0,
            duration: 0.85,
            ease: "power3.out",
            clearProps: "transform",
            scrollTrigger: {
              trigger: el,
              start: "top 90%",
              once: true,
              onEnter: () => el.classList.add("is-revealed"),
            },
          },
        );
      });

      // Bento card scroll reveals (clearProps preserves 3D TiltBentoCard hover transforms)
      const bentoCards = gsap.utils.toArray<HTMLElement>(
        "[data-bento-card]",
        container,
      );
      bentoCards.forEach((card, index) => {
        gsap.from(card, {
          y: 26,
          opacity: 0,
          duration: 0.6,
          delay: (index % 2) * 0.08,
          ease: "power3.out",
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: card,
            start: "top 88%",
            once: true,
          },
        });
      });

      // Experience timeline reveals
      const timelineItems = gsap.utils.toArray<HTMLElement>(
        "[data-timeline-item]",
        container,
      );
      timelineItems.forEach((item) => {
        gsap.from(item, {
          y: 20,
          opacity: 0,
          duration: 0.55,
          ease: "power2.out",
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: item,
            start: "top 90%",
            once: true,
          },
        });
      });

      // Generic section/step scroll reveals
      const revealItems = gsap.utils.toArray<HTMLElement>(
        "[data-reveal]",
        container,
      );
      revealItems.forEach((item) => {
        gsap.from(item, {
          y: 18,
          opacity: 0,
          duration: 0.5,
          ease: "power2.out",
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: item,
            start: "top 90%",
            once: true,
          },
        });
      });

      ScrollTrigger.refresh();
    });

    return () => {
      mm.revert();
    };
  }, []);

  return <div ref={containerRef}>{children}</div>;
}

export default HomeAnimations;
