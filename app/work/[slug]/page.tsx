import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { ArrowLeft, ArrowRight, CheckCircle2, ExternalLink } from 'lucide-react';
import SiteShell from '@/components/layout/SiteShell';
import Breadcrumbs from '@/components/ui/Breadcrumbs';
import FinalCtaSection from '@/components/ui/FinalCtaSection';
import ProjectVisual from '@/components/work/ProjectVisual';
import {
  getCaseStudyBySlug,
  getPublishedCaseStudies,
} from '@/lib/data/projects';
import { SOLUTION_DIVISIONS } from '@/lib/data/solutions';
import { buildPageMetadata } from '@/lib/seo';

export function generateStaticParams() {
  return getPublishedCaseStudies().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getCaseStudyBySlug(slug);
  if (!project) return {};
  return buildPageMetadata({
    title: `${project.name} — Case Study`,
    description: project.shortDescription,
    path: `/work/${project.slug}`,
  });
}

export default async function CaseStudyDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getCaseStudyBySlug(slug);
  if (!project) notFound();

  const relatedDivisions = SOLUTION_DIVISIONS.filter((d) =>
    project.divisionSlugs.includes(d.slug)
  );
  const otherProjects = getPublishedCaseStudies().filter(
    (p) => p.slug !== project.slug
  );

  return (
    <SiteShell>
      {/* Header */}
      <section className="border-b border-slate-200 bg-slate-50 py-14 sm:py-16">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            items={[
              { name: 'Home', path: '/' },
              { name: 'Our Work', path: '/work' },
              { name: project.name, path: `/work/${project.slug}` },
            ]}
          />

          <div className="flex flex-wrap items-center gap-2 text-xs">
            <span className="rounded-full bg-slate-900 px-3 py-1 font-semibold text-white">
              {project.projectKind}
            </span>
            <span className="rounded-full bg-teal-50 px-3 py-1 font-semibold text-teal-800 ring-1 ring-teal-200">
              Status: {project.status}
            </span>
            <Link
              href={`/industries/${project.industrySlug}`}
              className="rounded-full bg-white px-3 py-1 font-medium text-slate-700 ring-1 ring-slate-200 hover:text-blue-700"
            >
              {project.industry}
            </Link>
          </div>

          <h1 className="mt-5 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl lg:text-5xl">
            {project.name}
          </h1>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-slate-600 sm:text-lg">
            {project.shortDescription}
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-700"
              >
                <span>{project.liveUrlLabel || 'Visit Live Project'}</span>
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
              </a>
            )}
            {project.internalRoute && (
              <Link
                href={project.internalRoute}
                className="inline-flex items-center gap-2 rounded-lg bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-700"
              >
                <span>{project.liveUrlLabel || 'Open Live Tool'}</span>
                <ArrowRight className="h-4 w-4 rtl-flip" aria-hidden="true" />
              </Link>
            )}
            <Link
              href={`/get-a-quote?service=${project.divisionSlugs[0] || 'digital-commerce'}`}
              className="inline-flex items-center rounded-lg border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-800 hover:bg-slate-100"
            >
              Request a Similar Solution
            </Link>
          </div>

          {/* Project Visual Showcase */}
          <div className="mt-10 overflow-hidden rounded-2xl border border-slate-200 shadow-lg">
            <ProjectVisual project={project} />
          </div>
        </div>
      </section>

      {/* Main Case Study Narrative */}
      <section className="bg-white py-16">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            {/* Left Narrative */}
            <div className="space-y-10 lg:col-span-8">
              <div>
                <h2 className="text-xl font-bold text-slate-900">
                  Project Background
                </h2>
                <p className="mt-3 text-base leading-relaxed text-slate-600">
                  {project.background}
                </p>
              </div>

              <div>
                <h2 className="text-xl font-bold text-slate-900">
                  Business Challenge
                </h2>
                <p className="mt-3 text-base leading-relaxed text-slate-600">
                  {project.challenge}
                </p>
              </div>

              <div>
                <h2 className="text-xl font-bold text-slate-900">
                  Solution &amp; Delivery
                </h2>
                <p className="mt-3 text-base leading-relaxed text-slate-600">
                  {project.solution}
                </p>
              </div>

              <div>
                <h2 className="text-xl font-bold text-slate-900">
                  Key Delivered Features
                </h2>
                <ul className="mt-4 space-y-3">
                  {project.keyFeatures.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-3 rounded-xl border border-slate-200 bg-slate-50/70 p-4 text-sm leading-relaxed text-slate-700"
                    >
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-teal-700"
                        aria-hidden="true"
                      />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {project.verifiedOutcomes.length > 0 && (
                <div className="rounded-2xl border border-teal-200 bg-teal-50/50 p-6">
                  <h2 className="text-lg font-bold text-slate-900">
                    Verified Delivery Outcomes
                  </h2>
                  <ul className="mt-3 space-y-2.5 text-sm text-slate-700">
                    {project.verifiedOutcomes.map((outcome) => (
                      <li key={outcome} className="flex items-start gap-2.5">
                        <CheckCircle2
                          className="mt-0.5 h-4 w-4 shrink-0 text-teal-700"
                          aria-hidden="true"
                        />
                        <span>{outcome}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            {/* Right Metadata Sidebar */}
            <aside className="space-y-6 lg:col-span-4">
              <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6">
                <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-500">
                  Project Overview
                </h3>
                <dl className="mt-4 space-y-4 text-sm">
                  <div>
                    <dt className="text-xs text-slate-500">Client / Type</dt>
                    <dd className="mt-0.5 font-semibold text-slate-900">
                      {project.clientOrType}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-slate-500">Industry</dt>
                    <dd className="mt-0.5 font-semibold text-slate-900">
                      {project.industry}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-slate-500">Status</dt>
                    <dd className="mt-0.5 font-semibold text-teal-800">
                      {project.status}
                    </dd>
                  </div>
                </dl>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-white p-6">
                <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-500">
                  Services Delivered
                </h3>
                <ul className="mt-3 space-y-2 text-sm text-slate-700">
                  {project.servicesDelivered.map((service) => (
                    <li key={service} className="flex items-start gap-2">
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-blue-700"
                        aria-hidden="true"
                      />
                      <span>{service}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-white p-6">
                <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-500">
                  Technologies Used
                </h3>
                <div className="mt-3 flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-medium text-slate-700"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-white p-6">
                <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-500">
                  Related Divisions
                </h3>
                <div className="mt-3 space-y-2">
                  {relatedDivisions.map((div) => (
                    <Link
                      key={div.slug}
                      href={`/solutions/${div.slug}`}
                      className="block rounded-lg border border-slate-100 bg-slate-50 px-3 py-2 text-sm font-semibold text-slate-800 hover:border-blue-300 hover:text-blue-700"
                    >
                      {div.title} &rarr;
                    </Link>
                  ))}
                </div>
              </div>
            </aside>
          </div>

          <div className="mt-14 border-t border-slate-200 pt-8">
            <Link
              href="/work"
              className="inline-flex items-center gap-2 text-sm font-semibold text-slate-700 hover:text-blue-700"
            >
              <ArrowLeft className="h-4 w-4 rtl-flip" aria-hidden="true" />
              <span>Back to All Work</span>
            </Link>

            {otherProjects.length > 0 && (
              <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
                {otherProjects.slice(0, 3).map((other) => (
                  <Link
                    key={other.slug}
                    href={`/work/${other.slug}`}
                    className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 transition-colors hover:border-blue-300 hover:bg-white"
                  >
                    <p className="text-xs font-medium text-slate-500">
                      {other.projectKind}
                    </p>
                    <p className="mt-1 text-sm font-bold text-slate-900">
                      {other.name}
                    </p>
                  </Link>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>

      <FinalCtaSection
        headline="Planning a Similar Digital Project?"
        description="Share your business requirements and we will outline a clear scope, timeline, and recommended technical approach."
        primaryLabel="Discuss Your Business"
        primaryHref={`/get-a-quote?service=${project.divisionSlugs[0] || 'digital-commerce'}`}
        locationKey={`case_study_cta:${project.slug}`}
      />
    </SiteShell>
  );
}
