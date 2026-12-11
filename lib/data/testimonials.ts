export interface Testimonial {
  id: string;
  quote: string;
  authorName: string;
  role: string;
  company: string;
  location?: string;
  projectSlug?: string;
  verified: boolean;
}

/**
 * Policy: Publish genuine, owner-verified customer testimonials only.
 * Never populate placeholder or fictional quotes.
 *
 * To publish verified testimonials later, add entries below with `verified: true`:
 * {
 *   id: 'example-client',
 *   quote: 'Verified quote text provided by the client...',
 *   authorName: 'Client Name',
 *   role: 'Managing Director',
 *   company: 'Company Name',
 *   location: 'Muscat, Oman',
 *   verified: true,
 * }
 */
export const VERIFIED_TESTIMONIALS: Testimonial[] = [];
