import Link from 'next/link';
import { ArrowRight, CheckCircle2, Info } from 'lucide-react';
import SiteShell from '@/components/layout/SiteShell';
import Breadcrumbs from '@/components/ui/Breadcrumbs';
import SectionHeading from '@/components/ui/SectionHeading';
import FaqAccordion from '@/components/ui/FaqAccordion';
import FinalCtaSection from '@/components/ui/FinalCtaSection';
import { PRICING_CONFIG, PRICING_PACKAGES } from '@/lib/data/pricing';
import { buildPageMetadata, getFaqJsonLd } from '@/lib/seo';

export const metadata = buildPageMetadata({
  title: 'Pricing & Engagement Packages',
  description:
    'Explore VeBuild’s project-based and monthly support packages for websites, online stores, workflow automation, digital marketing, and custom software in Oman.',
  path: '/pricing',
  keywords: [
    'Website Development Cost Oman',
    'E-commerce Packages Oman',
    'Website Maintenance Plans Oman',
    'Digital Agency Pricing Muscat',
  ],
});

const PRICING_FAQS = [
  {
    question: 'How do you price projects?',
    answer:
      'After a short discovery review of your requirements, we prepare a clear written proposal outlining deliverables, milestones, payment schedule, and any separate third-party costs—so you know the full commercial picture before committing.',
  },
  {
    question: 'Are hosting, domains, and third-party tools included in project fees?',
    answer:
      'No. Domains, cloud hosting, business email, payment gateway transaction fees, paid CRM or automation subscriptions, and ad budgets are separate third-party costs. We advise you on lean, cost-effective options and recommend keeping accounts under your own company ownership.',
  },
  {
    question: 'Can we start with one package and add features in phases?',
    answer:
      'Yes. Many SMEs start with a Business Website Starter or core Workflow Automation package, then add e-commerce, bilingual Arabic support, or ongoing maintenance as the business grows.',
  },
  {
    question: 'Can proposals be quoted in OMR or USD?',
    answer:
      'Yes. We prepare clear proposals in Omani Rials (OMR) or US Dollars (USD) depending on your preference.',
  },
];

export default function PricingPage() {
  const faqJsonLd = getFaqJsonLd(PRICING_FAQS);

  return (
    <SiteShell>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      <section className="border-b border-slate-200 bg-slate-50 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            items={[
              { name: 'Home', path: '/' },
              { name: 'Pricing & Packages', path: '/pricing' },
            ]}
          />
          <SectionHeading
            as="h1"
            eyebrow="Pricing & Engagement"
            title="Clear Packages Built Around Practical SME Budgets."
            description="Whether you need a one-time project build or ongoing monthly technical care, every engagement is scoped transparently with written deliverables and zero surprise lock-ins."
          />
        </div>
      </section>

      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Transparency Banner */}
          <div className="mb-10 flex items-start gap-3.5 rounded-2xl border border-blue-200 bg-blue-50/70 p-5 text-sm leading-relaxed text-slate-800">
            <Info className="mt-0.5 h-5 w-5 shrink-0 text-blue-700" aria-hidden="true" />
            <div>
              <p className="font-semibold text-slate-900">
                Transparent Scoping &amp; Separate Third-Party Costs
              </p>
              <p className="mt-1 text-slate-700">
                {PRICING_CONFIG.thirdPartyDisclaimer}
              </p>
            </div>
          </div>

          {/* Packages Grid */}
          <div className="grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
            {PRICING_PACKAGES.map((pkg) => (
              <div
                key={pkg.id}
                className={`flex flex-col justify-between rounded-2xl border p-7 ${
                  pkg.highlighted
                    ? 'border-blue-300 bg-white shadow-md ring-1 ring-blue-100'
                    : 'border-slate-200 bg-white shadow-2xs'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="font-semibold text-blue-700">
                      {pkg.categoryLabel}
                    </span>
                    <span className="rounded-md bg-slate-100 px-2.5 py-0.5 font-medium text-slate-700">
                      {pkg.billingModel}
                    </span>
                  </div>

                  <h2 className="mt-3 text-xl font-bold text-slate-900">
                    {pkg.name}
                  </h2>

                  <div className="mt-4 rounded-xl bg-slate-50 p-4">
                    <p className="text-base font-bold text-slate-900">
                      {pkg.startingPriceOMR ?? 'Tailored Proposal (OMR / USD)'}
                    </p>
                    <p className="mt-1 text-xs text-slate-600">
                      {pkg.startingPriceNote ??
                        `Indicative timeline: ${pkg.indicativeTimeline}`}
                    </p>
                  </div>

                  <p className="mt-4 text-sm leading-relaxed text-slate-600">
                    {pkg.summary}
                  </p>

                  <p className="mt-4 text-xs font-semibold text-slate-500">
                    IDEAL FOR
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-slate-700">
                    {pkg.idealFor}
                  </p>

                  <ul className="mt-5 space-y-2.5 border-t border-slate-100 pt-5">
                    {pkg.deliverables.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm text-slate-700"
                      >
                        <CheckCircle2
                          className="mt-0.5 h-4 w-4 shrink-0 text-teal-700"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-7 pt-4">
                  <Link
                    href={`/get-a-quote?service=${pkg.divisionSlug}&package=${encodeURIComponent(pkg.name)}`}
                    className={`inline-flex w-full items-center justify-center gap-2 rounded-lg px-5 py-3 text-sm font-semibold transition-colors ${
                      pkg.highlighted
                        ? 'bg-slate-900 text-white hover:bg-blue-700'
                        : 'border border-slate-300 bg-white text-slate-900 hover:border-slate-900 hover:bg-slate-900 hover:text-white'
                    }`}
                  >
                    <span>{pkg.ctaLabel}</span>
                    <ArrowRight className="h-4 w-4 rtl-flip" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing FAQs */}
      <section className="border-t border-slate-200 bg-slate-50 py-16 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Commercial Questions"
            title="Common Questions About Proposals & Billing."
            align="center"
          />
          <div className="mt-10">
            <FaqAccordion items={PRICING_FAQS} />
          </div>
        </div>
      </section>

      <FinalCtaSection
        headline="Need an Accurate Estimate for Your Business?"
        description="Share your scope and target timeline. We will prepare a clear, no-obligation breakdown tailored to your requirements."
        primaryLabel="Request Your Proposal"
        primaryHref="/get-a-quote"
        locationKey="pricing_cta"
      />
    </SiteShell>
  );
}
