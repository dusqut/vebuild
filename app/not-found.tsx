import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import SiteShell from '@/components/layout/SiteShell';

export default function NotFound() {
  return (
    <SiteShell>
      <section className="mx-auto max-w-3xl px-4 py-24 text-center sm:px-6 lg:py-32">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-blue-700">
          404 — Page Not Found
        </p>
        <h1 className="mt-3 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
          The page you are looking for has moved or does not exist.
        </h1>
        <p className="mt-4 text-base text-slate-600">
          Explore our core digital solutions, review our recent work, or get in
          touch directly to discuss your business requirements.
        </p>
        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-lg bg-slate-900 px-5 py-3 text-sm font-semibold text-white hover:bg-blue-700"
          >
            <span>Return to Homepage</span>
            <ArrowRight className="h-4 w-4 rtl-flip" aria-hidden="true" />
          </Link>
          <Link
            href="/solutions"
            className="inline-flex items-center rounded-lg border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-800 hover:bg-slate-50"
          >
            Explore Solutions
          </Link>
          <Link
            href="/get-a-quote"
            className="inline-flex items-center rounded-lg border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-800 hover:bg-slate-50"
          >
            Get a Quote
          </Link>
        </div>
      </section>
    </SiteShell>
  );
}
