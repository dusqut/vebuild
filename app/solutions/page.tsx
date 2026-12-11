import Link from 'next/link';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import SiteShell from '@/components/layout/SiteShell';
import Breadcrumbs from '@/components/ui/Breadcrumbs';
import SectionHeading from '@/components/ui/SectionHeading';
import FinalCtaSection from '@/components/ui/FinalCtaSection';
import { SolutionIcon } from '@/components/ui/DomainIcons';
import { SOLUTION_DIVISIONS } from '@/lib/data/solutions';
import { buildPageMetadata } from '@/lib/seo';

export const metadata = buildPageMetadata({
  title: 'Digital Solutions for SMEs in Oman',
  description:
    'Explore VeBuild’s four core service divisions: Digital Commerce, Business Automation & AI, Digital Marketing & Content, and Technology & IT Solutions.',
  path: '/solutions',
  keywords: [
    'Digital Solutions for SMEs Oman',
    'Website Development Oman',
    'Business Automation Oman',
    'Digital Marketing Oman',
    'Custom Software Development Oman',
  ],
});

export default function SolutionsOverviewPage() {
  return (
    <SiteShell>
      {/* Hero */}
      <section className="border-b border-slate-200 bg-slate-50 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            items={[
              { name: 'Home', path: '/' },
              { name: 'Solutions', path: '/solutions' },
            ]}
          />
          <SectionHeading
            as="h1"
            eyebrow="Our Solutions"
            title="Four Practical Divisions Designed to Make Your Business Work Smarter."
            description="Every VeBuild engagement is structured around practical commercial outcomes—helping businesses in Oman and beyond win customers online, automate repetitive work, and operate on dependable technology."
          />
        </div>
      </section>

      {/* Four Divisions Breakdown */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl space-y-10 px-4 sm:px-6 lg:px-8">
          {SOLUTION_DIVISIONS.map((division) => (
            <div
              key={division.slug}
              className="grid grid-cols-1 gap-8 rounded-2xl border border-slate-200 bg-white p-6 shadow-2xs sm:p-8 lg:grid-cols-12 lg:p-10"
            >
              <div className="lg:col-span-5">
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-slate-900 text-white">
                    <SolutionIcon icon={division.icon} className="h-5 w-5" />
                  </div>
                  <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-800">
                    {division.badge}
                  </span>
                </div>

                <h2 className="mt-5 text-2xl font-bold text-slate-900 sm:text-3xl">
                  {division.title}
                </h2>
                <p className="mt-3 text-base font-medium text-slate-800">
                  {division.primaryMessage}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-slate-600">
                  {division.heroSubheadline}
                </p>

                <div className="mt-6 flex flex-wrap gap-3">
                  <Link
                    href={`/solutions/${division.slug}`}
                    className="inline-flex items-center gap-2 rounded-lg bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-700"
                  >
                    <span>Explore {division.shortTitle}</span>
                    <ArrowRight className="h-4 w-4 rtl-flip" aria-hidden="true" />
                  </Link>
                  <Link
                    href={`/get-a-quote?service=${division.slug}`}
                    className="inline-flex items-center rounded-lg border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-800 hover:bg-slate-50"
                  >
                    Request a Quote
                  </Link>
                </div>
              </div>

              <div className="border-t border-slate-100 pt-6 lg:col-span-7 lg:border-s lg:border-t-0 lg:ps-8 lg:pt-0">
                <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-500">
                  Services Included
                </h3>
                <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {division.servicesIncluded.map((service) => (
                    <div
                      key={service.title}
                      className="flex items-start gap-2.5 rounded-xl border border-slate-100 bg-slate-50/80 p-3.5"
                    >
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-teal-700"
                        aria-hidden="true"
                      />
                      <div>
                        <p className="text-sm font-semibold text-slate-900">
                          {service.title}
                        </p>
                        <p className="mt-0.5 text-xs leading-relaxed text-slate-600">
                          {service.description}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <FinalCtaSection
        headline="Not Sure Which Solution to Start With?"
        description="Tell us your primary business bottleneck—whether it is online sales, missed leads, or outdated systems—and we will recommend a practical starting scope."
        primaryLabel="Discuss Your Business"
        primaryHref="/get-a-quote"
        locationKey="solutions_overview_cta"
      />
    </SiteShell>
  );
}
