import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { ArrowRight, CheckCircle2, AlertCircle } from 'lucide-react';
import SiteShell from '@/components/layout/SiteShell';
import Breadcrumbs from '@/components/ui/Breadcrumbs';
import SectionHeading from '@/components/ui/SectionHeading';
import FaqAccordion from '@/components/ui/FaqAccordion';
import FinalCtaSection from '@/components/ui/FinalCtaSection';
import WhatsAppButton from '@/components/ui/WhatsAppButton';
import { IndustryIcon, SolutionIcon } from '@/components/ui/DomainIcons';
import { INDUSTRIES, getIndustryBySlug } from '@/lib/data/industries';
import { SOLUTION_DIVISIONS } from '@/lib/data/solutions';
import { buildPageMetadata, getFaqJsonLd } from '@/lib/seo';

export function generateStaticParams() {
  return INDUSTRIES.map((industry) => ({ slug: industry.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const industry = getIndustryBySlug(slug);
  if (!industry) return {};
  return buildPageMetadata({
    title: industry.seo.title,
    description: industry.seo.description,
    path: `/industries/${industry.slug}`,
    keywords: industry.seo.keywords,
  });
}

export default async function IndustryDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const industry = getIndustryBySlug(slug);
  if (!industry) notFound();

  const recommendedDivisions = SOLUTION_DIVISIONS.filter((d) =>
    industry.recommendedDivisions.includes(d.slug)
  );
  const faqJsonLd = getFaqJsonLd(industry.faqs);

  return (
    <SiteShell>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      {/* Hero */}
      <section className="border-b border-slate-200 bg-slate-50 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            items={[
              { name: 'Home', path: '/' },
              { name: 'Industries', path: '/industries' },
              { name: industry.title, path: `/industries/${industry.slug}` },
            ]}
          />

          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-3.5 py-1.5 text-xs font-semibold text-blue-800">
              <IndustryIcon icon={industry.icon} className="h-4 w-4" />
              <span>Industry Focus · {industry.title}</span>
            </div>
            <h1 className="mt-5 text-3xl font-bold leading-tight tracking-tight text-slate-900 sm:text-4xl lg:text-5xl">
              {industry.headline}
            </h1>
            <p className="mt-5 text-base leading-relaxed text-slate-600 sm:text-lg">
              {industry.intro}
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                href={`/get-a-quote?service=${industry.recommendedDivisions[0]}`}
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-slate-900 px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-blue-700"
              >
                <span>Discuss Your Business</span>
                <ArrowRight className="h-4 w-4 rtl-flip" aria-hidden="true" />
              </Link>
              <WhatsAppButton
                label="Message on WhatsApp"
                variant="outline"
                size="md"
                message={`Hello VeBuild, I run a ${industry.title} business and would like to discuss digital solutions.`}
                location={`industry_hero:${industry.slug}`}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Common Sector Challenges */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <SectionHeading
                eyebrow="Sector Challenges"
                title={`Where ${industry.title} Teams Typically Lose Time or Sales.`}
              />
            </div>
            <div className="space-y-3 lg:col-span-7">
              {industry.challenges.map((challenge) => (
                <div
                  key={challenge}
                  className="flex items-start gap-3.5 rounded-xl border border-slate-200 bg-slate-50/70 p-4"
                >
                  <AlertCircle
                    className="mt-0.5 h-5 w-5 shrink-0 text-amber-700"
                    aria-hidden="true"
                  />
                  <p className="text-sm leading-relaxed text-slate-700 sm:text-base">
                    {challenge}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* How VeBuild Helps */}
      <section className="border-y border-slate-200 bg-slate-50 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="How We Help"
            title={`Practical Capabilities for ${industry.title}.`}
          />
          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
            {industry.howWeHelp.map((item) => (
              <div
                key={item.title}
                className="rounded-2xl border border-slate-200 bg-white p-6 shadow-2xs"
              >
                <CheckCircle2 className="h-5 w-5 text-teal-700" aria-hidden="true" />
                <h3 className="mt-3.5 text-lg font-bold text-slate-900">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {item.description}
                </p>
              </div>
            ))}
          </div>

          {/* Typical Use Cases */}
          <div className="mt-10 rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
            <h3 className="text-base font-bold text-slate-900">
              Common Engagement Examples
            </h3>
            <ul className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-3">
              {industry.practicalUseCases.map((uc) => (
                <li
                  key={uc}
                  className="rounded-xl bg-slate-50 p-4 text-sm leading-relaxed text-slate-700"
                >
                  {uc}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Recommended Service Divisions */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Recommended Service Divisions"
            title="Explore the Core Divisions Relevant to Your Sector."
          />
          <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3">
            {recommendedDivisions.map((division) => (
              <Link
                key={division.slug}
                href={`/solutions/${division.slug}`}
                className="group rounded-2xl border border-slate-200 bg-slate-50/70 p-6 transition-all hover:border-blue-300 hover:bg-white hover:shadow-sm"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-slate-900 text-white group-hover:bg-blue-700">
                  <SolutionIcon icon={division.icon} className="h-5 w-5" />
                </div>
                <h3 className="mt-4 text-lg font-bold text-slate-900 group-hover:text-blue-700">
                  {division.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {division.primaryMessage}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="border-t border-slate-200 bg-slate-50 py-16 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Industry FAQs"
            title={`Questions From ${industry.title} Owners.`}
            align="center"
          />
          <div className="mt-10">
            <FaqAccordion items={industry.faqs} />
          </div>
        </div>
      </section>

      <FinalCtaSection
        headline={`Ready to Modernise Your ${industry.title} Operations?`}
        description="Share your goals and challenges. We will help you map out a clear, practical next step."
        primaryLabel="Start a Conversation"
        primaryHref={`/get-a-quote?service=${industry.recommendedDivisions[0]}`}
        locationKey={`industry_cta:${industry.slug}`}
      />
    </SiteShell>
  );
}
