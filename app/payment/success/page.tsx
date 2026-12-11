'use client';

import { useEffect } from 'react';
import Link from 'next/link';
import { CheckCircle2 } from 'lucide-react';
import SiteShell from '@/components/layout/SiteShell';
import { trackConversionEvent } from '@/lib/analytics';

export default function PaymentSuccessPage() {
  useEffect(() => {
    trackConversionEvent('contact_click', { location: 'payment_success' });
  }, []);

  return (
    <SiteShell>
      <section className="mx-auto max-w-2xl px-4 py-20 text-center sm:px-6">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-teal-50 text-teal-700">
          <CheckCircle2 className="h-8 w-8" aria-hidden="true" />
        </div>
        <h1 className="mt-5 text-3xl font-bold text-slate-900">
          Payment Confirmed
        </h1>
        <p className="mt-3 text-base leading-relaxed text-slate-600">
          Thank you. Your payment has been processed. A receipt will be sent to
          the email address provided, and we will follow up regarding your
          project milestone within one business day.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link
            href="/"
            className="rounded-lg bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-700"
          >
            Return to VeBuild
          </Link>
          <Link
            href="/contact"
            className="rounded-lg border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-800 hover:bg-slate-50"
          >
            Contact Us
          </Link>
        </div>
      </section>
    </SiteShell>
  );
}
