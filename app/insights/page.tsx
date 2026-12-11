import Link from 'next/link';
import { ArrowRight, Clock, Calendar } from 'lucide-react';
import SiteShell from '@/components/layout/SiteShell';
import Breadcrumbs from '@/components/ui/Breadcrumbs';
import SectionHeading from '@/components/ui/SectionHeading';
import FinalCtaSection from '@/components/ui/FinalCtaSection';
import { INSIGHT_ARTICLES } from '@/lib/data/insights';
import { buildPageMetadata } from '@/lib/seo';

export const metadata = buildPageMetadata({
  title: 'Insights & Practical Guides for SMEs in Oman',
  description:
    'Practical business guides on website development, e-commerce, WhatsApp ordering, business automation, and website maintenance for SMEs in Oman and the GCC.',
  path: '/insights',
  keywords: [
    'Website Development Oman Guide',
    'E-commerce Oman Insights',
    'Business Automation SMEs Oman',
    'Website Maintenance Checklist',
  ],
});

export default function InsightsPage() {
  return (
    <SiteShell>
      <section className="border-b border-slate-200 bg-slate-50 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            items={[
              { name: 'Home', path: '/' },
              { name: 'Insights', path: '/insights' },
            ]}
          />
          <SectionHeading
            as="h1"
            eyebrow="VeBuild Insights"
            title="Practical Digital Guides for Growing Businesses."
            description="Straightforward advice for business owners and managers in Oman—covering websites, digital commerce, workflow automation, and reliable technical maintenance without jargon."
          />
        </div>
      </section>

      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-7 md:grid-cols-2">
            {INSIGHT_ARTICLES.map((article) => (
              <article
                key={article.slug}
                className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-7 shadow-2xs transition-all hover:border-blue-300 hover:shadow-md"
              >
                <div>
                  <div className="flex flex-wrap items-center gap-3 text-xs">
                    <span className="rounded-full bg-blue-50 px-3 py-1 font-semibold text-blue-800">
                      {article.category}
                    </span>
                    <span className="inline-flex items-center gap-1 text-slate-500">
                      <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                      {new Date(article.publishedAt).toLocaleDateString('en-US', {
                        year: 'numeric',
                        month: 'short',
                        day: 'numeric',
                      })}
                    </span>
                    <span className="inline-flex items-center gap-1 text-slate-500">
                      <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                      {article.readTime}
                    </span>
                  </div>

                  <h2 className="mt-4 text-xl font-bold leading-snug text-slate-900">
                    <Link
                      href={`/insights/${article.slug}`}
                      className="hover:text-blue-700"
                    >
                      {article.title}
                    </Link>
                  </h2>

                  <p className="mt-3 text-sm leading-relaxed text-slate-600">
                    {article.excerpt}
                  </p>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-4">
                  <span className="text-xs font-medium text-slate-500">
                    By {article.author}
                  </span>
                  <Link
                    href={`/insights/${article.slug}`}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-700 hover:text-blue-800"
                  >
                    <span>Read Guide</span>
                    <ArrowRight className="h-4 w-4 rtl-flip" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <FinalCtaSection
        headline="Want Practical Advice for Your Own Website or Workflow?"
        description="Reach out with your specific situation and we will suggest sensible next steps."
        primaryLabel="Start a Conversation"
        primaryHref="/get-a-quote"
        locationKey="insights_cta"
      />
    </SiteShell>
  );
}
