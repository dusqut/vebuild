'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ChevronDown, Menu, X, ArrowRight } from 'lucide-react';
import { siteConfig } from '@/lib/config/site';
import { cn } from '@/lib/utils';
import WhatsAppButton from '@/components/ui/WhatsAppButton';

export default function SiteHeader() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<'solutions' | 'industries' | null>(null);
  const [mobileSolutionsOpen, setMobileSolutionsOpen] = useState(false);
  const [mobileIndustriesOpen, setMobileIndustriesOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const closeTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const lastHoverOpenRef = useRef<number>(0);

  useEffect(() => {
    setMobileOpen(false);
    setOpenDropdown(null);
  }, [pathname]);

  useEffect(() => {
    const handleOutsideClick = (event: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(event.target as Node)) {
        setOpenDropdown(null);
      }
    };
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpenDropdown(null);
        setMobileOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutsideClick);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
      document.removeEventListener('keydown', handleEscape);
    };
  }, []);

  const handleDropdownEnter = (menu: 'solutions' | 'industries') => {
    if (closeTimeoutRef.current) {
      clearTimeout(closeTimeoutRef.current);
      closeTimeoutRef.current = null;
    }
    if (openDropdown !== menu) {
      lastHoverOpenRef.current = Date.now();
    }
    setOpenDropdown(menu);
  };

  const handleDropdownClick = (menu: 'solutions' | 'industries') => {
    if (openDropdown === menu) {
      // Ignore toggle-close immediately after hover opened the menu
      if (Date.now() - lastHoverOpenRef.current < 350) {
        return;
      }
      setOpenDropdown(null);
    } else {
      setOpenDropdown(menu);
    }
  };

  const handleDropdownLeave = () => {
    closeTimeoutRef.current = setTimeout(() => {
      setOpenDropdown(null);
    }, 180);
  };

  const isActive = (href: string) =>
    href === '/' ? pathname === '/' : pathname.startsWith(href);

  return (
    <header
      ref={headerRef}
      className="sticky top-0 z-50 border-b border-slate-200/90 bg-white/95 backdrop-blur-md"
    >
      <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Brand Logo */}
        <Link
          href="/"
          className="group flex items-center gap-2.5 focus-visible:rounded-md"
          aria-label="VeBuild Home"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-slate-900 text-sm font-bold tracking-tight text-white transition-colors group-hover:bg-blue-700">
            VB
          </span>
          <span className="flex flex-col">
            <span className="font-heading text-lg font-bold leading-none tracking-tight text-slate-900">
              VeBuild
            </span>
            <span className="mt-0.5 text-[11px] font-medium text-slate-500">
              Digital Solutions
            </span>
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav aria-label="Main navigation" className="hidden items-center gap-1 lg:flex">
          <Link
            href="/"
            className={cn(
              'rounded-md px-3 py-2 text-sm font-medium transition-colors',
              isActive('/')
                ? 'text-blue-700'
                : 'text-slate-700 hover:bg-slate-50 hover:text-slate-900'
            )}
          >
            Home
          </Link>

          {/* Solutions Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => handleDropdownEnter('solutions')}
            onMouseLeave={handleDropdownLeave}
          >
            <button
              type="button"
              onClick={() => handleDropdownClick('solutions')}
              aria-expanded={openDropdown === 'solutions'}
              className={cn(
                'inline-flex items-center gap-1 rounded-md px-3 py-2 text-sm font-medium transition-colors',
                isActive('/solutions')
                  ? 'text-blue-700'
                  : 'text-slate-700 hover:bg-slate-50 hover:text-slate-900'
              )}
            >
              <span>Solutions</span>
              <ChevronDown
                className={cn(
                  'h-3.5 w-3.5 transition-transform duration-150',
                  openDropdown === 'solutions' && 'rotate-180'
                )}
                aria-hidden="true"
              />
            </button>

            {openDropdown === 'solutions' && (
              <div className="absolute start-0 top-full z-50 mt-2 w-[480px] rounded-2xl border border-slate-200 bg-white p-3 shadow-xl">
                <div className="grid grid-cols-1 gap-1">
                  {siteConfig.navigation.solutions.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      className="rounded-xl p-3 transition-colors hover:bg-slate-50"
                    >
                      <p className="text-sm font-semibold text-slate-900">
                        {item.label}
                      </p>
                      {item.description && (
                        <p className="mt-0.5 text-xs leading-relaxed text-slate-600">
                          {item.description}
                        </p>
                      )}
                    </Link>
                  ))}
                </div>
                <div className="mt-2 flex items-center justify-between border-t border-slate-100 px-3 pt-2.5 text-xs">
                  <Link
                    href="/solutions"
                    className="inline-flex items-center gap-1 font-semibold text-blue-700 hover:text-blue-800"
                  >
                    <span>Explore all solutions</span>
                    <ArrowRight className="h-3.5 w-3.5 rtl-flip" aria-hidden="true" />
                  </Link>
                  <Link
                    href="/pricing"
                    className="font-medium text-slate-600 hover:text-slate-900"
                  >
                    Packages &amp; Pricing
                  </Link>
                </div>
              </div>
            )}
          </div>

          {/* Industries Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => handleDropdownEnter('industries')}
            onMouseLeave={handleDropdownLeave}
          >
            <button
              type="button"
              onClick={() => handleDropdownClick('industries')}
              aria-expanded={openDropdown === 'industries'}
              className={cn(
                'inline-flex items-center gap-1 rounded-md px-3 py-2 text-sm font-medium transition-colors',
                isActive('/industries')
                  ? 'text-blue-700'
                  : 'text-slate-700 hover:bg-slate-50 hover:text-slate-900'
              )}
            >
              <span>Industries</span>
              <ChevronDown
                className={cn(
                  'h-3.5 w-3.5 transition-transform duration-150',
                  openDropdown === 'industries' && 'rotate-180'
                )}
                aria-hidden="true"
              />
            </button>

            {openDropdown === 'industries' && (
              <div className="absolute start-0 top-full z-50 mt-2 w-[420px] rounded-2xl border border-slate-200 bg-white p-3 shadow-xl">
                <div className="grid grid-cols-1 gap-1">
                  {siteConfig.navigation.industries.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      className="rounded-xl p-2.5 transition-colors hover:bg-slate-50"
                    >
                      <p className="text-sm font-semibold text-slate-900">
                        {item.label}
                      </p>
                      {item.description && (
                        <p className="mt-0.5 text-xs leading-relaxed text-slate-600">
                          {item.description}
                        </p>
                      )}
                    </Link>
                  ))}
                </div>
                <div className="mt-2 border-t border-slate-100 px-2.5 pt-2.5 text-xs">
                  <Link
                    href="/industries"
                    className="inline-flex items-center gap-1 font-semibold text-blue-700 hover:text-blue-800"
                  >
                    <span>View all industries we serve</span>
                    <ArrowRight className="h-3.5 w-3.5 rtl-flip" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            )}
          </div>

          <Link
            href="/work"
            className={cn(
              'rounded-md px-3 py-2 text-sm font-medium transition-colors',
              isActive('/work')
                ? 'text-blue-700'
                : 'text-slate-700 hover:bg-slate-50 hover:text-slate-900'
            )}
          >
            Our Work
          </Link>

          <Link
            href="/about"
            className={cn(
              'rounded-md px-3 py-2 text-sm font-medium transition-colors',
              isActive('/about')
                ? 'text-blue-700'
                : 'text-slate-700 hover:bg-slate-50 hover:text-slate-900'
            )}
          >
            About
          </Link>

          <Link
            href="/insights"
            className={cn(
              'rounded-md px-3 py-2 text-sm font-medium transition-colors',
              isActive('/insights')
                ? 'text-blue-700'
                : 'text-slate-700 hover:bg-slate-50 hover:text-slate-900'
            )}
          >
            Insights
          </Link>

          <Link
            href="/contact"
            className={cn(
              'rounded-md px-3 py-2 text-sm font-medium transition-colors',
              isActive('/contact')
                ? 'text-blue-700'
                : 'text-slate-700 hover:bg-slate-50 hover:text-slate-900'
            )}
          >
            Contact
          </Link>
        </nav>

        {/* Right Actions */}
        <div className="hidden items-center gap-3 lg:flex">
          <Link
            href="/get-a-quote"
            className="inline-flex items-center gap-2 rounded-lg bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white shadow-xs transition-colors hover:bg-blue-700"
          >
            <span>Get a Quote</span>
            <ArrowRight className="h-3.5 w-3.5 rtl-flip" aria-hidden="true" />
          </Link>
        </div>

        {/* Mobile Menu Trigger */}
        <div className="flex items-center gap-2 lg:hidden">
          <Link
            href="/get-a-quote"
            className="rounded-lg bg-slate-900 px-3 py-2 text-xs font-semibold text-white hover:bg-blue-700"
          >
            Get a Quote
          </Link>
          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-50"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-slate-200 bg-white lg:hidden">
          <div className="mx-auto max-w-7xl space-y-1 px-4 py-4 sm:px-6">
            <Link
              href="/"
              className="block rounded-lg px-3 py-2.5 text-base font-medium text-slate-800 hover:bg-slate-50"
            >
              Home
            </Link>

            <div>
              <button
                type="button"
                onClick={() => setMobileSolutionsOpen(!mobileSolutionsOpen)}
                className="flex w-full items-center justify-between rounded-lg px-3 py-2.5 text-base font-medium text-slate-800 hover:bg-slate-50"
              >
                <span>Solutions</span>
                <ChevronDown
                  className={cn(
                    'h-4 w-4 text-slate-500 transition-transform',
                    mobileSolutionsOpen && 'rotate-180'
                  )}
                />
              </button>
              {mobileSolutionsOpen && (
                <div className="ms-3 space-y-1 border-s border-slate-200 ps-3 pb-2">
                  <Link
                    href="/solutions"
                    className="block rounded-md px-2 py-2 text-sm font-semibold text-blue-700"
                  >
                    All Solutions Overview
                  </Link>
                  {siteConfig.navigation.solutions.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      className="block rounded-md px-2 py-2 text-sm text-slate-700 hover:bg-slate-50"
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <div>
              <button
                type="button"
                onClick={() => setMobileIndustriesOpen(!mobileIndustriesOpen)}
                className="flex w-full items-center justify-between rounded-lg px-3 py-2.5 text-base font-medium text-slate-800 hover:bg-slate-50"
              >
                <span>Industries</span>
                <ChevronDown
                  className={cn(
                    'h-4 w-4 text-slate-500 transition-transform',
                    mobileIndustriesOpen && 'rotate-180'
                  )}
                />
              </button>
              {mobileIndustriesOpen && (
                <div className="ms-3 space-y-1 border-s border-slate-200 ps-3 pb-2">
                  <Link
                    href="/industries"
                    className="block rounded-md px-2 py-2 text-sm font-semibold text-blue-700"
                  >
                    All Industries
                  </Link>
                  {siteConfig.navigation.industries.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      className="block rounded-md px-2 py-2 text-sm text-slate-700 hover:bg-slate-50"
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <Link
              href="/work"
              className="block rounded-lg px-3 py-2.5 text-base font-medium text-slate-800 hover:bg-slate-50"
            >
              Our Work
            </Link>
            <Link
              href="/pricing"
              className="block rounded-lg px-3 py-2.5 text-base font-medium text-slate-800 hover:bg-slate-50"
            >
              Pricing &amp; Packages
            </Link>
            <Link
              href="/our-process"
              className="block rounded-lg px-3 py-2.5 text-base font-medium text-slate-800 hover:bg-slate-50"
            >
              Our Process
            </Link>
            <Link
              href="/about"
              className="block rounded-lg px-3 py-2.5 text-base font-medium text-slate-800 hover:bg-slate-50"
            >
              About
            </Link>
            <Link
              href="/insights"
              className="block rounded-lg px-3 py-2.5 text-base font-medium text-slate-800 hover:bg-slate-50"
            >
              Insights
            </Link>
            <Link
              href="/contact"
              className="block rounded-lg px-3 py-2.5 text-base font-medium text-slate-800 hover:bg-slate-50"
            >
              Contact
            </Link>

            <div className="grid grid-cols-1 gap-2.5 border-t border-slate-200 pt-4 sm:grid-cols-2">
              <Link
                href="/get-a-quote"
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-slate-900 px-4 py-3 text-sm font-semibold text-white hover:bg-blue-700"
              >
                Get a Quote
              </Link>
              <WhatsAppButton
                label="Message on WhatsApp"
                variant="teal"
                location="mobile_menu"
              />
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
