import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import WhatsAppButton from './WhatsAppButton';

interface FinalCtaSectionProps {
  headline?: string;
  description?: string;
  primaryLabel?: string;
  primaryHref?: string;
  whatsappMessage?: string;
  locationKey?: string;
}

export default function FinalCtaSection({
  headline = "Let's Make Your Business Work Smarter.",
  description = "Tell us about your business and the challenges you want to solve. We'll help you identify a practical next step.",
  primaryLabel = 'Start a Conversation',
  primaryHref = '/get-a-quote',
  whatsappMessage,
  locationKey = 'final_cta',
}: FinalCtaSectionProps) {
  return (
    <section className="relative overflow-hidden bg-slate-900 py-20 text-white sm:py-24">
      <div className="bg-navy-grid pointer-events-none absolute inset-0 opacity-70" />
      <div className="relative mx-auto max-w-5xl px-4 text-center sm:px-6 lg:px-8">
        <p className="mb-3 text-xs font-semibold uppercase tracking-[0.16em] text-teal-300">
          Serving Businesses in Oman &amp; Beyond
        </p>
        <h2 className="mx-auto max-w-3xl text-3xl font-bold tracking-tight text-white sm:text-4xl">
          {headline}
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
          {description}
        </p>
        <div className="mt-9 flex flex-col items-center justify-center gap-3.5 sm:flex-row">
          <Link
            href={primaryHref}
            className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-blue-600 px-6 py-3.5 text-base font-semibold text-white shadow-sm transition-colors hover:bg-blue-500 sm:w-auto"
          >
            <span>{primaryLabel}</span>
            <ArrowRight className="h-4 w-4 rtl-flip" aria-hidden="true" />
          </Link>
          <WhatsAppButton
            label="Message on WhatsApp"
            variant="dark-outline"
            size="lg"
            message={whatsappMessage}
            location={locationKey}
            className="w-full sm:w-auto"
          />
        </div>
      </div>
    </section>
  );
}
