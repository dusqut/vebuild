'use client';

import Link from 'next/link';
import { Mail, Phone, MessageCircle, Globe } from 'lucide-react';
import { buildWhatsAppUrl, siteConfig } from '@/lib/config/site';
import { trackConversionEvent } from '@/lib/analytics';

export default function SiteFooter() {
  const year = new Date().getFullYear();
  const waUrl = buildWhatsAppUrl();

  return (
    <footer className="border-t border-slate-200 bg-slate-950 text-slate-300">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <Link href="/" className="inline-flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-600 text-sm font-bold text-white">
                VB
              </span>
              <span className="font-heading text-xl font-bold tracking-tight text-white">
                VeBuild
              </span>
            </Link>
            <p className="mt-4 text-sm font-semibold text-white">
              {siteConfig.brand.tagline}
            </p>
            <p className="mt-2 max-w-sm text-sm leading-relaxed text-slate-400">
              {siteConfig.brand.supportingStatement} Practical digital commerce,
              business automation, digital marketing, and technology solutions
              for SMEs in Oman, across the GCC, and internationally.
            </p>
            <p className="mt-4 inline-flex items-center gap-2 text-xs font-medium text-teal-300">
              <Globe className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{siteConfig.brand.regionStatement}</span>
            </p>
          </div>

          {/* Solutions Column */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-400">
              Solutions
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {siteConfig.navigation.solutions.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-slate-300 transition-colors hover:text-white"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/pricing"
                  className="text-slate-300 transition-colors hover:text-white"
                >
                  Pricing &amp; Packages
                </Link>
              </li>
              <li>
                <Link
                  href="/our-process"
                  className="text-slate-300 transition-colors hover:text-white"
                >
                  Our Process
                </Link>
              </li>
            </ul>
          </div>

          {/* Company & Industries Column */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-400">
              Company
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link
                  href="/industries"
                  className="text-slate-300 transition-colors hover:text-white"
                >
                  Industries We Serve
                </Link>
              </li>
              <li>
                <Link
                  href="/work"
                  className="text-slate-300 transition-colors hover:text-white"
                >
                  Our Work
                </Link>
              </li>
              <li>
                <Link
                  href="/about"
                  className="text-slate-300 transition-colors hover:text-white"
                >
                  About VeBuild
                </Link>
              </li>
              <li>
                <Link
                  href="/insights"
                  className="text-slate-300 transition-colors hover:text-white"
                >
                  Insights &amp; Guides
                </Link>
              </li>
              <li>
                <Link
                  href="/tools"
                  className="text-slate-300 transition-colors hover:text-white"
                >
                  Free Utility Tools
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Column */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-400">
              Direct Contact
            </h3>
            <ul className="mt-4 space-y-3 text-sm">
              <li>
                <a
                  href={`mailto:${siteConfig.contact.email}`}
                  onClick={() =>
                    trackConversionEvent('contact_click', {
                      location: 'footer_email',
                    })
                  }
                  className="inline-flex items-center gap-2.5 text-slate-300 transition-colors hover:text-white"
                >
                  <Mail className="h-4 w-4 text-blue-400" aria-hidden="true" />
                  <span>{siteConfig.contact.email}</span>
                </a>
              </li>
              <li>
                <a
                  href={siteConfig.contact.phoneHref}
                  onClick={() =>
                    trackConversionEvent('contact_click', {
                      location: 'footer_phone',
                    })
                  }
                  className="inline-flex items-center gap-2.5 text-slate-300 transition-colors hover:text-white"
                >
                  <Phone className="h-4 w-4 text-blue-400" aria-hidden="true" />
                  <span>{siteConfig.contact.phoneDisplay}</span>
                </a>
              </li>
              {waUrl && (
                <li>
                  <a
                    href={waUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() =>
                      trackConversionEvent('whatsapp_click', {
                        location: 'footer_whatsapp',
                      })
                    }
                    className="inline-flex items-center gap-2.5 text-teal-300 transition-colors hover:text-teal-200"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    <span>WhatsApp Business Desk</span>
                  </a>
                </li>
              )}
            </ul>

            <div className="mt-5 flex items-center gap-3 text-xs font-medium">
              <a
                href={siteConfig.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-md border border-slate-800 px-3 py-1.5 text-slate-300 transition-colors hover:border-slate-600 hover:text-white"
              >
                LinkedIn
              </a>
              <a
                href={siteConfig.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-md border border-slate-800 px-3 py-1.5 text-slate-300 transition-colors hover:border-slate-600 hover:text-white"
              >
                Instagram
              </a>
              <a
                href={siteConfig.social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-md border border-slate-800 px-3 py-1.5 text-slate-300 transition-colors hover:border-slate-600 hover:text-white"
              >
                Facebook
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Legal Bar */}
        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-slate-800/80 pt-8 text-xs text-slate-400 sm:flex-row sm:items-center">
          <p>&copy; {year} {siteConfig.brand.name}. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-5">
            <Link href="/get-a-quote" className="hover:text-white">
              Get a Quote
            </Link>
            <Link href="/contact" className="hover:text-white">
              Contact
            </Link>
            <Link href="/privacy" className="hover:text-white">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-white">
              Terms &amp; Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
