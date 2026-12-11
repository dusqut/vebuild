import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowRight,
  CheckCircle2,
  Code2,
  Cpu,
  ShieldCheck,
  Wrench,
} from 'lucide-react';
import SiteShell from '@/components/layout/SiteShell';
import Breadcrumbs from '@/components/ui/Breadcrumbs';
import SectionHeading from '@/components/ui/SectionHeading';
import FinalCtaSection from '@/components/ui/FinalCtaSection';
import WhatsAppButton from '@/components/ui/WhatsAppButton';
import { PROCESS_STAGES } from '@/lib/data/process';
import { buildPageMetadata } from '@/lib/seo';

export const metadata = buildPageMetadata({
  title: 'About VeBuild — Practical Digital Solutions Partner for SMEs',
  description:
    'Learn about VeBuild, our founder-led technical approach, and how we help SMEs in Oman and beyond build credible websites, automate workflows, and maintain reliable software.',
  path: '/about',
  keywords: [
    'About VeBuild',
    'Digital Solutions Agency Oman',
    'Ravindu de Zoysa VeBuild',
    'SME Technology Partner Oman',
  ],
});

const CAPABILITY_PILLARS = [
  {
    icon: Code2,
    title: 'Modern Web & E-Commerce Engineering',
    description:
      'Production web applications, corporate sites, online stores, and digital catalogues engineered with Next.js, React, TypeScript, and Laravel.',
  },
  {
    icon: Cpu,
    title: 'Workflow Automation & System Integration',
    description:
      'Connecting enquiry forms, CRMs, WhatsApp workflows, email alerts, and operational dashboards to remove repetitive manual work.',
  },
  {
    icon: ShieldCheck,
    title: 'IT Administration & Security Mindset',
    description:
      'Clean server and cloud deployment, SSL/DNS hygiene, access control, form validation, and practical performance optimisation.',
  },
  {
    icon: Wrench,
    title: 'Long-Term Maintenance & Support',
    description:
      'A hybrid agency model combining structured project delivery with dependable post-launch maintenance and iterative improvements.',
  },
];

