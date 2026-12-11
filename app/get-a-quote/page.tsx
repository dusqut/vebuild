import { CheckCircle2, ShieldCheck, Clock } from 'lucide-react';
import SiteShell from '@/components/layout/SiteShell';
import Breadcrumbs from '@/components/ui/Breadcrumbs';
import QuoteForm from '@/components/forms/QuoteForm';
import WhatsAppButton from '@/components/ui/WhatsAppButton';
import { siteConfig } from '@/lib/config/site';
import { buildPageMetadata } from '@/lib/seo';

export const metadata = buildPageMetadata({
  title: 'Get a Quote — Request a Project Proposal',
  description:
    'Request a tailored project quote from VeBuild for business websites, e-commerce stores, workflow automation, digital marketing, or IT support in Oman.',
  path: '/get-a-quote',
  keywords: [
    'Get Website Quote Oman',
    'E-commerce Quote Muscat',
    'Business Automation Proposal Oman',
  ],
});

export default function GetAQuotePage() {
  return (
    <SiteShell>
      <section className="border-b border-slate-200 bg-slate-50 py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            items={[
              { name: 'Home', path: '/' },
              { name: 'Get a Quote', path: '/get-a-quote' },
            ]}
          />
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
            {/* Left Info & Trust Column */}
            <div className="lg:col-span-5">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-blue-700">
                Request a Proposal
              </p>
              <h1 className="mt-3 text-3xl font-bold leading-tight tracking-tight text-slate-900 sm:text-4xl">
                Tell Us About Your Business and Goals.
              </h1>
              <p className="mt-4 text-base leading-relaxed text-slate-600">
                Share a brief summary of what you need. We will review your
                requirements and follow up with practical recommendations and a
                clear scope—never high-pressure sales tactics.
              </p>

              <div className="mt-8 space-y-4 rounded-2xl border border-slate-200 bg-white p-6">
                <h2 className="text-sm font-bold text-slate-900">
                  What Happens After You Submit
                </h2>
                <ol className="space-y-3.5 text-sm text-slate-600">
                  <li className="flex items-start gap-3">
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-slate-900 text-xs font-bold text-white">
                      1
                    </span>
                    <span>
                      Your enquiry is logged immediately with a unique reference
                      number and routed directly to our technical lead.
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-slate-900 text-xs font-bold text-white">
                      2
                    </span>
                    <span>
                      We reach out via your preferred channel (WhatsApp, email,
                      or call) within one business day to clarify priorities.
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-slate-900 text-xs font-bold text-white">
                      3
                    </span>
                    <span>
                      You receive a transparent written scope, timeline, and
                      commercial breakdown including any third-party costs.
                    </span>
                  </li>
                </ol>
              </div>

              <div className="mt-6 space-y-3 rounded-2xl border border-slate-200 bg-slate-900 p-6 text-white">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-teal-300">
                  Prefer a Quick Chat First?
                </p>
                <p className="text-sm leading-relaxed text-slate-300">
                  Message us directly on WhatsApp ({siteConfig.contact.phoneDisplay})
                  if you would rather outline your idea in a brief conversation.
                </p>
                <div className="pt-1">
                  <WhatsAppButton
                    label="Message on WhatsApp"
                    variant="teal"
                    size="sm"
                    location="get_a_quote_sidebar"
                  />
                </div>
              </div>

              <div className="mt-6 flex flex-wrap gap-4 text-xs text-slate-600">
                <span className="inline-flex items-center gap-1.5">
                  <ShieldCheck className="h-4 w-4 text-teal-700" aria-hidden="true" />
                  Confidential enquiry handling
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="h-4 w-4 text-teal-700" aria-hidden="true" />
                  1-business-day typical response
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 text-teal-700" aria-hidden="true" />
                  No obligation proposal
                </span>
              </div>
            </div>

            {/* Right Quote Form */}
            <div className="lg:col-span-7">
              <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
                <h2 className="text-xl font-bold text-slate-900">
                  Project &amp; Service Enquiry Form
                </h2>
                <p className="mt-1.5 text-sm text-slate-600">
                  Fields marked with <span className="text-red-600">*</span> are
                  required so we can respond accurately.
                </p>
                <div className="mt-6">
                  <QuoteForm
                    sourcePage="/get-a-quote"
                    submitLabel="Request My Quote"
                    eventName="quote_submitted"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
