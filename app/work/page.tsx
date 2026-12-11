import SiteShell from '@/components/layout/SiteShell';
import Breadcrumbs from '@/components/ui/Breadcrumbs';
import SectionHeading from '@/components/ui/SectionHeading';
import FinalCtaSection from '@/components/ui/FinalCtaSection';
import WorkPortfolioClient from '@/components/work/WorkPortfolioClient';
import { getPublishedCaseStudies } from '@/lib/data/projects';
import { buildPageMetadata } from '@/lib/seo';

export const metadata = buildPageMetadata({
  title: 'Our Work & Case Studies',
  description:
    'Review VeBuild’s live web development projects and internal digital utilities—presented transparently with actual deliverables and technologies.',
  path: '/work',
  keywords: [
    'VeBuild Portfolio',
    'Web Development Case Studies Oman',
    'Next.js Projects',
    'Hospitality Websites',
  ],
});

export default function WorkPage() {
  const projects = getPublishedCaseStudies();

  return (
    <SiteShell>
      <section className="border-b border-slate-200 bg-slate-50 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            items={[
              { name: 'Home', path: '/' },
              { name: 'Our Work', path: '/work' },
            ]}
          />
          <SectionHeading
            as="h1"
            eyebrow="Our Work"
            title="Selected Live Projects & Practical Builds."
            description="Every entry below is a genuine live web project or an internal VeBuild product you can inspect directly. We clearly distinguish client work from internal utilities and avoid publishing inflated or unverified metrics."
          />
        </div>
      </section>

      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <WorkPortfolioClient projects={projects} />
        </div>
      </section>

      <FinalCtaSection
        headline="Want to Discuss a Similar Build for Your Business?"
        description="Tell us about your project goals and timeline. We will walk you through a realistic approach and scope."
        primaryLabel="Request a Quote"
        primaryHref="/get-a-quote"
        locationKey="work_cta"
      />
    </SiteShell>
  );
}
