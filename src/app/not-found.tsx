import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { RollingText } from "./components/shared/rolling-text";

export default function NotFound() {
  return (
    <section className="min-h-[80dvh] bg-[#faf9f6] text-[#0c0c0c] pt-28 pb-20 flex items-center justify-center">
      <div className="w-full max-w-[1800px] mx-auto px-5 md:px-8 flex flex-col items-center text-center">
        <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-black/30 text-[10px] font-medium tracking-[0.06em] uppercase text-[#0c0c0c] mb-5">
          <span className="w-1.5 h-1.5 rounded-full bg-[#ff4d1c]" aria-hidden="true" />
          <span>Error 404</span>
        </span>

        <h1 className="text-4xl sm:text-6xl md:text-7xl font-semibold tracking-[-0.04em] leading-[0.98] text-[#0c0c0c]">
          Page not found.{" "}
          <span className="block text-[#999999] mt-1">Let&apos;s get you back.</span>
        </h1>

        <p className="mt-5 max-w-md text-sm sm:text-base text-[#525252]">
          The page you&apos;re looking for doesn&apos;t exist or has been moved.
        </p>

        <Link
          href="/"
          className="group mt-8 inline-flex items-center gap-2 rounded-[6px] bg-[#0c0c0c] text-white px-5 py-2.5 text-sm font-medium hover:bg-[#ff4d1c] transition-colors"
        >
          <RollingText text="Back to Home" />
          <ArrowUpRight
            className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            aria-hidden="true"
          />
        </Link>
      </div>
    </section>
  );
}
