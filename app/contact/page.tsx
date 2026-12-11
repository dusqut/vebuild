import Link from 'next/link';
import { Clock, Globe2, Mail, MessageCircle, Phone } from 'lucide-react';
import SiteShell from '@/components/layout/SiteShell';
import Breadcrumbs from '@/components/ui/Breadcrumbs';
import SectionHeading from '@/components/ui/SectionHeading';
import QuoteForm from '@/components/forms/QuoteForm';
import FaqAccordion from '@/components/ui/FaqAccordion';
import WhatsAppButton from '@/components/ui/WhatsAppButton';
import { siteConfig } from '@/lib/config/site';
import { buildPageMetadata, getFaqJsonLd } from '@/lib/seo';

export const metadata = buildPageMetadata({
  title: 'Contact VeBuild — Start a Business Conversation',
  description:
    'Contact VeBuild via WhatsApp, email, or our business enquiry form to discuss websites, e-commerce, business automation, or IT support for your company in Oman and beyond.',
  path: '/contact',
  keywords: [
    'Contact VeBuild',
    'Web Development Agency Oman Contact',
    'Website Quote Oman',
  ],
});

const CONTACT_FAQS = [
  {
    question: 'How quickly will I receive a reply after submitting an enquiry?',
    answer:
      'We review all business enquiries carefully and typically respond within one business day via your preferred contact method (WhatsApp, email, or phone).',
  },
  {
    question: 'Do you only work with businesses in Muscat?',
    answer:
      'No. While Oman is our primary focus, we work effectively with businesses across all Oman governorates, the wider GCC, and international clients.',
  },
  {
    question: 'What details should I share before requesting a quote?',
    answer:
      'A brief overview of your business, what problem you want to solve (for example, launching an online store or automating lead tracking), any existing website link, and your approximate budget range helps us respond with practical recommendations immediately.',
  },
];

export default function ContactPage() {
  const faqJsonLd = getFaqJsonLd(CONTACT_FAQS);

  return (
    <SiteShell>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      <section className="border-b border-slate-200 bg-slate-50 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            items={[
              { name: 'Home', path: '/' },
              { name: 'Contact', path: '/contact' },
            ]}
          />
          <SectionHeading
            as="h1"
            eyebrow="Contact Us"
            title="Let's Discuss How Your Business Can Work Smarter."
            description="Reach out via our enquiry form, send a WhatsApp message, or email us directly. Whether you have a defined project brief or simply want practical advice on next steps, we are happy to help."
          />
        </div>
      </section>

      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            {/* Direct Contact Channels */}
            <div className="space-y-6 lg:col-span-4">
              <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6">
                <h2 className="text-lg font-bold text-slate-900">
                  Direct Contact Details
                </h2>
                <p className="mt-1.5 text-sm text-slate-600">
                  {siteConfig.contact.responseCommitment}
                </p>

                <div className="mt-6 space-y-5">
                  <div className="flex items-start gap-3">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-teal-50 text-teal-800">
                      <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                        WhatsApp Business
                      </p>
                      <p className="mt-0.5 text-sm font-semibold text-slate-900">
                        {siteConfig.contact.phoneDisplay}
                      </p>
                      <div className="mt-2">
                        <WhatsAppButton
                          label="Start WhatsApp Chat"
                          variant="teal"
                          size="sm"
                          location="contact_page_sidebar"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 border-t border-slate-200 pt-4">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-blue-700">
                      <Mail className="h-4 w-4" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                        Email
                      </p>
                      <a
                        href={`mailto:${siteConfig.contact.email}`}
                        className="mt-0.5 block text-sm font-semibold text-blue-700 hover:underline"
                      >
                        {siteConfig.contact.email}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 border-t border-slate-200 pt-4">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-blue-700">
                      <Phone className="h-4 w-4" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                        Phone
                      </p>
                      <a
                        href={siteConfig.contact.phoneHref}
                        className="mt-0.5 block text-sm font-semibold text-slate-900 hover:text-blue-700"
                      >
                        {siteConfig.contact.phoneDisplay}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 border-t border-slate-200 pt-4">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-slate-200/70 text-slate-700">
                      <Clock className="h-4 w-4" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                        Business Hours
                      </p>
                      <p className="mt-0.5 text-sm text-slate-700">
                        {siteConfig.contact.workingHours}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 border-t border-slate-200 pt-4">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-slate-200/70 text-slate-700">
                      <Globe2 className="h-4 w-4" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                        Service Coverage
                      </p>
                      <p className="mt-0.5 text-sm text-slate-700">
                        {siteConfig.brand.regionStatement} Remote consultations
                        and structured delivery for {siteConfig.brand.marketFocus}.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-white p-6">
                <h3 className="text-sm font-bold text-slate-900">
                  Looking for a structured project estimate?
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                  Use our dedicated quote page or review our indicative packages
                  before submitting your brief.
                </p>
                <div className="mt-4 flex flex-wrap gap-2.5 text-xs font-semibold">
                  <Link
                    href="/get-a-quote"
                    className="rounded-md bg-slate-900 px-3.5 py-2 text-white hover:bg-blue-700"
                  >
                    Get a Quote
                  </Link>
                  <Link
                    href="/pricing"
                    className="rounded-md border border-slate-300 px-3.5 py-2 text-slate-700 hover:bg-slate-50"
                  >
                    View Packages
                  </Link>
                </div>
              </div>
            </div>

            {/* Enquiry Form */}
            <div className="lg:col-span-8">
              <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8">
                <h2 className="text-2xl font-bold text-slate-900">
                  Send Us a Business Enquiry
                </h2>
                <p className="mt-2 text-sm text-slate-600">
                  Tell us about your company and what you would like to build,
                  improve, or automate.
                </p>
                <div className="mt-6">
                  <QuoteForm
                    sourcePage="/contact"
                    submitLabel="Send Enquiry"
                    eventName="contact_submitted"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-slate-200 bg-slate-50 py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Common Questions"
            title="Before You Reach Out."
            align="center"
          />
          <div className="mt-10">
            <FaqAccordion items={CONTACT_FAQS} />
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
