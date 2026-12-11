import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { ArrowLeft, ArrowRight, Calendar, CheckCircle2, Clock } from 'lucide-react';
import SiteShell from '@/components/layout/SiteShell';
import Breadcrumbs from '@/components/ui/Breadcrumbs';
import FinalCtaSection from '@/components/ui/FinalCtaSection';
import { INSIGHT_ARTICLES, getInsightBySlug } from '@/lib/data/insights';
import { getSolutionBySlug } from '@/lib/data/solutions';
import { siteConfig } from '@/lib/config/site';
import { buildPageMetadata } from '@/lib/seo';

export function generateStaticParams() {
  return INSIGHT_ARTICLES.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = getInsightBySlug(slug);
  if (!article) return {};
  return buildPageMetadata({
    title: article.title,
    description: article.excerpt,
    path: `/insights/${article.slug}`,
    keywords: article.keywords,
    type: 'article',
    publishedTime: article.publishedAt,
  });
}

export default async function InsightArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = getInsightBySlug(slug);
  if (!article) notFound();

  const relatedDivision = getSolutionBySlug(article.divisionSlug);
  const otherArticles = INSIGHT_ARTICLES.filter((a) => a.slug !== article.slug);

  const articleJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: article.title,
    description: article.excerpt,
    datePublished: article.publishedAt,
    author: {
      '@type': 'Person',
      name: article.author,
    },
    publisher: {
      '@id': `${siteConfig.brand.url}/#organization`,
    },
    mainEntityOfPage: `${siteConfig.brand.url}/insights/${article.slug}`,
  };

  return (
    <SiteShell>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />

      <article>
        {/* Header */}
        <header className="border-b border-slate-200 bg-slate-50 py-14 sm:py-16">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <Breadcrumbs
              items={[
                { name: 'Home', path: '/' },
                { name: 'Insights', path: '/insights' },
                { name: article.title, path: `/insights/${article.slug}` },
              ]}
            />

            <div className="flex flex-wrap items-center gap-3 text-xs">
              <span className="rounded-full bg-blue-50 px-3 py-1 font-semibold text-blue-800">
                {article.category}
              </span>
              <span className="inline-flex items-center gap-1 text-slate-600">
                <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                {new Date(article.publishedAt).toLocaleDateString('en-US', {
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric',
                })}
              </span>
              <span className="inline-flex items-center gap-1 text-slate-600">
                <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                {article.readTime}
              </span>
              <span className="text-slate-600">By {article.author}</span>
            </div>

            <h1 className="mt-5 text-3xl font-bold leading-tight tracking-tight text-slate-900 sm:text-4xl">
              {article.title}
            </h1>
            <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg">
              {article.excerpt}
            </p>
          </div>
        </header>

        {/* Body */}
        <div className="bg-white py-14 sm:py-16">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            {/* Key Takeaways */}
            <div className="mb-12 rounded-2xl border border-teal-200 bg-teal-50/50 p-6">
              <h2 className="text-sm font-bold uppercase tracking-[0.12em] text-teal-900">
                Key Takeaways
              </h2>
              <ul className="mt-3.5 space-y-2.5">
                {article.keyTakeaways.map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-800"
                  >
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-teal-700"
                      aria-hidden="true"
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Sections */}
            <div className="space-y-10">
              {article.sections.map((section) => (
                <section key={section.heading}>
                  <h2 className="text-2xl font-bold text-slate-900">
                    {section.heading}
                  </h2>
                  <div className="mt-4 space-y-4">
                    {section.paragraphs.map((p) => (
                      <p
                        key={p}
                        className="text-base leading-relaxed text-slate-700"
                      >
                        {p}
                      </p>
                    ))}
                  </div>
                  {section.bullets && section.bullets.length > 0 && (
                    <ul className="mt-5 space-y-2.5 rounded-xl border border-slate-200 bg-slate-50/70 p-5">
                      {section.bullets.map((bullet) => (
                        <li
                          key={bullet}
                          className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-700 sm:text-base"
                        >
                          <CheckCircle2
                            className="mt-1 h-4 w-4 shrink-0 text-blue-700"
                            aria-hidden="true"
                          />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </section>
              ))}
            </div>

            {/* Related Service Callout */}
            {relatedDivision && (
              <div className="mt-14 rounded-2xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-blue-700">
                  Related VeBuild Service Division
                </p>
                <h3 className="mt-2 text-xl font-bold text-slate-900">
                  {relatedDivision.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {relatedDivision.cardSummary}
                </p>
                <div className="mt-5 flex flex-wrap gap-3">
                  <Link
                    href={`/solutions/${relatedDivision.slug}`}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white hover:bg-blue-700"
                  >
                    <span>Explore {relatedDivision.shortTitle}</span>
                    <ArrowRight className="h-4 w-4 rtl-flip" aria-hidden="true" />
                  </Link>
                  <Link
                    href={`/get-a-quote?service=${relatedDivision.slug}`}
                    className="inline-flex items-center rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-800 hover:bg-slate-100"
                  >
                    Request a Quote
                  </Link>
                </div>
              </div>
            )}

            {/* Back & More Articles */}
            <div className="mt-12 border-t border-slate-200 pt-8">
              <Link
                href="/insights"
                className="inline-flex items-center gap-2 text-sm font-semibold text-slate-700 hover:text-blue-700"
              >
                <ArrowLeft className="h-4 w-4 rtl-flip" aria-hidden="true" />
                <span>Back to All Insights</span>
              </Link>

              <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
                {otherArticles.map((other) => (
                  <Link
                    key={other.slug}
                    href={`/insights/${other.slug}`}
                    className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 transition-colors hover:border-blue-300 hover:bg-white"
                  >
                    <p className="text-xs font-semibold text-blue-700">
                      {other.category}
                    </p>
                    <p className="mt-1.5 text-sm font-bold text-slate-900">
                      {other.title}
                    </p>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </article>

      <FinalCtaSection
        headline="Have Questions About Applying This in Your Business?"
        description="Share your current setup and goals. We will give you clear, practical advice tailored to your market."
        primaryLabel="Discuss Your Business"
        primaryHref={`/get-a-quote?service=${article.divisionSlug}`}
        locationKey={`insight_cta:${article.slug}`}
      />
    </SiteShell>
  );
}
