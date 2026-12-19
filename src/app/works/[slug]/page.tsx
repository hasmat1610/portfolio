import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, Sparkles } from "lucide-react";
import { getCaseStudyBySlug, type CaseStudyVisual } from "@/data/case-studies";
import { workData } from "@/data/work-data";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return workData.map((work) => ({ slug: work.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const data = getCaseStudyBySlug(slug);
  if (!data) return {};

  const title = `${data.work.title} — Case Study | Hasmat Patel`;
  const description = data.study.subtitle;
  const ogImage = data.study.visuals.hero.image ?? data.work.image;

  return {
    title,
    description,
    alternates: {
      canonical: `/works/${slug}`,
    },
    openGraph: {
      type: "article",
      url: `https://hasmat.vercel.app/works/${slug}`,
      title,
      description,
      images: [
        {
          url: ogImage,
          alt: `${data.work.title} case study preview`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [ogImage],
    },
  };
}

function PromptPlaceholder({ visual }: { visual: CaseStudyVisual }) {
  const aspectClass =
    visual.aspect === "16/9"
      ? "aspect-[16/9]"
      : visual.aspect === "16/10"
        ? "aspect-[16/10]"
        : "aspect-[4/3]";

  if (visual.image) {
    return (
      <div
        className={`relative w-full ${aspectClass} overflow-hidden bg-[#eae8e3]`}
      >
        <Image
          src={visual.image}
          alt={visual.label}
          fill
          quality={95}
          sizes={
            visual.aspect === "4/3"
              ? "(max-width: 768px) 100vw, 50vw"
              : "(max-width: 1800px) 100vw, 1800px"
          }
          className="object-cover"
        />
      </div>
    );
  }

  return (
    <div
      className={`relative w-full ${aspectClass} bg-[#f2f1ed] border border-black/15 p-6 sm:p-8 flex flex-col justify-between`}
    >
      <div className="flex items-center justify-between gap-3">
        <span className="inline-flex items-center gap-2 px-2.5 py-1 border border-black/45 text-[10px] font-medium uppercase tracking-[0.06em] leading-none text-[#0c0c0c] bg-[#faf9f6]">
          <span className="w-1.5 h-1.5 rounded-full bg-[#ff4d1c]" aria-hidden="true" />
          <span>{visual.label}</span>
        </span>
        <span className="text-[10px] font-mono uppercase tracking-[0.06em] text-[#525252]">
          Placeholder · {visual.aspect}
        </span>
      </div>

      <div className="my-auto py-4 max-w-2xl">
        <div className="inline-flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-[0.08em] text-[#d9380b] mb-2">
          <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Image Generation Prompt</span>
        </div>
        <p className="text-xs sm:text-sm font-mono text-[#404040] leading-relaxed">
          &ldquo;{visual.prompt}&rdquo;
        </p>
      </div>

      <div className="text-[10px] font-mono uppercase tracking-[0.06em] text-[#737373]">
        ID: {visual.id}
      </div>
    </div>
  );
}

function EditorialSection({
  label,
  paragraphs,
}: {
  label: string;
  paragraphs: string[];
}) {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 py-12 md:py-16 border-t border-black/10">
      <div className="lg:col-span-4">
        <h2 className="lg:sticky lg:top-28 text-xl sm:text-2xl font-semibold tracking-[-0.03em] text-[#0c0c0c]">
          {label}
        </h2>
      </div>
      <div className="lg:col-span-8 flex flex-col gap-5 max-w-2xl">
        {paragraphs.map((text, idx) => (
          <p
            key={idx}
            className="text-base sm:text-[17px] text-[#404040] leading-relaxed"
          >
            {text}
          </p>
        ))}
      </div>
    </div>
  );
}

export default async function CaseStudyPage({ params }: PageProps) {
  const { slug } = await params;
  const data = getCaseStudyBySlug(slug);
  if (!data) notFound();

  const { work, study, moreWorks } = data;
  const categoryLabel =
    work.category === "react" ? "React & Next.js" : "WordPress";

  return (
    <article className="bg-[#faf9f6] text-[#0c0c0c] pt-28 pb-20 md:pt-36 md:pb-28">
      <div className="w-full px-5 md:px-8 max-w-[1800px] mx-auto">
        {/* Top Back Link */}
        <div className="mb-10 flex items-center justify-between gap-4">
          <Link
            href="/#works"
            className="inline-flex items-center gap-2 px-3 py-1.5 border border-black/20 bg-white text-xs font-medium text-[#0c0c0c] hover:border-[#0c0c0c] transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Back to Works</span>
          </Link>

          <Link
            href={work.website}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#0c0c0c] text-white text-xs font-medium hover:bg-[#ff4d1c] transition-colors"
          >
            <span>Open Live Site</span>
            <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
          </Link>
        </div>

        {/* Social-Point Style Hero Header */}
        <header className="pb-12 md:pb-16">
          <span className="inline-flex items-center gap-2 px-3 py-1 border border-black/45 text-[10px] font-medium uppercase tracking-[0.06em] leading-none text-[#0c0c0c] mb-5">
            <span className="w-1.5 h-1.5 rounded-full bg-[#ff4d1c]" aria-hidden="true" />
            <span>{categoryLabel}</span>
          </span>

          <h1 className="text-4xl sm:text-6xl md:text-[72px] font-semibold tracking-[-0.04em] leading-[1.0] text-[#0c0c0c]">
            {work.title}
          </h1>
          <p className="mt-4 text-lg sm:text-2xl text-[#737373] font-medium tracking-[-0.02em] max-w-3xl leading-snug">
            {study.subtitle}
          </p>

          {/* 4-Column Metadata Strip (Scope / Role / Client / Year) */}
          <dl className="mt-10 pt-6 border-t border-black/10 grid grid-cols-2 md:grid-cols-4 gap-6">
            <div>
              <dt className="text-[10px] font-mono uppercase tracking-[0.08em] text-[#737373]">
                Scope
              </dt>
              <dd className="mt-1.5 text-sm font-medium text-[#0c0c0c]">
                {study.scope}
              </dd>
            </div>
            <div>
              <dt className="text-[10px] font-mono uppercase tracking-[0.08em] text-[#737373]">
                Role
              </dt>
              <dd className="mt-1.5 text-sm font-medium text-[#0c0c0c]">
                {study.role}
              </dd>
            </div>
            <div>
              <dt className="text-[10px] font-mono uppercase tracking-[0.08em] text-[#737373]">
                Client
              </dt>
              <dd className="mt-1.5 text-sm font-medium text-[#0c0c0c]">
                {study.client}
              </dd>
            </div>
            <div>
              <dt className="text-[10px] font-mono uppercase tracking-[0.08em] text-[#737373]">
                Year
              </dt>
              <dd className="mt-1.5 text-sm font-medium text-[#0c0c0c]">
                {study.year}
              </dd>
            </div>
          </dl>
        </header>

        {/* Visual 01: Full-Width Hero */}
        <section className="pb-12 md:pb-16">
          <PromptPlaceholder visual={study.visuals.hero} />
        </section>

        {/* Overview */}
        <EditorialSection label="Overview" paragraphs={study.overview} />

        {/* Challenge */}
        <EditorialSection label="Challenge" paragraphs={study.challenge} />

        {/* Visuals 02 & 03: Two-Column Gallery */}
        <section className="pb-12 md:pb-16 grid grid-cols-1 md:grid-cols-2 gap-6">
          <PromptPlaceholder visual={study.visuals.gallery[0]} />
          <PromptPlaceholder visual={study.visuals.gallery[1]} />
        </section>

        {/* Approach */}
        <EditorialSection label="Approach" paragraphs={study.approach} />

        {/* Visual 04: Full Showcase */}
        <section className="pb-12 md:pb-16">
          <PromptPlaceholder visual={study.visuals.showcase} />
        </section>

        {/* Outcome + Metrics */}
        <EditorialSection label="Outcome" paragraphs={study.outcome} />

        <section className="pb-16 grid grid-cols-1 sm:grid-cols-3 gap-6">
          {study.outcomes.map((item) => (
            <div
              key={item.label}
              className="border border-black/10 bg-white p-6"
            >
              <span className="block text-3xl sm:text-4xl font-semibold tracking-[-0.03em] text-[#ff4d1c] leading-none">
                {item.metric}
              </span>
              <span className="mt-2 block text-xs sm:text-sm text-[#525252]">
                {item.label}
              </span>
            </div>
          ))}
        </section>

        {/* More Projects Grid */}
        <footer className="pt-14 border-t border-black/10">
          <div className="flex items-center justify-between gap-4 mb-8">
            <h2 className="text-2xl sm:text-3xl font-semibold tracking-[-0.03em] text-[#0c0c0c]">
              More projects
            </h2>
            <Link
              href="/#works"
              className="text-xs font-mono uppercase tracking-[0.06em] text-[#525252] hover:text-[#0c0c0c] transition-colors"
            >
              View All ({workData.length})
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {moreWorks.map((item) => (
              <Link
                key={item.slug}
                href={`/works/${item.slug}`}
                className="group border border-black/10 bg-white p-6 flex flex-col justify-between hover:border-[#0c0c0c] transition-colors"
              >
                <div>
                  <span className="text-[10px] font-mono uppercase tracking-[0.08em] text-[#737373]">
                    {item.category === "react" ? "React & Next.js" : "WordPress"}
                  </span>
                  <h3 className="mt-2 text-xl font-semibold tracking-[-0.02em] text-[#0c0c0c] group-hover:text-[#d9380b] transition-colors">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-xs sm:text-sm text-[#525252] line-clamp-2 leading-relaxed">
                    {item.description}
                  </p>
                </div>

                <div className="mt-5 pt-4 border-t border-black/10 flex items-center justify-between text-xs font-medium text-[#0c0c0c]">
                  <span>View Case Study</span>
                  <ArrowUpRight
                    className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </div>
              </Link>
            ))}
          </div>
        </footer>
      </div>
    </article>
  );
}
