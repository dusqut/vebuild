import Link from 'next/link';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import SiteShell from '@/components/layout/SiteShell';
import Breadcrumbs from '@/components/ui/Breadcrumbs';
import SectionHeading from '@/components/ui/SectionHeading';
import FinalCtaSection from '@/components/ui/FinalCtaSection';
import { IndustryIcon } from '@/components/ui/DomainIcons';
import { INDUSTRIES } from '@/lib/data/industries';
import { buildPageMetadata } from '@/lib/seo';

export const metadata = buildPageMetadata({
  title: 'Industries We Serve in Oman & the GCC',
  description:
    'Discover how VeBuild delivers websites, e-commerce, business automation, and technical support for retail, hospitality, professional services, distribution, and SMEs in Oman.',
  path: '/industries',
  keywords: [
    'Digital Solutions for SMEs Oman',
    'Retail E-commerce Oman',
    'Hospitality Websites Oman',
    'B2B Wholesale Portal Oman',
  ],
});

export default function IndustriesPage() {
  return (
    <SiteShell>
      <section className="border-b border-slate-200 bg-slate-50 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            items={[
              { name: 'Home', path: '/' },
              { name: 'Industries', path: '/industries' },
            ]}
          />
          <SectionHeading
            as="h1"
            eyebrow="Industries We Serve"
            title="Digital Solutions Built Around Your Sector's Day-to-Day Realities."
            description="We focus on industries where better digital commerce, smoother enquiry workflows, and reliable software create immediate commercial impact for SMEs in Oman and across the GCC."
          />
        </div>
      </section>

      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl grid grid-cols-1 gap-7 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          {INDUSTRIES.map((industry) => (
            <article
              key={industry.slug}
              className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-7 shadow-2xs transition-all hover:border-blue-300 hover:shadow-md"
            >
              <div>
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-700">
                  <IndustryIcon icon={industry.icon} className="h-5 w-5" />
                </div>
                <h2 className="mt-5 text-2xl font-bold text-slate-900">
                  {industry.title}
                </h2>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                  {industry.intro}
                </p>

                <ul className="mt-5 space-y-2 border-t border-slate-100 pt-5">
                  {industry.practicalUseCases.map((useCase) => (
                    <li
                      key={useCase}
                      className="flex items-start gap-2.5 text-sm text-slate-700"
                    >
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-teal-700"
                        aria-hidden="true"
                      />
                      <span>{useCase}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-7 flex items-center justify-between border-t border-slate-100 pt-4">
                <Link
                  href={`/industries/${industry.slug}`}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-700 hover:text-blue-800"
                >
                  <span>Explore {industry.title} Solutions</span>
                  <ArrowRight className="h-4 w-4 rtl-flip" aria-hidden="true" />
                </Link>
                <Link
                  href="/get-a-quote"
                  className="text-xs font-semibold text-slate-500 hover:text-slate-900"
                >
                  Get a Quote
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      <FinalCtaSection
        headline="Have a Specific Industry Requirement?"
        description="Share your operating model and goals. We will recommend a practical digital solution scoped to your team and budget."
        primaryLabel="Discuss Your Business"
        primaryHref="/get-a-quote"
        locationKey="industries_overview_cta"
      />
    </SiteShell>
  );
}
