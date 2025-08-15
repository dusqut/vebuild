// Meta Pixel tracking utilities
// This file provides helper functions for tracking custom events with Meta Pixel

declare global {
  interface Window {
    fbq: any;
  }
}

// Standard Events that Meta Pixel supports
export const META_EVENTS = {
  // Purchase Events
  PURCHASE: 'Purchase',
  ADD_TO_CART: 'AddToCart',
  INITIATE_CHECKOUT: 'InitiateCheckout',
  
  // Lead Events
  LEAD: 'Lead',
  COMPLETE_REGISTRATION: 'CompleteRegistration',
  SUBMIT_APPLICATION: 'SubmitApplication',
  
  // Content Events
  VIEW_CONTENT: 'ViewContent',
  SEARCH: 'Search',
  
  // Contact Events
  CONTACT: 'Contact',
  
  // Custom Events for VeBuild
  REQUEST_QUOTE: 'RequestQuote',
  DOWNLOAD_PORTFOLIO: 'DownloadPortfolio',
  BOOK_CONSULTATION: 'BookConsultation'
} as const;

/**
 * Track a standard Meta Pixel event
 * @param eventName - The name of the event to track
 * @param parameters - Optional parameters for the event
 */
export function trackEvent(eventName: string, parameters?: Record<string, any>) {
  if (typeof window !== 'undefined' && window.fbq) {
    try {
      if (parameters) {
        window.fbq('track', eventName, parameters);
      } else {
        window.fbq('track', eventName);
      }
      console.log(`Meta Pixel: Tracked event "${eventName}"`, parameters);
    } catch (error) {
      console.error('Meta Pixel tracking error:', error);
    }
  }
}

/**
 * Track a custom Meta Pixel event
 * @param eventName - The name of the custom event
 * @param parameters - Optional parameters for the event
 */
export function trackCustomEvent(eventName: string, parameters?: Record<string, any>) {
  if (typeof window !== 'undefined' && window.fbq) {
    try {
      if (parameters) {
        window.fbq('trackCustom', eventName, parameters);
      } else {
        window.fbq('trackCustom', eventName);
      }
      console.log(`Meta Pixel: Tracked custom event "${eventName}"`, parameters);
    } catch (error) {
      console.error('Meta Pixel custom tracking error:', error);
    }
  }
}

// Predefined tracking functions for common VeBuild actions

/**
 * Track when a user requests a quote
 */
export function trackQuoteRequest(serviceType?: string, projectBudget?: string) {
  trackEvent(META_EVENTS.LEAD, {
    content_name: 'Quote Request',
    content_category: serviceType || 'General',
    value: projectBudget || 'Not specified',
    currency: 'USD'
  });
}

/**
 * Track when a user contacts us
 */
export function trackContactForm(contactMethod: string = 'Contact Form') {
  trackEvent(META_EVENTS.CONTACT, {
    content_name: contactMethod
  });
}

/**
 * Track when a user views a service page
 */
export function trackServiceView(serviceName: string) {
  trackEvent(META_EVENTS.VIEW_CONTENT, {
    content_type: 'service',
    content_name: serviceName,
    content_category: 'Services'
  });
}

/**
 * Track when a user initiates a purchase/payment
 */
export function trackPurchaseInitiation(value: number, currency: string = 'USD', contentName?: string) {
  trackEvent(META_EVENTS.INITIATE_CHECKOUT, {
    value: value,
    currency: currency,
    content_name: contentName || 'Service Purchase',
    content_type: 'service'
  });
}

/**
 * Track completed purchases
 */
export function trackPurchaseComplete(value: number, currency: string = 'USD', contentName?: string) {
  trackEvent(META_EVENTS.PURCHASE, {
    value: value,
    currency: currency,
    content_name: contentName || 'Service Purchase',
    content_type: 'service'
  });
}

/**
 * Track blog article views
 */
export function trackBlogView(articleTitle: string, category?: string) {
  trackEvent(META_EVENTS.VIEW_CONTENT, {
    content_type: 'article',
    content_name: articleTitle,
    content_category: category || 'Blog'
  });
}

/**
 * Track when users search for services
 */
export function trackSearch(searchTerm: string) {
  trackEvent(META_EVENTS.SEARCH, {
    search_string: searchTerm,
    content_category: 'Services'
  });
}

/**
 * Track portfolio or case study downloads
 */
export function trackDownload(fileName: string, contentType: string = 'portfolio') {
  trackCustomEvent(META_EVENTS.DOWNLOAD_PORTFOLIO, {
    content_name: fileName,
    content_type: contentType
  });
}

/**
 * Track consultation bookings
 */
export function trackConsultationBooking(consultationType?: string) {
  trackCustomEvent(META_EVENTS.BOOK_CONSULTATION, {
    content_name: consultationType || 'General Consultation',
    content_category: 'Consultation'
  });
}

export default {
  trackEvent,
  trackCustomEvent,
  trackQuoteRequest,
  trackContactForm,
  trackServiceView,
  trackPurchaseInitiation,
  trackPurchaseComplete,
  trackBlogView,
  trackSearch,
  trackDownload,
  trackConsultationBooking,
  META_EVENTS
};
