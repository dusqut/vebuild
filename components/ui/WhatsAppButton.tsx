'use client';

import React from 'react';
import { MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl } from '@/lib/config/site';
import { trackConversionEvent } from '@/lib/analytics';
import { cn } from '@/lib/utils';

interface WhatsAppButtonProps {
  message?: string;
  label?: string;
  location: string;
  variant?: 'teal' | 'outline' | 'dark-outline' | 'subtle';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export default function WhatsAppButton({
  message,
  label = 'Chat on WhatsApp',
  location,
  variant = 'teal',
  size = 'md',
  className,
}: WhatsAppButtonProps) {
  const url = buildWhatsAppUrl(message);
  if (!url) return null;

  const variantClasses: Record<NonNullable<WhatsAppButtonProps['variant']>, string> = {
    teal: 'bg-teal-700 text-white hover:bg-teal-800 border border-teal-700 shadow-xs',
    outline:
      'bg-white text-slate-900 border border-slate-300 hover:border-teal-700 hover:text-teal-800',
    'dark-outline':
      'bg-transparent text-white border border-slate-600 hover:border-teal-400 hover:text-teal-200',
    subtle: 'bg-teal-50 text-teal-800 border border-teal-200 hover:bg-teal-100',
  };

  const sizeClasses: Record<NonNullable<WhatsAppButtonProps['size']>, string> = {
    sm: 'px-3.5 py-2 text-sm',
    md: 'px-5 py-2.5 text-sm',
    lg: 'px-6 py-3.5 text-base',
  };

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() =>
        trackConversionEvent('whatsapp_click', {
          location,
        })
      }
      className={cn(
        'inline-flex items-center justify-center gap-2 rounded-lg font-medium transition-colors',
        variantClasses[variant],
        sizeClasses[size],
        className
      )}
    >
      <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
      <span>{label}</span>
    </a>
  );
}
