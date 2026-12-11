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
import ProjectVisual from '@/components/work/ProjectVisual';
import { SOLUTION_DIVISIONS, getSolutionBySlug } from '@/lib/data/solutions';
import { INDUSTRIES } from '@/lib/data/industries';
import { getCaseStudiesBySlugs } from '@/lib/data/projects';
import { siteConfig } from '@/lib/config/site';
import { buildPageMetadata, getFaqJsonLd } from '@/lib/seo';

export function generateStaticParams() {
  return SOLUTION_DIVISIONS.map((division) => ({ slug: division.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const division = getSolutionBySlug(slug);
  if (!division) return {};
  return buildPageMetadata({
    title: division.seo.title,
    description: division.seo.description,
    path: `/solutions/${division.slug}`,
    keywords: division.seo.keywords,
  });
}

export default async function SolutionDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const division = getSolutionBySlug(slug);
  if (!division) notFound();

  const relatedIndustries = INDUSTRIES.filter((ind) =>
    division.relevantIndustrySlugs.includes(ind.slug)
  );
  const relatedProjects = getCaseStudiesBySlugs(division.relatedProjectSlugs);
  const otherDivisions = SOLUTION_DIVISIONS.filter(
    (item) => item.slug !== division.slug
  );

  const serviceJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: division.title,
    description: division.seo.description,
    serviceType: division.title,
    areaServed: ['Oman', 'GCC'],
    provider: {
      '@id': `${siteConfig.brand.url}/#organization`,
    },
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: `${division.title} Services`,
      itemListElement: division.servicesIncluded.map((svc) => ({
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: svc.title,
          description: svc.description,
        },
      })),
    },
  };

  const faqJsonLd = getFaqJsonLd(division.faqs);

  return (
    <SiteShell>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-slate-200 bg-slate-900 py-16 text-white sm:py-20">
        <div className="bg-navy-grid pointer-events-none absolute inset-0 opacity-70" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            theme="dark"
            items={[
              { name: 'Home', path: '/' },
              { name: 'Solutions', path: '/solutions' },
              { name: division.title, path: `/solutions/${division.slug}` },
            ]}
          />

          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-8">
              <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3.5 py-1.5 text-xs font-semibold text-teal-200">
                <SolutionIcon icon={division.icon} className="h-4 w-4" />
                <span>
                  {division.title} · {division.badge}
                </span>
              </div>

              <h1 className="mt-5 text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl">
                {division.heroHeadline}
              </h1>

              <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
                {division.heroSubheadline}
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Link
                  href={`/get-a-quote?service=${division.slug}`}
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-6 py-3.5 text-base font-semibold text-white transition-colors hover:bg-blue-500"
                >
                  <span>Request a Quote</span>
                  <ArrowRight className="h-4 w-4 rtl-flip" aria-hidden="true" />
                </Link>
                <WhatsAppButton
                  label="Discuss on WhatsApp"
                  variant="dark-outline"
                  size="lg"
                  message={division.whatsappPrefill}
                  location={`solution_hero:${division.slug}`}
                />
              </div>
            </div>

            <div className="lg:col-span-4">
              <div className="rounded-2xl border border-white/15 bg-white/5 p-6 backdrop-blur-xs">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-teal-300">
                  Core Business Outcome
                </p>
                <p className="mt-3 text-base font-medium leading-relaxed text-white">
                  {division.primaryMessage}
                </p>
                <ul className="mt-5 space-y-2.5 border-t border-white/10 pt-4 text-sm text-slate-200">
                  {division.cardBenefits.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-teal-300"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Problems Addressed */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <SectionHeading
                eyebrow="Problems We Address"
                title="Why Businesses Come to Us for This Division."
                description={division.problemsIntro}
              />
            </div>
            <div className="space-y-3 lg:col-span-7">
              {division.problemsSolved.map((problem) => (
                <div
                  key={problem}
                  className="flex items-start gap-3.5 rounded-xl border border-slate-200 bg-slate-50/70 p-4"
                >
                  <AlertCircle
                    className="mt-0.5 h-5 w-5 shrink-0 text-amber-700"
                    aria-hidden="true"
                  />
                  <p className="text-sm leading-relaxed text-slate-700 sm:text-base">
                    {problem}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Services Included */}
      <section className="border-y border-slate-200 bg-slate-50 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Services Included"
            title={`What We Deliver Under ${division.title}.`}
            description="Every service can be delivered as a focused standalone project or combined into an integrated roadmap."
          />
          <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4">
            {division.servicesIncluded.map((service) => (
              <div
                key={service.title}
                className="rounded-2xl border border-slate-200 bg-white p-5 shadow-2xs"
              >
                <CheckCircle2
                  className="h-5 w-5 text-blue-700"
                  aria-hidden="true"
                />
                <h3 className="mt-3.5 text-base font-bold text-slate-900">
                  {service.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {service.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Expected Outcomes & Practical Use Cases */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <SectionHeading
                eyebrow="Benefits & Outcomes"
                title="Practical Value You Can Expect."
              />
              <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
                {division.outcomes.map((outcome) => (
                  <div
                    key={outcome.title}
                    className="rounded-xl border border-slate-200 bg-slate-50/70 p-5"
                  >
                    <h3 className="text-base font-bold text-slate-900">
                      {outcome.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">
                      {outcome.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-6">
              <SectionHeading
                eyebrow="Practical Scenarios"
                title="How SMEs Apply These Solutions."
              />
              <div className="mt-8 space-y-4">
                {division.useCases.map((useCase) => (
                  <div
                    key={useCase.sector}
                    className="rounded-xl border border-slate-200 bg-white p-5 shadow-2xs"
                  >
                    <p className="text-xs font-semibold uppercase tracking-[0.12em] text-teal-700">
                      {useCase.sector}
                    </p>
                    <p className="mt-2 text-sm leading-relaxed text-slate-700">
                      {useCase.scenario}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Relevant Industries */}
          <div className="mt-16 border-t border-slate-200 pt-12">
            <h2 className="text-xl font-bold text-slate-900">
              Relevant Industries
            </h2>
            <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {relatedIndustries.map((industry) => (
                <Link
                  key={industry.slug}
                  href={`/industries/${industry.slug}`}
                  className="group flex items-center gap-3 rounded-xl border border-slate-200 bg-slate-50/60 p-4 transition-colors hover:border-blue-300 hover:bg-white"
                >
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-blue-700">
                    <IndustryIcon icon={industry.icon} className="h-4 w-4" />
                  </div>
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-slate-900 group-hover:text-blue-700">
                      {industry.title}
                    </p>
                    <p className="text-xs text-slate-500">View industry guide</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Related Case Studies */}
      {relatedProjects.length > 0 && (
        <section className="border-t border-slate-200 bg-slate-50 py-16 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <SectionHeading
                eyebrow="Related Work"
                title="Selected Live Projects."
              />
              <Link
                href="/work"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-700 hover:text-blue-800"
              >
                <span>View all work</span>
                <ArrowRight className="h-4 w-4 rtl-flip" aria-hidden="true" />
              </Link>
            </div>
            <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-2">
              {relatedProjects.map((project) => (
                <article
                  key={project.slug}
                  className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xs"
                >
                  <ProjectVisual project={project} compact />
                  <div className="p-6">
                    <h3 className="text-lg font-bold text-slate-900">
                      {project.name}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">
                      {project.shortDescription}
                    </p>
                    <Link
                      href={`/work/${project.slug}`}
                      className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-blue-700 hover:text-blue-800"
                    >
                      <span>View Case Study</span>
                      <ArrowRight className="h-4 w-4 rtl-flip" aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* FAQs */}
      <section className="border-t border-slate-200 bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Frequently Asked Questions"
            title={`Common Questions About ${division.title}.`}
            align="center"
          />
          <div className="mt-10">
            <FaqAccordion items={division.faqs} />
          </div>
        </div>
      </section>

      {/* Explore Other Divisions */}
      <section className="border-t border-slate-200 bg-slate-50 py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-lg font-bold text-slate-900">
            Explore Our Other Service Divisions
          </h2>
          <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-3">
            {otherDivisions.map((other) => (
              <Link
                key={other.slug}
                href={`/solutions/${other.slug}`}
                className="group rounded-xl border border-slate-200 bg-white p-5 transition-colors hover:border-blue-300"
              >
                <p className="text-sm font-bold text-slate-900 group-hover:text-blue-700">
                  {other.title}
                </p>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                  {other.primaryMessage}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <FinalCtaSection
        headline={division.ctaHeadline}
        description={division.ctaDescription}
        primaryLabel="Request a Quote"
        primaryHref={`/get-a-quote?service=${division.slug}`}
        whatsappMessage={division.whatsappPrefill}
        locationKey={`solution_cta:${division.slug}`}
      />
    </SiteShell>
  );
}
