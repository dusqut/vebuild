import SiteShell from '@/components/layout/SiteShell';
import Breadcrumbs from '@/components/ui/Breadcrumbs';
import { siteConfig } from '@/lib/config/site';
import { buildPageMetadata } from '@/lib/seo';

export const metadata = buildPageMetadata({
  title: 'Privacy Policy',
  description:
    'Learn how VeBuild collects, stores, uses, and protects business enquiry data and website usage information.',
  path: '/privacy',
});

const LAST_UPDATED = 'December 2026';

const PRIVACY_SECTIONS = [
  {
    id: 'information-we-collect',
    title: '1. Information We Collect',
    paragraphs: [
      'We collect information that you voluntarily submit through our Get a Quote and Contact forms, including your full name, business name, email address, WhatsApp or mobile number, country, requested service division, indicative budget range, project description, and preferred contact method.',
      'When you visit our website, basic technical usage data (such as page views, referring URLs, UTM campaign parameters, browser type, and device screen dimensions) may be recorded via privacy-respecting analytics tools to understand site performance and which services visitors find most useful.',
      'When you use client-side utility tools such as our QR Business Card Generator, contact details entered to generate a QR code are processed in your browser and are not stored in our lead database.',
    ],
  },
  {
    id: 'how-we-use-information',
    title: '2. How We Use Your Information',
    paragraphs: [
      'We use your enquiry details strictly to review your request, communicate with you via your preferred channel (WhatsApp, email, or phone), prepare project proposals, deliver agreed services, and maintain an internal record of business enquiries and follow-ups.',
      'We do not sell, rent, or trade your personal or business contact information to third parties.',
    ],
  },
  {
    id: 'storage-and-notifications',
    title: '3. Enquiry Storage, Email & Third-Party Processors',
    paragraphs: [
      'Enquiries submitted on this website are validated on the server and stored in our access-controlled lead management system so enquiries are not lost.',
      'To deliver confirmation and internal notification messages, enquiry details may be processed through configured email service providers (such as SMTP or Resend), optional administrator alert channels (such as Telegram), and our cloud hosting/database infrastructure.',
      'If you click a WhatsApp contact button, you will leave our website and initiate a conversation through WhatsApp, which is governed by WhatsApp’s own privacy policy.',
    ],
  },
  {
    id: 'analytics-and-cookies',
    title: '4. Analytics and Cookies',
    paragraphs: [
      'We use Vercel Analytics and, where configured by the website owner, Google Analytics 4 or Meta Pixel to measure page visits, form conversions, and contact-button clicks.',
      'Our protected administrative area uses an HttpOnly authentication cookie strictly for authorised administrator sessions. Regular website visitors do not need to create an account or log in.',
    ],
  },
  {
    id: 'security-and-retention',
    title: '5. Data Security and Retention',
    paragraphs: [
      'We apply technical and organisational safeguards—including HTTPS encryption in transit, server-side input validation, rate limiting, and authenticated access controls—to protect stored enquiry records from unauthorised access.',
      'We retain business enquiry records only for as long as needed to respond to your request, manage ongoing client relationships, or satisfy legitimate business and legal obligations.',
    ],
  },
  {
    id: 'your-rights',
    title: '6. Your Rights and Contact Details',
    paragraphs: [
      'You may request access to, correction of, or deletion of personal information you submitted through our website by emailing us directly. We will review and respond to legitimate requests within a reasonable timeframe.',
    ],
  },
];

export default function PrivacyPolicyPage() {
  return (
    <SiteShell>
      <section className="border-b border-slate-200 bg-slate-50 py-14 sm:py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            items={[
              { name: 'Home', path: '/' },
              { name: 'Privacy Policy', path: '/privacy' },
            ]}
          />
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-blue-700">
            Legal &amp; Data Protection
          </p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            Privacy Policy
          </h1>
          <p className="mt-3 text-sm text-slate-600">
            Last updated: {LAST_UPDATED} · Applies to {siteConfig.brand.url}
          </p>
        </div>
      </section>

      <section className="bg-white py-14 sm:py-16">
        <div className="mx-auto max-w-4xl space-y-10 px-4 sm:px-6 lg:px-8">
          <p className="text-base leading-relaxed text-slate-700">
            VeBuild respects your privacy and handles business enquiry data
            responsibly. This Privacy Policy explains what information we
            collect on{' '}
            <span className="font-medium text-slate-900">vebuild.com</span>, how
            it is used, and how you can contact us regarding your data.
          </p>

          {PRIVACY_SECTIONS.map((section) => (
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
            <h2 className="text-lg font-bold">Privacy Enquiries</h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-300">
              For questions about this Privacy Policy or requests regarding your
              enquiry records, contact VeBuild directly:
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
