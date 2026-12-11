import Link from 'next/link';
import {
  ArrowRight,
  CheckCircle2,
  AlertTriangle,
  Globe2,
  ShieldCheck,
  Clock,
  Layers,
  MessageSquare,
} from 'lucide-react';
import SiteShell from '@/components/layout/SiteShell';
import HeroVisual from '@/components/home/HeroVisual';
import SectionHeading from '@/components/ui/SectionHeading';
import FinalCtaSection from '@/components/ui/FinalCtaSection';
import WhatsAppButton from '@/components/ui/WhatsAppButton';
import { IndustryIcon, SolutionIcon } from '@/components/ui/DomainIcons';
import ProjectVisual from '@/components/work/ProjectVisual';
import { buildPageMetadata } from '@/lib/seo';
import { siteConfig } from '@/lib/config/site';
import { SOLUTION_DIVISIONS } from '@/lib/data/solutions';
import { INDUSTRIES } from '@/lib/data/industries';
import { getFeaturedCaseStudies } from '@/lib/data/projects';
import { PROCESS_STAGES } from '@/lib/data/process';
import { PRICING_CONFIG, PRICING_PACKAGES } from '@/lib/data/pricing';
import { VERIFIED_TESTIMONIALS } from '@/lib/data/testimonials';

export const metadata = buildPageMetadata({
  title: 'Digital Solutions, Websites & Business Automation for SMEs in Oman',
  description:
    'VeBuild helps businesses in Oman and beyond attract customers, sell online, automate repetitive workflows, and manage technology reliably. Discuss your business today.',
  path: '/',
  keywords: [
    'Website Development Oman',
    'Web Design Muscat',
    'E-commerce Development Oman',
    'Business Automation Oman',
    'Website Maintenance Oman',
    'Custom Software Development Oman',
    'Digital Solutions for SMEs Oman',
  ],
});

const BUSINESS_CHALLENGES = [
  {
    title: 'Your business is difficult to find online.',
    detail:
      'Local buyers searching Google or Maps in Oman find competitors first—or cannot verify what you offer.',
  },
  {
    title: 'Your website does not generate enquiries or sales.',
    detail:
      'Outdated layouts, slow mobile loading, and unclear calls to action turn away ready-to-buy visitors.',
  },
  {
    title: 'Customer enquiries are being missed.',
    detail:
      'Messages scattered across WhatsApp, email, and social media lack tracking, reminders, and timely follow-up.',
  },
  {
    title: 'Your team spends too much time on repetitive tasks.',
    detail:
      'Manual quoting, copy-pasting order details, and answering identical questions drain productive hours every week.',
  },
  {
    title: 'Your business needs reliable technical support.',
    detail:
      'Broken forms, neglected security updates, or unresponsive freelancers leave critical business systems at risk.',
  },
];

const OPERATING_COMMITMENTS = [
  {
    icon: ShieldCheck,
    title: 'Practical Business Outcomes First',
    description:
      'We recommend websites, e-commerce tools, and automations that solve real operational bottlenecks—not decorative complexity.',
  },
  {
    icon: Layers,
    title: 'Transparent Scope & Cost Ownership',
    description:
      'Clear written deliverables, realistic timelines, and honest upfront disclosure of all third-party hosting, gateway, or subscription costs.',
  },
  {
    icon: Clock,
    title: 'Direct Founder-Led Accountability',
    description:
      'Work directly with technical leadership from discovery through delivery and ongoing support—without handoffs to anonymous layers.',
  },
  {
    icon: MessageSquare,
    title: 'Built for How Oman SMEs Communicate',
    description:
      'Mobile-first user journeys, WhatsApp-ready enquiry flows, and clean architecture prepared for future Arabic expansion.',
  },
];

