import { ArrowRight, ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { workData } from "@/data/work-data";
import { ImageWithLoader } from "../shared/image-with-loader";

const FEATURED_SLUGS = [
  "collegeease",
  "sm92",
  "aciesinternational",
  "goodfellowfarms",
];

function getDomain(url: string) {
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return url;
  }
}

export const V2RecentGrid = () => {
  const featured = FEATURED_SLUGS.map((slug) =>
    workData.find((w) => w.slug === slug)
  ).filter((w): w is (typeof workData)[number] => Boolean(w));

  return (
    <section
      id="v2-recent"
      aria-labelledby="v2-recent-heading"
      className="bg-[#f6f3ec] text-[#161513] py-20 md:py-28 px-5 md:px-10"
    >
      <div className="w-full max-w-[1520px] mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 md:mb-16">
          <div>
            <p className="v2-mono inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.14em] text-[#6f685c] mb-4">
              <span className="w-1.5 h-1.5 rounded-full bg-[#d9481c]" aria-hidden="true" />
              <span>Flagship Launches</span>
            </p>
            <h2
              id="v2-recent-heading"
              className="text-[clamp(2.4rem,5.2vw,4.6rem)] font-bold tracking-[-0.035em] leading-[1.0] text-[#161513]"
            >
              Built, launched,{" "}
              <em className="v2-serif italic font-normal text-[#d9481c]">live</em>.
            </h2>
          </div>
          <p className="max-w-sm text-sm sm:text-base text-[#4d483f] leading-relaxed">
            Four recent client builds across React SaaS dashboards and custom
            WordPress flagships.
          </p>
        </div>

        {/* Staggered 2x2 Browser-Chrome Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
          {featured.map((work, idx) => (
            <article
              key={work.slug}
              className={`v2-card-lift rounded-[24px] border border-[#e5dfd0] bg-[#fbf9f4] overflow-hidden flex flex-col ${
                idx % 2 === 1 ? "md:translate-y-8" : ""
              }`}
            >
              {/* Browser Chrome Header */}
              <div className="flex items-center justify-between gap-3 px-4 py-2.5 border-b border-[#e5dfd0] bg-[#efeadd]">
                <div className="flex items-center gap-1.5" aria-hidden="true">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#d9481c]/70" />
                  <span className="w-2.5 h-2.5 rounded-full bg-[#f4b740]/80" />
                  <span className="w-2.5 h-2.5 rounded-full bg-[#161513]/15" />
                </div>
                <span className="v2-mono text-[10px] tracking-[0.06em] text-[#6f685c] truncate">
                  {getDomain(work.website)}
                </span>
                <span className="v2-mono text-[10px] uppercase tracking-[0.08em] text-[#bd3a10]">
                  {work.category === "react" ? "App" : "CMS"}
                </span>
              </div>

              <Link
                href={`/works/${work.slug}`}
                className="relative block aspect-[16/10] overflow-hidden bg-[#efeadd]"
              >
                <ImageWithLoader
                  src={work.image}
                  alt={`${work.title} showcase preview`}
                  fallbackLabel={work.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover transition-transform duration-500 hover:scale-[1.03]"
                />
              </Link>

              <div className="p-6 sm:p-7 flex flex-col flex-1 justify-between gap-5">
                <div>
                  <span className="inline-block rounded-full bg-[#efeadd] px-3 py-1 v2-mono text-[10px] font-bold uppercase tracking-[0.1em] text-[#6f685c] mb-3">
                    {work.category === "react" ? "React & Next.js" : "Custom WordPress"}
                  </span>
                  <h3 className="text-2xl sm:text-[28px] font-bold tracking-[-0.025em] text-[#161513]">
                    {work.title}
                  </h3>
                  <p className="mt-2 text-sm text-[#4d483f] leading-relaxed">
                    {work.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-[#e5dfd0] flex flex-wrap items-center justify-between gap-3">
                  <Link
                    href={`/works/${work.slug}`}
                    className="group inline-flex items-center gap-1.5 text-sm font-semibold text-[#161513] hover:text-[#d9481c] transition-colors"
                  >
                    <span>Read the case study</span>
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </Link>
                  <a
                    href={work.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 v2-mono text-[11px] uppercase tracking-[0.08em] text-[#6f685c] hover:text-[#d9481c] transition-colors"
                  >
                    <span>Visit site</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
