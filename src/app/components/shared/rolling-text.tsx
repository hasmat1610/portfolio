"use client";

type RollingTextProps = {
  text: string;
};

/**
 * Splits button/link label into staggered characters that roll upward on parent `.group` hover.
 */
export const RollingText = ({ text }: RollingTextProps) => {
  return (
    <>
      <span className="sr-only">{text}</span>
      <span
        className="relative inline-flex overflow-hidden leading-[1.15]"
        aria-hidden="true"
      >
        {text.split("").map((char, idx) => (
          <span
            key={`${idx}-${char}`}
            className="relative inline-block transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-full motion-reduce:transition-none motion-reduce:group-hover:translate-y-0"
            style={{ transitionDelay: `${idx * 18}ms` }}
          >
            <span className="inline-block whitespace-pre">{char}</span>
            <span className="absolute left-0 top-full inline-block whitespace-pre">
              {char}
            </span>
          </span>
        ))}
      </span>
    </>
  );
};
