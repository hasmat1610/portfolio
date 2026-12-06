"use client";

import Link from "next/link";
import { useEffect } from "react";
import { RollingText } from "./components/shared/rolling-text";

export default function ErrorPage({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <section className="min-h-[80dvh] bg-[#faf9f6] text-[#0c0c0c] pt-28 pb-20 flex items-center justify-center">
      <div className="w-full max-w-[1800px] mx-auto px-5 md:px-8 flex flex-col items-center text-center">
        <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-black/30 text-[10px] font-medium tracking-[0.06em] uppercase text-[#0c0c0c] mb-5">
          <span className="w-1.5 h-1.5 rounded-full bg-[#ff4d1c]" aria-hidden="true" />
          <span>Something went wrong</span>
        </span>

        <h1 className="text-4xl sm:text-5xl md:text-6xl font-semibold tracking-[-0.04em] leading-[1.02] text-[#0c0c0c]">
          Unexpected error.
        </h1>

        <p className="mt-4 max-w-md text-sm sm:text-base text-[#525252]">
          A client error interrupted this view. Try reloading the section or head back home.
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={reset}
            className="group inline-flex items-center gap-2 rounded-[6px] bg-[#0c0c0c] text-white px-5 py-2.5 text-sm font-medium hover:bg-[#ff4d1c] transition-colors cursor-pointer"
          >
            <RollingText text="Try Again" />
          </button>
          <Link
            href="/"
            className="group inline-flex items-center gap-2 rounded-[6px] border border-black/15 bg-[#f2f1ed] hover:bg-[#e7e5df] px-5 py-2.5 text-sm font-medium text-[#0c0c0c] transition-colors"
          >
            <RollingText text="Back to Home" />
          </Link>
        </div>
      </div>
    </section>
  );
}
