"use client";

import { ImageOff } from "lucide-react";
import Image, { type ImageProps } from "next/image";
import { useState } from "react";

type ImageWithLoaderProps = ImageProps & {
  fallbackLabel?: string;
  wrapperClassName?: string;
};

/**
 * Renders a Next.js Image with a subtle loading shimmer and a clean fallback state if loading fails.
 */
export const ImageWithLoader = ({
  alt,
  className = "",
  fallbackLabel,
  wrapperClassName = "",
  onLoad,
  onError,
  ...props
}: ImageWithLoaderProps) => {
  const [status, setStatus] = useState<"loading" | "loaded" | "error">("loading");

  if (status === "error") {
    return (
      <div
        role="img"
        aria-label={alt || fallbackLabel || "Image unavailable"}
        className={`flex flex-col items-center justify-center gap-2 bg-[#f2f1ed] text-[#525252] w-full h-full ${wrapperClassName}`}
      >
        <ImageOff className="w-5 h-5 text-black/35" aria-hidden="true" />
        <span className="text-[11px] font-mono text-black/50 px-3 text-center truncate max-w-full">
          {fallbackLabel || alt || "Preview unavailable"}
        </span>
      </div>
    );
  }

  return (
    <>
      {status === "loading" && (
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[#f2f1ed] animate-pulse motion-reduce:animate-none"
        />
      )}
      <Image
        alt={alt}
        className={`${className} transition-opacity duration-300 ${
          status === "loaded" ? "opacity-100" : "opacity-0"
        }`}
        onLoad={(e) => {
          setStatus("loaded");
          onLoad?.(e);
        }}
        onError={(e) => {
          setStatus("error");
          onError?.(e);
        }}
        {...props}
      />
    </>
  );
};