export default function HomePage() {
  const featuredWork = getFeaturedCaseStudies();
  const verifiedTestimonials = VERIFIED_TESTIMONIALS.filter((t) => t.verified);

  return (
    <SiteShell>
      {/* SECTION 1: HERO */}
      <section className="relative overflow-hidden border-b border-slate-200 bg-slate-50/70">
        <div className="bg-subtle-grid pointer-events-none absolute inset-0 opacity-70" />
        <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-6">
              <div className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-3.5 py-1.5 text-xs font-semibold text-blue-800">
                <Globe2 className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{siteConfig.brand.regionStatement}</span>
              </div>

              <h1 className="mt-6 text-4xl font-bold leading-[1.12] tracking-tight text-slate-900 sm:text-5xl">
                Your Business Deserves More Than Just a Website.
              </h1>

              <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg">
                We help businesses attract customers, sell online and operate
                more efficiently through digital commerce, business automation
                and technology solutions.
              </p>

              <p className="mt-3 text-sm font-medium text-slate-800">
                {siteConfig.brand.tagline}{' '}
                <span className="font-normal text-slate-500">
                  {siteConfig.brand.supportingStatement}
                </span>
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
                <Link
                  href="/get-a-quote"
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-slate-900 px-6 py-3.5 text-base font-semibold text-white shadow-xs transition-colors hover:bg-blue-700"
                >
                  <span>Discuss Your Business</span>
                  <ArrowRight className="h-4 w-4 rtl-flip" aria-hidden="true" />
                </Link>
                <Link
                  href="/solutions"
                  className="inline-flex items-center justify-center rounded-lg border border-slate-300 bg-white px-6 py-3.5 text-base font-semibold text-slate-800 transition-colors hover:border-slate-400 hover:bg-slate-50"
                >
                  Explore Our Solutions
                </Link>
              </div>

              <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-slate-200/80 pt-5 text-xs font-medium text-slate-600">
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 text-teal-700" aria-hidden="true" />
                  Digital Commerce &amp; E-Commerce
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 text-teal-700" aria-hidden="true" />
                  Workflow Automation &amp; CRM
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 text-teal-700" aria-hidden="true" />
                  Ongoing Technical Support
                </span>
              </div>
            </div>

            <div className="lg:col-span-6">
              <HeroVisual />
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: BUSINESS CHALLENGES */}
      <section className="bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-5">
              <SectionHeading
                eyebrow="The Business Challenges We Solve"
                title="Practical Technology for Real Everyday Friction."
                description="Most growing SMEs do not need flashy tech experiments—they need clear visibility, dependable lead capture, smoother operations, and a partner who stays available after launch."
              />
              <div className="mt-8 rounded-2xl border border-slate-200 bg-slate-900 p-6 text-white">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-teal-300">
                  Your Practical Technology Partner
                </p>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-200">
                  VeBuild bridges the gap between web development, digital
                  ordering, process automation, and reliable technical
                  maintenance—so your business works smarter without managing
                  disconnected freelancers.
                </p>
                <div className="mt-5 flex flex-wrap items-center gap-3">
                  <Link
                    href="/get-a-quote"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-white underline-offset-4 hover:text-teal-300 hover:underline"
                  >
                    <span>Tell us what is slowing your team down</span>
                    <ArrowRight className="h-4 w-4 rtl-flip" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </div>

            <div className="space-y-3.5 lg:col-span-7">
              {BUSINESS_CHALLENGES.map((challenge) => (
                <div
                  key={challenge.title}
                  className="flex items-start gap-4 rounded-xl border border-slate-200 bg-slate-50/70 p-5 transition-colors hover:border-slate-300 hover:bg-white"
                >
                  <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-amber-50 text-amber-700 ring-1 ring-amber-200/80">
                    <AlertTriangle className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="text-base font-semibold text-slate-900">
                      {challenge.title}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-slate-600">
                      {challenge.detail}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: OUR SOLUTIONS */}
      <section className="border-y border-slate-200 bg-slate-50 py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHeading
              eyebrow="Our Solutions"
              title="Four Focused Service Divisions Built for SME Growth."
              description="From establishing your online store to automating enquiry follow-ups and maintaining core software, every division focuses on measurable business utility."
            />
            <Link
              href="/solutions"
              className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-blue-700 hover:text-blue-800"
            >
              <span>Compare all solutions</span>
              <ArrowRight className="h-4 w-4 rtl-flip" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
            {SOLUTION_DIVISIONS.map((division) => (
              <div
                key={division.slug}
                className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-7 shadow-2xs transition-all hover:border-blue-300 hover:shadow-md"
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-slate-900 text-white transition-colors group-hover:bg-blue-700">
                      <SolutionIcon icon={division.icon} className="h-5 w-5" />
                    </div>
                    <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-700">
                      {division.badge}
                    </span>
                  </div>

                  <h3 className="mt-5 text-xl font-bold text-slate-900">
                    {division.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                    {division.cardSummary}
                  </p>

                  <ul className="mt-5 space-y-2.5 border-t border-slate-100 pt-5">
                    {division.cardBenefits.map((benefit) => (
                      <li
                        key={benefit}
                        className="flex items-start gap-2.5 text-sm text-slate-700"
                      >
                        <CheckCircle2
                          className="mt-0.5 h-4 w-4 shrink-0 text-teal-700"
                          aria-hidden="true"
                        />
                        <span>{benefit}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-7 flex items-center justify-between border-t border-slate-100 pt-4">
                  <Link
                    href={`/solutions/${division.slug}`}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-700 transition-colors hover:text-blue-800"
                  >
                    <span>Explore {division.shortTitle}</span>
                    <ArrowRight className="h-4 w-4 rtl-flip" aria-hidden="true" />
                  </Link>
                  <Link
                    href={`/get-a-quote?service=${division.slug}`}
                    className="text-xs font-semibold text-slate-500 hover:text-slate-900"
                  >
                    Request Quote
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 4: INDUSTRIES WE SERVE */}
      <section className="bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHeading
              eyebrow="Industries We Serve"
              title="Tailored to How Local Businesses Actually Operate."
              description="Different industries face different customer expectations and workflow hurdles. Explore how we adapt digital commerce, automation, and support to your sector."
            />
            <Link
              href="/industries"
              className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-blue-700 hover:text-blue-800"
            >
              <span>All industries</span>
              <ArrowRight className="h-4 w-4 rtl-flip" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {INDUSTRIES.map((industry) => (
              <Link
                key={industry.slug}
                href={`/industries/${industry.slug}`}
                className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 transition-all hover:border-blue-300 hover:bg-slate-50/50 hover:shadow-sm"
              >
                <div>
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-50 text-blue-700 transition-colors group-hover:bg-blue-700 group-hover:text-white">
                    <IndustryIcon icon={industry.icon} className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 text-lg font-bold text-slate-900 group-hover:text-blue-700">
                    {industry.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {industry.shortSummary}
                  </p>
                </div>

                <span className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-slate-700 group-hover:text-blue-700">
                  <span>See industry solutions</span>
                  <ArrowRight className="h-3.5 w-3.5 rtl-flip" aria-hidden="true" />
                </span>
              </Link>
            ))}

            {/* 6th Card: Custom Sector Prompt */}
            <div className="flex flex-col justify-between rounded-2xl border border-dashed border-slate-300 bg-slate-50 p-6">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-teal-700">
                  Other Sectors
                </p>
                <h3 className="mt-3 text-lg font-bold text-slate-900">
                  Operate in a specialised sector?
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  Tell us how your customers enquire or buy. Our architecture
                  adapts cleanly to clinics, contractors, education centres, and
                  regional B2B companies.
                </p>
              </div>
              <div className="mt-5">
                <Link
                  href="/get-a-quote"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-700 hover:text-blue-800"
                >
                  <span>Discuss your requirements</span>
                  <ArrowRight className="h-4 w-4 rtl-flip" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 5: FEATURED WORK */}
      <section className="border-y border-slate-200 bg-slate-50 py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHeading
              eyebrow="Featured Work"
              title="Real Live Projects and Practical Digital Builds."
              description="We only publish genuine live projects and clearly labelled internal utilities—with transparent scope details and zero fabricated statistics."
            />
            <Link
              href="/work"
              className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-blue-700 hover:text-blue-800"
            >
              <span>View all work</span>
              <ArrowRight className="h-4 w-4 rtl-flip" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-7 lg:grid-cols-2">
            {featuredWork.map((project) => (
              <article
                key={project.slug}
                className="flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xs transition-shadow hover:shadow-md"
              >
                <ProjectVisual project={project} compact />
                <div className="flex flex-1 flex-col p-6">
                  <div className="flex flex-wrap items-center gap-2 text-xs">
                    <span className="rounded-md bg-slate-100 px-2.5 py-1 font-medium text-slate-700">
                      {project.industry}
                    </span>
                    <span className="rounded-md bg-teal-50 px-2.5 py-1 font-medium text-teal-800">
                      {project.projectKind}
                    </span>
                  </div>
                  <h3 className="mt-3.5 text-xl font-bold text-slate-900">
                    <Link
                      href={`/work/${project.slug}`}
                      className="hover:text-blue-700"
                    >
                      {project.name}
                    </Link>
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {project.shortDescription}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-slate-200 bg-slate-50 px-2.5 py-0.5 text-xs font-medium text-slate-600"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                  <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-4">
                    <Link
                      href={`/work/${project.slug}`}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-700 hover:text-blue-800"
                    >
                      <span>Read Case Study</span>
                      <ArrowRight className="h-4 w-4 rtl-flip" aria-hidden="true" />
                    </Link>
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xs font-medium text-slate-500 hover:text-slate-900"
                      >
                        Visit Live Site &rarr;
                      </a>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 6: OUR PROCESS */}
      <section className="bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHeading
              eyebrow="Our Process"
              title="Four Clear Stages From First Conversation to Ongoing Support."
              description="No opaque technical jargon or surprise scope drift—every engagement follows a structured, business-first workflow."
            />
            <Link
              href="/our-process"
              className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-blue-700 hover:text-blue-800"
            >
              <span>See detailed process</span>
              <ArrowRight className="h-4 w-4 rtl-flip" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {PROCESS_STAGES.map((stage) => (
              <div
                key={stage.slug}
                className="relative rounded-2xl border border-slate-200 bg-slate-50/70 p-6"
              >
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-slate-900 font-mono text-sm font-bold text-white">
                  {stage.number}
                </span>
                <h3 className="mt-5 text-lg font-bold text-slate-900">
                  {stage.title}
                </h3>
                <p className="mt-2 text-sm font-medium text-slate-800">
                  {stage.shortDescription}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {stage.detailedDescription}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 7: PRICING / ENGAGEMENT */}
      <section className="border-y border-slate-200 bg-slate-50 py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHeading
              eyebrow="Engagement & Packages"
              title="Flexible Project Delivery & Ongoing Support Packages."
              description="Choose a focused project scope or pair delivery with ongoing monthly maintenance. Every quote is scoped transparently to your exact business needs."
            />
            <Link
              href="/pricing"
              className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-blue-700 hover:text-blue-800"
            >
              <span>View full package details</span>
              <ArrowRight className="h-4 w-4 rtl-flip" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {PRICING_PACKAGES.map((pkg) => (
              <div
                key={pkg.id}
                className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-2xs"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="font-semibold text-blue-700">
                      {pkg.categoryLabel}
                    </span>
                    <span className="rounded-md bg-slate-100 px-2.5 py-0.5 font-medium text-slate-700">
                      {pkg.billingModel}
                    </span>
                  </div>
                  <h3 className="mt-3 text-lg font-bold text-slate-900">
                    {pkg.name}
                  </h3>
                  <div className="mt-3 border-y border-slate-100 py-3">
                    <p className="text-sm font-semibold text-slate-900">
                      {pkg.startingPriceOMR ?? 'Scoped Proposal (OMR / USD)'}
                    </p>
                    <p className="mt-0.5 text-xs text-slate-500">
                      Typical timeline: {pkg.indicativeTimeline}
                    </p>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600">
                    {pkg.summary}
                  </p>
                  <ul className="mt-4 space-y-2">
                    {pkg.deliverables.slice(0, 3).map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2 text-xs leading-relaxed text-slate-700"
                      >
                        <CheckCircle2
                          className="mt-0.5 h-3.5 w-3.5 shrink-0 text-teal-700"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 pt-4">
                  <Link
                    href={`/get-a-quote?service=${pkg.divisionSlug}&package=${encodeURIComponent(pkg.name)}`}
                    className="inline-flex w-full items-center justify-center gap-1.5 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-900 transition-colors hover:border-slate-900 hover:bg-slate-900 hover:text-white"
                  >
                    <span>{pkg.ctaLabel}</span>
                    <ArrowRight className="h-3.5 w-3.5 rtl-flip" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            ))}
          </div>

          <p className="mt-8 rounded-xl border border-slate-200 bg-white p-4 text-xs leading-relaxed text-slate-600">
            <strong className="font-semibold text-slate-800">
              Commercial Transparency Note:
            </strong>{' '}
            {PRICING_CONFIG.thirdPartyDisclaimer}
          </p>
        </div>
      </section>

      {/* SECTION 8: TESTIMONIALS / CLIENT TRUST COMMITMENTS */}
      <section className="bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {verifiedTestimonials.length > 0 ? (
            <>
              <SectionHeading
                eyebrow="Client Feedback"
                title="What Our Clients Say About Working With VeBuild."
                align="center"
              />
              <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
                {verifiedTestimonials.map((item) => (
                  <blockquote
                    key={item.id}
                    className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-slate-50/70 p-6"
                  >
                    <p className="text-sm leading-relaxed text-slate-700">
                      &ldquo;{item.quote}&rdquo;
                    </p>
                    <footer className="mt-5 border-t border-slate-200 pt-4">
                      <p className="text-sm font-semibold text-slate-900">
                        {item.authorName}
                      </p>
                      <p className="text-xs text-slate-600">
                        {item.role}, {item.company}
                        {item.location ? ` · ${item.location}` : ''}
                      </p>
                    </footer>
                  </blockquote>
                ))}
              </div>
            </>
          ) : (
            <>
              <SectionHeading
                eyebrow="How We Earn Trust"
                title="Built on Practical Delivery, Not Inflated Claims."
                description="We prefer letting live work, transparent proposals, and direct accountability speak for us rather than publishing unverified ratings or empty guarantees."
              />
              <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
                {OPERATING_COMMITMENTS.map((item) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.title}
                      className="rounded-2xl border border-slate-200 bg-slate-50/60 p-6"
                    >
                      <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-teal-50 text-teal-800">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <h3 className="mt-4 text-base font-bold text-slate-900">
                        {item.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-slate-600">
                        {item.description}
                      </p>
                    </div>
                  );
                })}
              </div>
              <div className="mt-8 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-slate-50 p-6">
                <p className="max-w-2xl text-sm text-slate-700">
                  Want to evaluate our work directly before committing? Browse
                  our live projects or message us to walk through relevant
                  examples for your industry.
                </p>
                <div className="flex flex-wrap gap-3">
                  <Link
                    href="/work"
                    className="rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-800 hover:bg-slate-100"
                  >
                    Explore Live Work
                  </Link>
                  <WhatsAppButton
                    label="Chat on WhatsApp"
                    variant="teal"
                    size="sm"
                    location="home_trust_bar"
                  />
                </div>
              </div>
            </>
          )}
        </div>
      </section>

      {/* SECTION 9: FINAL CTA */}
      <FinalCtaSection
        headline="Let's Make Your Business Work Smarter."
        description="Tell us about your business and the challenges you want to solve. We'll help you identify a practical next step."
        primaryLabel="Start a Conversation"
        primaryHref="/get-a-quote"
        locationKey="home_final_cta"
      />
    </SiteShell>
  );
}
