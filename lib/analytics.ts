'use client';

import { track as vercelTrack } from '@vercel/analytics';

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

export type AnalyticsEventName =
  | 'quote_submitted'
  | 'contact_submitted'
  | 'whatsapp_click'
  | 'contact_click'
  | 'cta_click'
  | 'service_view'
  | 'case_study_view'
  | 'insight_view';

export interface AttributionData {
  utmSource?: string;
  utmMedium?: string;
  utmCampaign?: string;
  referrer?: string;
  landingPage?: string;
}

const ATTRIBUTION_KEY = 'vebuild_attribution_v1';

/**
 * Captures UTM parameters and initial referrer once per browser session
 * so enquiry submissions record accurate traffic-source attribution.
 */
export function captureSessionAttribution(): void {
  if (typeof window === 'undefined') return;
  try {
    const existingRaw = window.sessionStorage.getItem(ATTRIBUTION_KEY);
    const existing: AttributionData = existingRaw ? JSON.parse(existingRaw) : {};
    const params = new URLSearchParams(window.location.search);

    const utmSource = params.get('utm_source') || existing.utmSource;
    const utmMedium = params.get('utm_medium') || existing.utmMedium;
    const utmCampaign = params.get('utm_campaign') || existing.utmCampaign;
    const referrer =
      existing.referrer ||
      (document.referrer && !document.referrer.includes(window.location.hostname)
        ? document.referrer
        : undefined);
    const landingPage = existing.landingPage || window.location.pathname;

    const updated: AttributionData = {
      ...(utmSource ? { utmSource } : {}),
      ...(utmMedium ? { utmMedium } : {}),
      ...(utmCampaign ? { utmCampaign } : {}),
      ...(referrer ? { referrer } : {}),
      landingPage,
    };

    window.sessionStorage.setItem(ATTRIBUTION_KEY, JSON.stringify(updated));
  } catch {
    // Ignore storage access errors in private browsing modes
  }
}

export function getStoredAttribution(): AttributionData {
  if (typeof window === 'undefined') return {};
  try {
    const raw = window.sessionStorage.getItem(ATTRIBUTION_KEY);
    return raw ? (JSON.parse(raw) as AttributionData) : {};
  } catch {
    return {};
  }
}

/**
 * Unified conversion event tracker dispatching to Vercel Analytics,
 * Google Analytics 4 (when configured), and Meta Pixel (when configured).
 */
export function trackConversionEvent(
  eventName: AnalyticsEventName,
  properties: Record<string, string | number | boolean> = {}
): void {
  if (typeof window === 'undefined') return;

  try {
    vercelTrack(eventName, properties);
  } catch {
    // Non-blocking
  }

  try {
    if (typeof window.gtag === 'function') {
      window.gtag('event', eventName, properties);
    }
  } catch {
    // Non-blocking
  }

  try {
    if (typeof window.fbq === 'function') {
      if (eventName === 'quote_submitted' || eventName === 'contact_submitted') {
        window.fbq('track', 'Lead', {
          content_name: eventName,
          content_category: String(properties.service || 'General'),
        });
      } else if (eventName === 'whatsapp_click' || eventName === 'contact_click') {
        window.fbq('track', 'Contact', {
          content_name: String(properties.location || eventName),
        });
      } else {
        window.fbq('trackCustom', eventName, properties);
      }
    }
  } catch {
    // Non-blocking
  }
}
