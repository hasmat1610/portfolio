"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export const VersionSwitcher = () => {
  const pathname = usePathname();
  const isV2 = pathname?.startsWith("/v2");

  // Only show on landing pages (and keep subtle on case studies to jump to V2)
  const isCaseStudy = pathname?.startsWith("/works/");

  return (
    <div
      role="group"
      aria-label="Portfolio design version switcher"
      className={`no-print fixed z-[60] inline-flex items-center gap-1 p-1 rounded-full border border-black/15 bg-[#faf9f6]/92 backdrop-blur-md shadow-[0_12px_28px_-10px_rgba(0,0,0,0.22)] ${
        isV2
          ? "top-[22px] left-1/2 -translate-x-1/2"
          : "bottom-5 left-5"
      }`}
    >
      <Link
        href="/"
        aria-current={!isV2 && !isCaseStudy ? "page" : undefined}
        className={`px-3.5 py-1.5 rounded-full text-[11px] font-mono font-bold uppercase tracking-[0.06em] transition-all duration-200 ${
          !isV2
            ? "bg-[#0c0c0c] text-white"
            : "text-[#4d483f] hover:text-[#161513] hover:bg-[#efeadd]"
        }`}
      >
        V1
      </Link>
      <Link
        href="/v2"
        aria-current={isV2 ? "page" : undefined}
        className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-[11px] font-mono font-bold uppercase tracking-[0.06em] transition-all duration-200 ${
          isV2
            ? "bg-[#d9481c] text-white"
            : "text-[#4d483f] hover:text-[#161513] hover:bg-[#efeadd]"
        }`}
      >
        <span>V2</span>
        {isV2 && (
          <span
            className="w-1.5 h-1.5 rounded-full bg-[#f4b740]"
            aria-hidden="true"
          />
        )}
      </Link>
    </div>
  );
};
