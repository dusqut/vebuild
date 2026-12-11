import {
  CheckCircle2,
  MessageSquare,
  ShoppingCart,
  Workflow,
  ShieldCheck,
  BellRing,
} from 'lucide-react';

/**
 * Clean, executive architectural visual communicating digital commerce,
 * automated enquiry handling, and reliable operations—without decorative gimmicks
 * or fabricated client metrics.
 */
export default function HeroVisual() {
  return (
    <div
      className="relative mx-auto w-full max-w-xl"
      aria-label="Overview of VeBuild digital commerce, enquiry automation, and operational workflows"
    >
      {/* Main Architectural Operations Frame */}
      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xl shadow-slate-900/5">
        {/* Browser / Workspace Top Bar */}
        <div className="flex items-center justify-between border-b border-slate-200 bg-slate-50 px-4 py-3">
          <div className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-slate-300" />
            <span className="h-2.5 w-2.5 rounded-full bg-slate-300" />
            <span className="h-2.5 w-2.5 rounded-full bg-slate-300" />
          </div>
          <span className="rounded-md bg-white px-2.5 py-1 text-[11px] font-medium text-slate-600 ring-1 ring-slate-200">
            Smart Business Operations Stack
          </span>
          <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-teal-700">
            <span className="h-1.5 w-1.5 rounded-full bg-teal-600" />
            Connected
          </span>
        </div>

        {/* Content Body */}
        <div className="space-y-4 p-5 sm:p-6">
          {/* Layer 1: Digital Commerce Storefront */}
          <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4">
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-blue-700 text-white">
                  <ShoppingCart className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-slate-900">
                    Digital Commerce &amp; Web Presence
                  </p>
                  <p className="text-xs text-slate-600">
                    Mobile-first storefront, product catalogue &amp; payment checkout
                  </p>
                </div>
              </div>
              <span className="rounded-full bg-blue-50 px-2.5 py-0.5 text-[11px] font-semibold text-blue-700">
                Acquire
              </span>
            </div>

            <div className="mt-3.5 grid grid-cols-3 gap-2">
              <div className="rounded-lg border border-slate-200 bg-white px-3 py-2">
                <p className="text-[11px] text-slate-500">Discovery</p>
                <p className="mt-0.5 text-xs font-semibold text-slate-800">
                  Local SEO &amp; Maps
                </p>
              </div>
              <div className="rounded-lg border border-slate-200 bg-white px-3 py-2">
                <p className="text-[11px] text-slate-500">Ordering</p>
                <p className="mt-0.5 text-xs font-semibold text-slate-800">
                  Online + WhatsApp
                </p>
              </div>
              <div className="rounded-lg border border-slate-200 bg-white px-3 py-2">
                <p className="text-[11px] text-slate-500">Checkout</p>
                <p className="mt-0.5 text-xs font-semibold text-slate-800">
                  Gateway Ready
                </p>
              </div>
            </div>
          </div>

          {/* Flow Connector */}
          <div className="flex items-center justify-center">
            <div className="h-4 w-px bg-slate-300" />
          </div>

          {/* Layer 2: Automation & Enquiry Pipeline */}
          <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-xs">
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-teal-700 text-white">
                  <Workflow className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-slate-900">
                    Automated Enquiry &amp; CRM Workflow
                  </p>
                  <p className="text-xs text-slate-600">
                    Zero missed leads — instant logging, alerts &amp; follow-ups
                  </p>
                </div>
              </div>
              <span className="rounded-full bg-teal-50 px-2.5 py-0.5 text-[11px] font-semibold text-teal-800">
                Automate
              </span>
            </div>

            <div className="mt-3.5 space-y-2">
              <div className="flex items-center justify-between rounded-lg bg-slate-50 px-3 py-2 text-xs">
                <span className="inline-flex items-center gap-2 font-medium text-slate-700">
                  <CheckCircle2 className="h-3.5 w-3.5 text-teal-700" aria-hidden="true" />
                  Quote enquiry validated &amp; saved to CRM
                </span>
                <span className="font-mono text-[11px] text-slate-500">Step 1</span>
              </div>
              <div className="flex items-center justify-between rounded-lg bg-slate-50 px-3 py-2 text-xs">
                <span className="inline-flex items-center gap-2 font-medium text-slate-700">
                  <BellRing className="h-3.5 w-3.5 text-blue-700" aria-hidden="true" />
                  Email &amp; Telegram alert sent to owner
                </span>
                <span className="font-mono text-[11px] text-slate-500">Step 2</span>
              </div>
              <div className="flex items-center justify-between rounded-lg bg-slate-50 px-3 py-2 text-xs">
                <span className="inline-flex items-center gap-2 font-medium text-slate-700">
                  <MessageSquare className="h-3.5 w-3.5 text-teal-700" aria-hidden="true" />
                  Customer acknowledgement + WhatsApp handoff
                </span>
                <span className="font-mono text-[11px] text-slate-500">Step 3</span>
              </div>
            </div>
          </div>

          {/* Layer 3: Reliable Engineering & Support Footer Strip */}
          <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl bg-slate-900 px-4 py-3 text-xs text-slate-200">
            <span className="inline-flex items-center gap-2 font-medium text-white">
              <ShieldCheck className="h-4 w-4 text-teal-300" aria-hidden="true" />
              Managed Hosting, Security &amp; Ongoing Support
            </span>
            <span className="text-[11px] text-slate-400">
              Built for Oman &amp; GCC SMEs
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
