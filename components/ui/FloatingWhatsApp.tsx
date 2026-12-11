'use client';

import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import { MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl } from '@/lib/config/site';
import { trackConversionEvent } from '@/lib/analytics';

export default function FloatingWhatsApp() {
  const pathname = usePathname();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 220);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Hide on admin routes and pages that already feature prominent inline WhatsApp CTAs
  if (
    pathname.startsWith('/admin') ||
    pathname === '/get-a-quote' ||
    pathname === '/contact' ||
    !visible
  ) {
    return null;
  }

  const contextMessage = pathname.startsWith('/solutions/')
    ? `Hello VeBuild, I am looking at your ${pathname.replace('/solutions/', '').replace(/-/g, ' ')} solutions and would like to discuss my business.`
    : pathname.startsWith('/pricing')
      ? 'Hello VeBuild, I would like to discuss pricing and packages for my business.'
      : undefined;

  const url = buildWhatsAppUrl(contextMessage);
  if (!url) return null;

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Message VeBuild on WhatsApp"
      onClick={() =>
        trackConversionEvent('whatsapp_click', {
          location: `floating_button:${pathname}`,
        })
      }
      className="fixed bottom-5 end-5 z-40 inline-flex items-center gap-2 rounded-full bg-teal-700 px-4 py-3 text-sm font-medium text-white shadow-lg ring-1 ring-teal-900/15 transition-all hover:bg-teal-800 hover:shadow-xl"
    >
      <MessageCircle className="h-5 w-5 shrink-0" aria-hidden="true" />
      <span className="hidden sm:inline">WhatsApp Us</span>
    </a>
  );
}
