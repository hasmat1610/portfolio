"use client";

import gsap from "gsap";
import { useEffect, useRef } from "react";

export default function Template({ children }: { children: React.ReactNode }) {
  const wrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        el,
        { opacity: 0, y: 12 },
        {
          opacity: 1,
          y: 0,
          duration: 0.45,
          ease: "power3.out",
          clearProps: "transform,opacity",
        }
      );
    }, wrapRef);

    return () => ctx.revert();
  }, []);

  return <div ref={wrapRef}>{children}</div>;
}
