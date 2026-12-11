import Link from 'next/link';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import SiteShell from '@/components/layout/SiteShell';
import Breadcrumbs from '@/components/ui/Breadcrumbs';
import SectionHeading from '@/components/ui/SectionHeading';
import FinalCtaSection from '@/components/ui/FinalCtaSection';
import { PROCESS_STAGES } from '@/lib/data/process';
import { buildPageMetadata } from '@/lib/seo';

export const metadata = buildPageMetadata({
  title: 'Our Process — How VeBuild Delivers Digital Solutions',
  description:
    'Discover VeBuild’s four-stage approach—Discover, Plan, Build, and Support—designed to deliver clear, reliable digital solutions for SMEs in Oman.',
  path: '/our-process',
});

export default function OurProcessPage() {
  return (
    <SiteShell>
      <section className="border-b border-slate-200 bg-slate-50 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            items={[
              { name: 'Home', path: '/' },
              { name: 'Our Process', path: '/our-process' },
            ]}
          />
          <SectionHeading
            as="h1"
            eyebrow="Our Process"
            title="A Clear, Predictable Four-Stage Delivery Method."
            description="Business owners deserve visibility at every step. We keep engagements straightforward—from understanding the problem to testing thoroughly and supporting your team after launch."
          />
        </div>
      </section>

      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-5xl space-y-8 px-4 sm:px-6 lg:px-8">
          {PROCESS_STAGES.map((stage) => (
            <div
              key={stage.slug}
              className="grid grid-cols-1 gap-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-2xs sm:p-8 lg:grid-cols-12"
            >
              <div className="lg:col-span-4">
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-slate-900 font-mono text-sm font-bold text-white">
                  {stage.number}
                </span>
                <h2 className="mt-4 text-2xl font-bold text-slate-900">
                  {stage.title}
                </h2>
                <p className="mt-1.5 text-sm font-medium text-blue-700">
                  {stage.shortDescription}
                </p>
                <div className="mt-4 rounded-xl bg-teal-50/70 p-3.5 text-xs text-teal-900">
                  <span className="block font-semibold uppercase tracking-wider text-teal-700">
                    Key Deliverable
                  </span>
                  <span className="mt-1 block">{stage.clientOutput}</span>
                </div>
              </div>

              <div className="lg:col-span-8">
                <p className="text-base leading-relaxed text-slate-600">
                  {stage.detailedDescription}
                </p>
                <h3 className="mt-5 text-xs font-semibold uppercase tracking-[0.14em] text-slate-500">
                  What Happens in This Stage
                </h3>
                <ul className="mt-3 space-y-2.5">
                  {stage.whatHappens.map((step) => (
                    <li
                      key={step}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-700"
                    >
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-teal-700"
                        aria-hidden="true"
                      />
                      <span>{step}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}

          <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <h2 className="text-xl font-bold text-slate-900">
              What We Ask From Clients for a Smooth Launch
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              Strong digital projects are collaborative. Timely feedback at
              milestone reviews, accurate business details and pricing approvals,
              and clear points of contact help keep delivery fast and on schedule.
            </p>
            <div className="mt-5">
              <Link
                href="/pricing"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-700 hover:text-blue-800"
              >
                <span>Explore Engagement Models &amp; Packages</span>
                <ArrowRight className="h-4 w-4 rtl-flip" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <FinalCtaSection
        headline="Ready to Start With Stage 01 — Discover?"
        description="Tell us about your current setup and goals. We will outline a practical path forward without obligation."
        primaryLabel="Book a Discovery Conversation"
        primaryHref="/get-a-quote"
        locationKey="process_cta"
      />
    </SiteShell>
  );
}
