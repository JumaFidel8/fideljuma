import { useState } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, Check } from 'lucide-react';
import { INSIGHT_ARTICLES, PROFILE, RESEARCH_PAPERS } from '../data/portfolioData';

interface InsightsPageProps {
  selectedArticleSlug?: string | null;
  onSelectArticle: (slug: string | null) => void;
  onSelectCaseStudy: (slug: string) => void;
}

export function InsightsPage({
  selectedArticleSlug,
  onSelectArticle,
  onSelectCaseStudy,
}: InsightsPageProps) {
  const [fallbackSlug, setFallbackSlug] = useState<string | null>(null);
  const activeSlug = selectedArticleSlug !== undefined ? selectedArticleSlug : fallbackSlug;
  const activeArticle = activeSlug
    ? INSIGHT_ARTICLES.find((a) => a.slug === activeSlug) ?? null
    : null;

  const setSlug = (slug: string | null) => {
    setFallbackSlug(slug);
    onSelectArticle(slug);
  };

  if (activeArticle) {
    return (
      <div className="mx-auto max-w-3xl px-6 py-12 lg:px-8 lg:py-16 space-y-8">
        <button
          type="button"
          onClick={() => setSlug(null)}
          className="inline-flex items-center gap-2 text-sm font-medium text-[#3D444B] hover:text-[#5D8210] cursor-pointer"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to all insights</span>
        </button>

        <article className="space-y-8">
          <header className="space-y-4 border-b border-[#E2E5DC] pb-6">
            <div className="flex flex-wrap items-center gap-2 text-xs text-[#5F676F]">
              <span className="font-semibold text-[#A85E06]">{activeArticle.category}</span>
              <span aria-hidden="true">·</span>
              <span>{activeArticle.dateLabel}</span>
              <span aria-hidden="true">·</span>
              <span>{activeArticle.readTime}</span>
            </div>

            <h1 className="font-display text-3xl font-bold tracking-tight text-[#121619]">
              {activeArticle.title}
            </h1>

            <p className="text-base leading-relaxed text-[#3D444B]">{activeArticle.excerpt}</p>
          </header>

          <div className="space-y-5 text-base leading-[1.75] text-[#121619]">
            {activeArticle.body.map((paragraph, idx) => (
              <p key={idx} className="text-[#3D444B]">
                {paragraph}
              </p>
            ))}
          </div>

          <div className="rounded-xl border border-[#E2E5DC] bg-[#F3F5EE] p-6 space-y-3">
            <h2 className="text-xs font-semibold tracking-wide text-[#5D8210]">
              Practical Takeaways
            </h2>
            <ul className="space-y-2.5">
              {activeArticle.takeaways.map((point) => (
                <li key={point} className="flex items-start gap-2.5 text-sm text-[#121619]">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#5D8210]" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          {(activeArticle.relatedProjectSlug || activeArticle.relatedUrl) && (
            <div className="flex flex-wrap items-center gap-4 border-t border-[#E2E5DC] pt-6">
              {activeArticle.relatedProjectSlug && (
                <button
                  type="button"
                  onClick={() => onSelectCaseStudy(activeArticle.relatedProjectSlug!)}
                  className="inline-flex items-center gap-1.5 rounded-md bg-[#5D8210] px-4 py-2 text-xs font-semibold text-white hover:bg-[#4C6B0C] cursor-pointer"
                >
                  <span>View related case study</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              )}
              {activeArticle.relatedUrl && (
                <a
                  href={activeArticle.relatedUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[#121619] hover:text-[#A85E06]"
                >
                  <span>{activeArticle.relatedUrlLabel ?? 'Open external link'}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              )}
            </div>
          )}
        </article>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-6xl px-6 py-12 lg:px-8 lg:py-16 space-y-16">
      {/* Header */}
      <section className="max-w-3xl space-y-4">
        <p className="text-xs font-semibold tracking-wide text-[#A85E06]">
          06. Insights, Field Notes &amp; Research
        </p>
        <h1 className="font-display text-3xl font-bold tracking-tight text-[#121619] sm:text-4xl">
          Practical perspectives on systems, compliance, and institutional readiness.
        </h1>
        <p className="text-base leading-[1.7] text-[#3D444B]">
          Short notes grounded in day-to-day ICT operations, accounting workflows, NGO documentation,
          and published academic work in Kilifi County.
        </p>
      </section>

      {/* Articles List */}
      <section className="grid gap-6 md:grid-cols-2">
        {INSIGHT_ARTICLES.map((article) => (
          <article
            key={article.slug}
            className="flex flex-col justify-between rounded-xl border border-[#E2E5DC] bg-white p-6 sm:p-7 transition-colors hover:border-[#7BA623]"
          >
            <div className="space-y-3">
              <div className="flex flex-wrap items-center gap-2 text-xs text-[#5F676F]">
                <span className="font-mono font-semibold text-[#5D8210] tabular-nums">
                  {article.index}
                </span>
                <span aria-hidden="true">·</span>
                <span>{article.category}</span>
                <span aria-hidden="true">·</span>
                <span>{article.readTime}</span>
              </div>

              <h2 className="font-display text-xl font-bold tracking-tight text-[#C9760E]">
                {article.title}
              </h2>

              <p className="text-sm leading-relaxed text-[#3D444B]">{article.excerpt}</p>
            </div>

            <div className="mt-6 pt-3 border-t border-[#E2E5DC]">
              <button
                type="button"
                onClick={() => setSlug(article.slug)}
                className="inline-flex items-center gap-1.5 rounded-md bg-[#5D8210] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#4C6B0C] cursor-pointer"
              >
                <span>Read More</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </article>
        ))}
      </section>

      {/* Published Academia Papers */}
      <section className="space-y-6 border-t border-[#E2E5DC] pt-12">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div className="space-y-1">
            <p className="text-xs font-semibold tracking-wide text-[#A85E06]">
              Academic Publications
            </p>
            <h2 className="font-display text-2xl font-bold tracking-tight text-[#121619]">
              Published papers on Academia.edu
            </h2>
          </div>
          <a
            href={PROFILE.academiaUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-xs font-semibold text-[#5D8210] hover:underline"
          >
            <span>Open Academia profile</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>

        <div className="divide-y divide-[#E2E5DC] rounded-xl border border-[#E2E5DC] bg-white">
          {RESEARCH_PAPERS.map((paper) => (
            <div
              key={paper.index}
              className="flex flex-col gap-3 p-6 sm:flex-row sm:items-center sm:justify-between"
            >
              <div className="space-y-1 max-w-2xl">
                <p className="text-xs text-[#5F676F]">
                  <span className="font-mono font-semibold text-[#A85E06] tabular-nums">
                    {paper.index}
                  </span>{' '}
                  · {paper.publicationType}
                </p>
                <h3 className="font-display text-base font-semibold text-[#121619]">
                  {paper.title}
                </h3>
                <p className="text-xs text-[#3D444B]">{paper.highlights}</p>
              </div>
              <a
                href={paper.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-xs font-semibold text-[#5D8210] whitespace-nowrap shrink-0 hover:underline"
              >
                <span>Read on Academia</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