export default function AboutPage() {
  return (
    <SiteShell>
      {/* Hero */}
      <section className="border-b border-slate-200 bg-slate-50 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            items={[
              { name: 'Home', path: '/' },
              { name: 'About', path: '/about' },
            ]}
          />
          <SectionHeading
            as="h1"
            eyebrow="About VeBuild"
            title="A Practical Technology Partner Helping SMEs Work Smarter."
            description="VeBuild exists to give small and medium-sized businesses clear, dependable digital systems—combining web commerce, workflow automation, digital visibility, and ongoing technical care without unnecessary agency bloat."
          />
        </div>
      </section>

      {/* Why VeBuild Exists & Approach */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="space-y-5 lg:col-span-7">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-blue-700">
                Why We Exist
              </p>
              <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                Closing the Gap Between Everyday Business Needs and Modern Technology.
              </h2>
              <p className="text-base leading-relaxed text-slate-600">
                Small and medium-sized businesses often face an unhelpful choice:
                either buy cheap, generic templates that fail to generate real
                enquiries and break after launch, or pay enterprise agency fees
                for complexity they do not need.
              </p>
              <p className="text-base leading-relaxed text-slate-600">
                VeBuild was built to offer a practical middle ground. Focusing
                primarily on SMEs in Oman while serving clients across the GCC
                and internationally, we focus on clear commercial outcomes:
                helping customers find you easily, making ordering or enquiring
                effortless, automating repetitive admin, and keeping your
                technology healthy over the long term.
              </p>
              <p className="text-base leading-relaxed text-slate-600">
                We keep our structure lean and accountable. Rather than inflated
                claims or unnecessary middle layers, you get honest technical
                advice, transparent written scopes, and clean engineering that
                your business owns.
              </p>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
                <h3 className="text-lg font-bold text-slate-900">
                  How We Approach Every Engagement
                </h3>
                <ul className="mt-5 space-y-4">
                  {[
                    {
                      heading: 'Business problem before technology',
                      body: 'We start with how you win leads and serve customers, then recommend only the tools that genuinely help.',
                    },
                    {
                      heading: 'Lean operating costs',
                      body: 'We avoid locking SMEs into unnecessary recurring subscriptions and clearly state all third-party costs upfront.',
                    },
                    {
                      heading: 'Honest communication',
                      body: 'We distinguish clearly between completed work, realistic timelines, and ongoing phases—no exaggerated promises.',
                    },
                    {
                      heading: 'Built to evolve with you',
                      body: 'Clean codebases structured for scalability, security, and future bilingual Arabic/English expansion.',
                    },
                  ].map((item) => (
                    <li key={item.heading} className="flex items-start gap-3">
                      <CheckCircle2
                        className="mt-0.5 h-5 w-5 shrink-0 text-teal-700"
                        aria-hidden="true"
                      />
                      <div>
                        <p className="text-sm font-semibold text-slate-900">
                          {item.heading}
                        </p>
                        <p className="mt-0.5 text-sm leading-relaxed text-slate-600">
                          {item.body}
                        </p>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Founder & Technical Leadership */}
      <section className="border-y border-slate-200 bg-slate-50 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs">
            <div className="grid grid-cols-1 items-center gap-8 p-6 sm:p-10 lg:grid-cols-12">
              <div className="lg:col-span-4">
                <div className="relative mx-auto aspect-square max-w-[280px] overflow-hidden rounded-2xl border border-slate-200 bg-slate-100">
                  <Image
                    src="/team/ravindu.webp"
                    alt="Ravindu de Zoysa — Founder & Technical Lead at VeBuild"
                    fill
                    sizes="(max-width: 1024px) 280px, 320px"
                    className="object-cover"
                    priority={false}
                  />
                </div>
              </div>

              <div className="lg:col-span-8">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-blue-700">
                  Leadership
                </p>
                <h2 className="mt-2 text-2xl font-bold text-slate-900 sm:text-3xl">
                  Ravindu de Zoysa
                </h2>
                <p className="mt-1 text-sm font-semibold text-teal-800">
                  Founder &amp; Technical Lead
                </p>

                <div className="mt-5 space-y-4 text-sm leading-relaxed text-slate-600 sm:text-base">
                  <p>
                    With a background spanning engineering education, IT
                    administration, full-stack web development, and hands-on
                    digital business operations, Ravindu leads VeBuild’s
                    technical architecture, client consultations, and project
                    delivery.
                  </p>
                  <p>
                    Combining infrastructure discipline with practical commercial
                    execution, he works directly with business owners to design
                    websites, online stores, workflow automations, and custom
                    web applications that remain dependable and easy to maintain
                    well beyond launch day.
                  </p>
                </div>

                <div className="mt-6 flex flex-wrap gap-2">
                  {[
                    'Next.js & React',
                    'Laravel & PHP',
                    'TypeScript',
                    'E-Commerce Systems',
                    'Workflow Automation',
                    'IT Administration & Cloud',
                  ].map((skill) => (
                    <span
                      key={skill}
                      className="rounded-md border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-medium text-slate-700"
                    >
                      {skill}
                    </span>
                  ))}
                </div>

                <div className="mt-7 flex flex-wrap items-center gap-3">
                  <Link
                    href="/get-a-quote"
                    className="inline-flex items-center gap-2 rounded-lg bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-700"
                  >
                    <span>Discuss Your Project</span>
                    <ArrowRight className="h-4 w-4 rtl-flip" aria-hidden="true" />
                  </Link>
                  <WhatsAppButton
                    label="Message Directly on WhatsApp"
                    variant="outline"
                    size="sm"
                    location="about_founder"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Technical Capabilities */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Technical Capabilities"
            title="Modern, Proven Tools Chosen for Reliability."
            description="We stick to widely supported frameworks and clean architectural standards so your systems stay fast, secure, and straightforward to maintain."
          />
          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {CAPABILITY_PILLARS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="rounded-2xl border border-slate-200 bg-slate-50/60 p-6"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-slate-900 text-white">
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
        </div>
      </section>

      {/* Process Summary */}
      <section className="border-t border-slate-200 bg-slate-50 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <SectionHeading
              eyebrow="Working Process"
              title="Structured Delivery & Ongoing Care."
            />
            <Link
              href="/our-process"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-700 hover:text-blue-800"
            >
              <span>Read our full process</span>
              <ArrowRight className="h-4 w-4 rtl-flip" aria-hidden="true" />
            </Link>
          </div>
          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {PROCESS_STAGES.map((stage) => (
              <div
                key={stage.slug}
                className="rounded-2xl border border-slate-200 bg-white p-6"
              >
                <span className="font-mono text-xs font-bold text-blue-700">
                  STAGE {stage.number}
                </span>
                <h3 className="mt-2 text-lg font-bold text-slate-900">
                  {stage.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {stage.shortDescription}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <FinalCtaSection
        headline="Looking for a Dependable Digital Partner?"
        description="Tell us about your business goals or existing technical challenges. We will respond with honest recommendations and clear next steps."
        primaryLabel="Start a Conversation"
        primaryHref="/get-a-quote"
        locationKey="about_cta"
      />
    </SiteShell>
  );
}
