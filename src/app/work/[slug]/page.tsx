import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight, CheckCircle2 } from "lucide-react";
import type { Metadata } from "next";
import { CASE_STUDIES } from "@/data/portfolio";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return CASE_STUDIES.map((study) => ({ slug: study.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const study = CASE_STUDIES.find((item) => item.slug === slug);
  if (!study) return { title: "Project Not Found" };
  return {
    title: `${study.title} — Case Study | Hasmat Patel`,
    description: study.summary,
  };
}

export default async function CaseStudyPage({ params }: Props) {
  const { slug } = await params;
  const index = CASE_STUDIES.findIndex((item) => item.slug === slug);
  if (index === -1) notFound();

  const study = CASE_STUDIES[index];
  const prevStudy = CASE_STUDIES[(index - 1 + CASE_STUDIES.length) % CASE_STUDIES.length];
  const nextStudy = CASE_STUDIES[(index + 1) % CASE_STUDIES.length];

  return (
    <article className="mx-auto max-w-[1040px] px-5 pt-10 pb-20 sm:px-8 sm:pt-14">
      <Link
        href="/#work"
        className="group inline-flex items-center gap-2 rounded-full text-sm font-semibold text-[var(--muted)] transition-colors hover:text-[var(--ink)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)]"
      >
        <ArrowLeft
          className="h-4 w-4 transition-transform duration-200 group-hover:-translate-x-0.5"
          aria-hidden="true"
        />
        <span>Back to Selected Work</span>
      </Link>

      <header className="mt-7">
        <div className="flex flex-wrap items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.12em] text-[var(--muted)]">
          <span>{study.category}</span>
          <span aria-hidden="true">&middot;</span>
          <span>{study.role}</span>
          <span className="rounded-full border border-[var(--border)] bg-[var(--surface)] px-2.5 py-0.5 text-[var(--ink)]">
            {study.outcomeBadge}
          </span>
        </div>

        <h1 className="mt-3 text-3xl font-semibold leading-[1.08] tracking-[-0.03em] text-[var(--ink)] sm:text-5xl">
          {study.title}
        </h1>

        <p className="mt-4 max-w-[65ch] text-base leading-[1.6] text-[var(--muted)] sm:text-lg">
          {study.summary}
        </p>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-y border-[var(--border)] py-4">
          <div className="flex flex-wrap items-center gap-2">
            {study.stack.map((tech) => (
              <span
                key={tech}
                className="rounded-full border border-[var(--border)] bg-[var(--surface)] px-3 py-1 text-xs font-medium text-[var(--ink)]"
              >
                {tech}
              </span>
            ))}
          </div>

          {study.liveUrl && (
            <a
              href={study.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-1.5 rounded-full bg-[var(--ink)] px-4 py-2 text-xs font-semibold text-[var(--bg)] transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
            >
              <span>Visit Live Project</span>
              <ArrowUpRight
                className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </a>
          )}
        </div>
      </header>

      <div className="relative mt-8 aspect-[16/9] w-full overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface-muted)]">
        <Image
          src={study.image}
          alt={`${study.title} interface preview`}
          fill
          priority
          sizes="(max-width: 1040px) 100vw, 1000px"
          className="object-cover object-top"
        />
      </div>

      {/* Context -> Decision -> Outcome */}
      <section aria-label="Case study breakdown" className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3">
        <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6">
          <h2 className="text-xs font-semibold uppercase tracking-[0.12em] text-[var(--muted)]">
            01 &middot; Context
          </h2>
          <p className="mt-3 text-[15px] leading-[1.6] text-[var(--ink)]">{study.context}</p>
        </div>

        <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6">
          <h2 className="text-xs font-semibold uppercase tracking-[0.12em] text-[var(--muted)]">
            02 &middot; Decision
          </h2>
          <p className="mt-3 text-[15px] leading-[1.6] text-[var(--ink)]">{study.decision}</p>
        </div>

        <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6">
          <h2 className="text-xs font-semibold uppercase tracking-[0.12em] text-[var(--muted)]">
            03 &middot; Outcome
          </h2>
          <p className="mt-3 text-[15px] leading-[1.6] text-[var(--ink)]">{study.outcome}</p>
        </div>
      </section>

      <section className="mt-6 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 sm:p-8">
        <h2 className="text-lg font-semibold tracking-[-0.02em] text-[var(--ink)]">
          Key Engineering Highlights
        </h2>
        <ul className="mt-5 grid grid-cols-1 gap-3.5 text-sm leading-[1.6] text-[var(--muted)] sm:grid-cols-2">
          {study.highlights.map((item) => (
            <li key={item} className="flex items-start gap-2.5">
              <CheckCircle2
                className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent)]"
                aria-hidden="true"
              />
              <span className="text-[var(--ink)]">{item}</span>
            </li>
          ))}
        </ul>
      </section>

      <nav
        aria-label="Case study pagination"
        className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-[var(--border)] pt-6"
      >
        <Link
          href={`/work/${prevStudy.slug}`}
          className="group inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface)] px-4 py-2 text-sm font-semibold text-[var(--ink)] transition-colors hover:border-[var(--ink)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
        >
          <ArrowLeft
            className="h-4 w-4 transition-transform duration-200 group-hover:-translate-x-0.5"
            aria-hidden="true"
          />
          <span>Prev: {prevStudy.title}</span>
        </Link>

        <Link
          href="/#work"
          className="text-sm font-semibold text-[var(--muted)] transition-colors hover:text-[var(--ink)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)]"
        >
          All Case Studies
        </Link>

        <Link
          href={`/work/${nextStudy.slug}`}
          className="group inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface)] px-4 py-2 text-sm font-semibold text-[var(--ink)] transition-colors hover:border-[var(--ink)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
        >
          <span>Next: {nextStudy.title}</span>
          <ArrowRight
            className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
            aria-hidden="true"
          />
        </Link>
      </nav>
    </article>
  );
}
