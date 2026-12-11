export type ServiceDivisionId =
  | 'digital-commerce'
  | 'business-automation'
  | 'digital-marketing'
  | 'technology-it'
  | 'multiple-or-unsure';

export type PreferredContactMethod = 'whatsapp' | 'email' | 'phone';

export const LEAD_STATUSES = [
  'New',
  'Contacted',
  'Qualified',
  'Proposal Sent',
  'Won',
  'Lost',
] as const;

export type LeadStatus = (typeof LEAD_STATUSES)[number];

export interface SelectOption<T extends string = string> {
  value: T;
  label: string;
}

export const SERVICE_DIVISION_OPTIONS: SelectOption<ServiceDivisionId>[] = [
  {
    value: 'digital-commerce',
    label: 'Digital Commerce (Website, E-Commerce, Ordering)',
  },
  {
    value: 'business-automation',
    label: 'Business Automation & AI (Workflows, CRM, Dashboards)',
  },
  {
    value: 'digital-marketing',
    label: 'Digital Marketing & Content (SEO, Social, Photography)',
  },
  {
    value: 'technology-it',
    label: 'Technology & IT Solutions (Custom Software, Apps, Support)',
  },
  {
    value: 'multiple-or-unsure',
    label: 'Multiple Solutions / Not Sure Yet',
  },
];

/**
 * Indicative, configurable budget brackets tailored for SMEs in Oman and the GCC.
 * Owner can update ranges directly here without touching form or API logic.
 */
export const BUDGET_RANGE_OPTIONS: SelectOption[] = [
  { value: 'under-500-omr', label: 'Under OMR 500 (approx. < $1,300)' },
  { value: '500-1500-omr', label: 'OMR 500 – 1,500 (approx. $1,300 – $3,900)' },
  { value: '1500-3500-omr', label: 'OMR 1,500 – 3,500 (approx. $3,900 – $9,100)' },
  { value: '3500-7500-omr', label: 'OMR 3,500 – 7,500 (approx. $9,100 – $19,500)' },
  { value: 'above-7500-omr', label: 'OMR 7,500+ (approx. $19,500+)' },
  { value: 'monthly-retainer', label: 'Monthly Support / Retainer' },
  { value: 'needs-guidance', label: 'Not sure yet — help me scope it' },
];

export const PREFERRED_CONTACT_OPTIONS: SelectOption<PreferredContactMethod>[] = [
  { value: 'whatsapp', label: 'WhatsApp' },
  { value: 'email', label: 'Email' },
  { value: 'phone', label: 'Phone Call' },
];

export const COUNTRY_OPTIONS: string[] = [
  'Oman',
  'United Arab Emirates',
  'Saudi Arabia',
  'Qatar',
  'Bahrain',
  'Kuwait',
  'Sri Lanka',
  'United Kingdom',
  'United States',
  'Other',
];

export function getServiceDivisionLabel(value: string): string {
  return (
    SERVICE_DIVISION_OPTIONS.find((opt) => opt.value === value)?.label || value
  );
}

export function getBudgetRangeLabel(value: string): string {
  return BUDGET_RANGE_OPTIONS.find((opt) => opt.value === value)?.label || value;
}

export function getPreferredContactLabel(value: string): string {
  return (
    PREFERRED_CONTACT_OPTIONS.find((opt) => opt.value === value)?.label || value
  );
}
