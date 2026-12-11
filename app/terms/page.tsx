import SiteShell from '@/components/layout/SiteShell';
import Breadcrumbs from '@/components/ui/Breadcrumbs';
import { siteConfig } from '@/lib/config/site';
import { buildPageMetadata } from '@/lib/seo';

export const metadata = buildPageMetadata({
  title: 'Terms and Conditions',
  description:
    'Terms and conditions governing the use of the VeBuild website and engagement of VeBuild’s digital commerce, automation, marketing, and technology services.',
  path: '/terms',
});

const LAST_UPDATED = 'December 2026';

const TERMS_SECTIONS = [
  {
    id: 'scope-and-acceptance',
    title: '1. Scope & Acceptance of Terms',
    paragraphs: [
      'By accessing vebuild.com or submitting a business enquiry, you agree to these Terms and Conditions. These terms govern general use of our website and outline baseline principles for our services.',
      'All paid client engagements—including deliverables, timelines, fees, payment milestones, and support terms—are governed by a separate written proposal, quotation, or Statement of Work approved by both parties before work begins.',
    ],
  },
  {
    id: 'services-overview',
    title: '2. Services Offered',
    paragraphs: [
      'VeBuild provides digital solutions across four core divisions: Digital Commerce (websites, e-commerce, digital catalogues, and ordering systems), Business Automation & AI (workflow automation, CRM setup, dashboards, and integrations), Digital Marketing & Content (SEO, Google Business Profile optimisation, and content planning), and Technology & IT Solutions (custom web/mobile applications, hosting deployment, and maintenance).',
      'Information published on this website—including indicative package summaries and guides—is provided for general business reference and does not constitute a binding commercial offer until confirmed in a written proposal.',
    ],
  },
  {
    id: 'third-party-costs',
    title: '3. Third-Party Services & Separate Costs',
    paragraphs: [
      'Client projects frequently involve third-party services such as domain registrars, cloud hosting platforms, business email providers, payment gateways, SMS/WhatsApp APIs, CRM subscriptions, stock assets, or paid advertising budgets.',
      'Unless expressly stated in a written proposal, third-party fees, recurring subscriptions, and merchant transaction charges are separate from VeBuild’s service fees and remain the client’s responsibility. VeBuild is not liable for outages, policy changes, or pricing changes introduced by independent third-party providers.',
    ],
  },
  {
    id: 'client-responsibilities',
    title: '4. Client Content, Approvals & Responsibilities',
    paragraphs: [
      'Clients are responsible for supplying accurate business information, product details, pricing, legal disclosures, and authorised brand materials needed for their project, and warrant that they hold the rights to use all supplied content.',
      'Project schedules depend on timely feedback and milestone approvals. Delays in providing required content, credentials, or approvals may extend delivery timelines accordingly.',
    ],
  },
  {
    id: 'intellectual-property',
    title: '5. Intellectual Property Rights',
    paragraphs: [
      'Upon receipt of full agreed payment for a project, ownership of custom code, design assets, and deliverables created specifically for the client transfers to the client as specified in the project agreement.',
      'Open-source libraries, frameworks, and pre-existing general utilities remain governed by their respective licences. VeBuild retains rights to general know-how, non-client-specific engineering patterns, and reusable internal tooling.',
    ],
  },
  {
    id: 'maintenance-and-support',
    title: '6. Ongoing Maintenance & Technical Support',
    paragraphs: [
      'Post-launch updates, dependency upgrades, security monitoring, backups, and feature enhancements are provided under a separate Website Maintenance & Support agreement or scoped change request. Without an active maintenance agreement, ongoing website updates and third-party renewals remain the client’s responsibility.',
    ],
  },
  {
    id: 'free-tools',
    title: '7. Free Website Utility Tools',
    paragraphs: [
      'Free utility tools made available under /tools (such as the QR Business Card Generator and Internet Speed Test) are offered on an "as-is" and "as-available" basis for convenience without warranties of uninterrupted availability or measurement precision.',
    ],
  },
  {
    id: 'warranties-and-liability',
    title: '8. Disclaimers & Limitation of Liability',
    paragraphs: [
      'VeBuild performs services with reasonable professional care and industry-standard engineering practices. However, specific commercial results such as search engine rankings, traffic volume, or sales revenue depend on market and operational factors outside our control and are never guaranteed.',
      'To the maximum extent permitted by applicable law, VeBuild shall not be liable for indirect, incidental, or consequential losses, and total liability for any claim relating to a specific engagement shall not exceed the fees paid to VeBuild for that engagement.',
    ],
  },
  {
    id: 'changes-and-contact',
    title: '9. Changes & Resolution',
    paragraphs: [
      'We may update these Terms and Conditions periodically by publishing the revised version on this page with an updated effective date. If any concern arises regarding our website or services, please contact us directly first so we can work toward a prompt, good-faith resolution.',
    ],
  },
];

export default function TermsPage() {
  return (
    <SiteShell>
      <section className="border-b border-slate-200 bg-slate-50 py-14 sm:py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            items={[
              { name: 'Home', path: '/' },
              { name: 'Terms & Conditions', path: '/terms' },
            ]}
          />
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-blue-700">
            Legal &amp; Commercial Terms
          </p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            Terms and Conditions
          </h1>
          <p className="mt-3 text-sm text-slate-600">
            Last updated: {LAST_UPDATED} · Applies to {siteConfig.brand.url}
          </p>
        </div>
      </section>

      <section className="bg-white py-14 sm:py-16">
        <div className="mx-auto max-w-4xl space-y-8 px-4 sm:px-6 lg:px-8">
          {TERMS_SECTIONS.map((section) => (
            <div
              key={section.id}
              id={section.id}
              className="rounded-2xl border border-slate-200 bg-slate-50/50 p-6 sm:p-7"
            >
              <h2 className="text-xl font-bold text-slate-900">
                {section.title}
              </h2>
              <div className="mt-3 space-y-3 text-sm leading-relaxed text-slate-700 sm:text-base">
                {section.paragraphs.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
            </div>
          ))}

          <div className="rounded-2xl border border-slate-200 bg-slate-900 p-6 text-white sm:p-8">
            <h2 className="text-lg font-bold">Questions About These Terms?</h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-300">
              Contact VeBuild before engaging our services if you would like any
              clarification regarding project agreements or scope terms:
            </p>
            <div className="mt-4 flex flex-wrap gap-6 text-sm">
              <a
                href={`mailto:${siteConfig.contact.email}`}
                className="font-semibold text-teal-300 hover:underline"
              >
                {siteConfig.contact.email}
              </a>
              <a
                href={siteConfig.contact.phoneHref}
                className="font-semibold text-slate-200 hover:underline"
              >
                {siteConfig.contact.phoneDisplay}
              </a>
            </div>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
