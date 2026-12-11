import {
  BUDGET_RANGE_OPTIONS,
  LEAD_STATUSES,
  PREFERRED_CONTACT_OPTIONS,
  SERVICE_DIVISION_OPTIONS,
  type LeadStatus,
  type PreferredContactMethod,
  type ServiceDivisionId,
} from '../config/enquiry';
import type { CreateLeadInput, UpdateLeadInput } from './types';

export interface ValidationResult<T> {
  ok: boolean;
  data?: T;
  errors?: Record<string, string>;
  spamDetected?: boolean;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_REGEX = /^[+\d()\-\s]{7,25}$/;

function cleanString(value: unknown, maxLength: number): string {
  if (typeof value !== 'string') return '';
  return value.trim().replace(/\0/g, '').slice(0, maxLength);
}

function cleanOptionalString(value: unknown, maxLength: number): string | null {
  const cleaned = cleanString(value, maxLength);
  return cleaned.length > 0 ? cleaned : null;
}

export function validateCreateLeadPayload(
  raw: unknown
): ValidationResult<CreateLeadInput> {
  if (!raw || typeof raw !== 'object') {
    return { ok: false, errors: { _form: 'Invalid request payload.' } };
  }

  const body = raw as Record<string, unknown>;

  // Honeypot anti-spam field (must stay empty)
  const honeypot = cleanString(body.companyWebsite, 120);
  if (honeypot.length > 0) {
    return { ok: false, spamDetected: true };
  }

  // Optional minimum form dwell time (reject obvious instant bot posts < 1.2s)
  if (typeof body.formStartedAt === 'number' && Number.isFinite(body.formStartedAt)) {
    const elapsed = Date.now() - body.formStartedAt;
    if (elapsed >= 0 && elapsed < 1200) {
      return { ok: false, spamDetected: true };
    }
  }

  const fullName = cleanString(body.fullName, 120);
  const businessName = cleanString(body.businessName, 150);
  const email = cleanString(body.email, 160).toLowerCase();
  const phone = cleanString(body.phone, 30);
  const country = cleanString(body.country, 80);
  const serviceDivision = cleanString(body.serviceDivision, 50) as ServiceDivisionId;
  const specificPackage = cleanOptionalString(body.specificPackage, 120);
  const budgetRange = cleanString(body.budgetRange, 60);
  const projectDescription = cleanString(body.projectDescription, 4000);
  const preferredContactMethod = cleanString(
    body.preferredContactMethod,
    30
  ) as PreferredContactMethod;
  const sourcePage = cleanString(body.sourcePage, 200) || '/get-a-quote';
  const utmSource = cleanOptionalString(body.utmSource, 100);
  const utmMedium = cleanOptionalString(body.utmMedium, 100);
  const utmCampaign = cleanOptionalString(body.utmCampaign, 120);

  const errors: Record<string, string> = {};

  if (fullName.length < 2) {
    errors.fullName = 'Please enter your full name.';
  }

  if (businessName.length < 2) {
    errors.businessName = 'Please enter your business or organisation name.';
  }

  if (!email || !EMAIL_REGEX.test(email)) {
    errors.email = 'Please enter a valid business or personal email address.';
  }

  if (!phone || !PHONE_REGEX.test(phone)) {
    errors.phone = 'Please enter a valid WhatsApp or mobile number (with country code).';
  }

  if (country.length < 2) {
    errors.country = 'Please select or enter your country.';
  }

  const validServices = new Set<string>(
    SERVICE_DIVISION_OPTIONS.map((o) => o.value)
  );
  if (!validServices.has(serviceDivision)) {
    errors.serviceDivision = 'Please select a required service division.';
  }

  const validBudgets = new Set<string>(BUDGET_RANGE_OPTIONS.map((o) => o.value));
  if (!validBudgets.has(budgetRange)) {
    errors.budgetRange = 'Please select an estimated budget range.';
  }

  if (projectDescription.length < 15) {
    errors.projectDescription =
      'Please share a short summary of your project or challenge (at least 15 characters).';
  }

  const validContactMethods = new Set<string>(
    PREFERRED_CONTACT_OPTIONS.map((o) => o.value)
  );
  if (!validContactMethods.has(preferredContactMethod)) {
    errors.preferredContactMethod = 'Please choose your preferred contact method.';
  }

  if (Object.keys(errors).length > 0) {
    return { ok: false, errors };
  }

  return {
    ok: true,
    data: {
      fullName,
      businessName,
      email,
      phone,
      country,
      serviceDivision,
      specificPackage,
      budgetRange,
      projectDescription,
      preferredContactMethod,
      sourcePage,
      utmSource,
      utmMedium,
      utmCampaign,
    },
  };
}

export function validateUpdateLeadPayload(
  raw: unknown
): ValidationResult<UpdateLeadInput> {
  if (!raw || typeof raw !== 'object') {
    return { ok: false, errors: { _form: 'Invalid update payload.' } };
  }

  const body = raw as Record<string, unknown>;
  const errors: Record<string, string> = {};
  const data: UpdateLeadInput = {};

  if (body.status !== undefined) {
    const status = cleanString(body.status, 30) as LeadStatus;
    if (!(LEAD_STATUSES as readonly string[]).includes(status)) {
      errors.status = 'Invalid lead status.';
    } else {
      data.status = status;
    }
  }

  if (body.internalNotes !== undefined) {
    data.internalNotes = cleanString(body.internalNotes, 5000);
  }

  if (body.followUpDate !== undefined) {
    if (body.followUpDate === null || body.followUpDate === '') {
      data.followUpDate = null;
    } else {
      const dateStr = cleanString(body.followUpDate, 32);
      if (!/^\d{4}-\d{2}-\d{2}$/.test(dateStr)) {
        errors.followUpDate = 'Follow-up date must be in YYYY-MM-DD format.';
      } else {
        data.followUpDate = dateStr;
      }
    }
  }

  if (Object.keys(errors).length > 0) {
    return { ok: false, errors };
  }

  return { ok: true, data };
}

export function escapeHtml(input: string): string {
  return input
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}
