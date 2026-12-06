"use client";

import { usePathname, useRouter } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";

type Phase = "idle" | "cover" | "uncover";

function shouldTransitionHref(href: string, currentPath: string): boolean {
  if (
    !href ||
    href.startsWith("http://") ||
    href.startsWith("https://") ||
    href.startsWith("mailto:") ||
    href.startsWith("tel:") ||
    href.startsWith("#")
  ) {
    return false;
  }
  const [targetPath] = href.split("#");
  return targetPath !== "" && targetPath !== currentPath;
}

export const RouteTransition = ({ children }: { children: React.ReactNode }) => {
  const router = useRouter();
  const pathname = usePathname();
  const [phase, setPhase] = useState<Phase>("idle");
  const [covered, setCovered] = useState(false);
  const currentPathRef = useRef(pathname);
  const pendingHrefRef = useRef<string | null>(null);
  const timerRef = useRef<number | null>(null);

  currentPathRef.current = pathname;

  const startCover = useCallback(
    (href: string) => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        router.push(href);
        return;
      }
      pendingHrefRef.current = href;
      setCovered(false);
      setPhase("cover");
      requestAnimationFrame(() => {
        requestAnimationFrame(() => setCovered(true));
      });
      if (timerRef.current) window.clearTimeout(timerRef.current);
      timerRef.current = window.setTimeout(() => {
        const target = pendingHrefRef.current;
        if (target) router.push(target);
      }, 560);
    },
    [router]
  );

  // Uncover once pathname updates
  useEffect(() => {
    if (phase !== "cover" || !pendingHrefRef.current) return;
    const [targetPath] = pendingHrefRef.current.split("#");
    if (pathname === targetPath) {
      pendingHrefRef.current = null;
      setPhase("uncover");
      const id = window.setTimeout(() => {
        setPhase("idle");
        setCovered(false);
      }, 610);
      return () => window.clearTimeout(id);
    }
  }, [pathname, phase]);

  // Fallback cleanup on unmount
  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
    };
  }, []);

  // Intercept internal link clicks
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) {
        return;
      }
      const target = e.target as HTMLElement | null;
      if (target?.closest("button")) return;
      const anchor = target?.closest("a");
      if (
        !anchor ||
        (anchor.target && anchor.target !== "_self") ||
        anchor.hasAttribute("download") ||
        anchor.dataset.noTransition === "true"
      ) {
        return;
      }
      const href = anchor.getAttribute("href") ?? "";
      if (shouldTransitionHref(href, currentPathRef.current ?? "/")) {
        e.preventDefault();
        e.stopImmediatePropagation();
        startCover(href);
      }
    };

    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, [startCover]);

  return (
    <>
      {children}
      {phase !== "idle" && (
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-[8000] flex overflow-hidden"
        >
          {Array.from({ length: 4 }).map((_, i) => {
            const y =
              phase === "cover"
                ? covered
                  ? "0%"
                  : "-100%"
                : "100%";
            const delay = phase === "cover" ? (3 - i) * 50 : i * 50;

            return (
              <div
                key={i}
                className="h-full flex-1 bg-white"
                style={{
                  transform: `translateY(${y})`,
                  transitionProperty: "transform",
                  transitionDuration: "400ms",
                  transitionDelay: `${delay}ms`,
                  transitionTimingFunction: "cubic-bezier(0.7, 0, 0.3, 1)",
                }}
              />
            );
          })}
        </div>
      )}
    </>
  );
};
