import Link from 'next/link';
import { ArrowRight, QrCode, Gauge } from 'lucide-react';
import SiteShell from '@/components/layout/SiteShell';
import Breadcrumbs from '@/components/ui/Breadcrumbs';
import SectionHeading from '@/components/ui/SectionHeading';
import FinalCtaSection from '@/components/ui/FinalCtaSection';
import { buildPageMetadata } from '@/lib/seo';

export const metadata = buildPageMetadata({
  title: 'Free Utility Tools — QR Business Card Generator & Internet Speed Test',
  description:
    'Access VeBuild’s free web utility tools: a client-side vCard QR Business Card Generator and a real-time Internet Speed Test.',
  path: '/tools',
});

export default function ToolsHubPage() {
  return (
    <SiteShell>
      <section className="border-b border-slate-200 bg-slate-50 py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            items={[
              { name: 'Home', path: '/' },
              { name: 'Tools', path: '/tools' },
            ]}
          />
          <SectionHeading
            as="h1"
            eyebrow="VeBuild Free Utilities"
            title="Practical Web Tools Built by VeBuild."
            description="Alongside our client digital solutions, we maintain two free browser utilities for business professionals and teams."
          />
        </div>
      </section>

      <section className="bg-white py-16">
        <div className="mx-auto max-w-7xl grid grid-cols-1 gap-7 px-4 sm:px-6 md:grid-cols-2 lg:px-8">
          <div className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-7 shadow-2xs">
            <div>
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-slate-900 text-white">
                <QrCode className="h-5 w-5" aria-hidden="true" />
              </div>
              <h2 className="mt-5 text-2xl font-bold text-slate-900">
                QR Business Card Generator
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                Create instant vCard QR codes and export clean downloadable Dark
                or Minimal business card PNGs right in your browser—no sign-up
                or subscription required.
              </p>
            </div>
            <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-4">
              <Link
                href="/tools/qr-generator"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-700 hover:text-blue-800"
              >
                <span>Open QR Generator</span>
                <ArrowRight className="h-4 w-4 rtl-flip" aria-hidden="true" />
              </Link>
              <Link
                href="/work/qr-business-card-generator"
                className="text-xs font-medium text-slate-500 hover:text-slate-900"
              >
                Read Technical Overview
              </Link>
            </div>
          </div>

          <div className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-7 shadow-2xs">
            <div>
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-slate-900 text-white">
                <Gauge className="h-5 w-5" aria-hidden="true" />
              </div>
              <h2 className="mt-5 text-2xl font-bold text-slate-900">
                Internet Speed Test
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                Measure download throughput, upload bandwidth, ping latency, and
                connection jitter directly from your browser using VeBuild’s
                speed-test API endpoints.
              </p>
            </div>
            <div className="mt-6 border-t border-slate-100 pt-4">
              <Link
                href="/tools/speed-test"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-700 hover:text-blue-800"
              >
                <span>Open Speed Test</span>
                <ArrowRight className="h-4 w-4 rtl-flip" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <FinalCtaSection
        headline="Need a Custom Web Tool or Business Application?"
        description="We build tailored portals, ordering utilities, and workflow software designed specifically for your operations."
        primaryLabel="Discuss a Custom Build"
        primaryHref="/get-a-quote?service=technology-it"
        locationKey="tools_hub_cta"
      />
    </SiteShell>
  );
}
