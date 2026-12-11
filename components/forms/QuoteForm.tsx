'use client';

import React, { useEffect, useRef, useState } from 'react';
import { CheckCircle2, AlertCircle, Send, Loader2 } from 'lucide-react';
import {
  BUDGET_RANGE_OPTIONS,
  COUNTRY_OPTIONS,
  PREFERRED_CONTACT_OPTIONS,
  SERVICE_DIVISION_OPTIONS,
  getServiceDivisionLabel,
  type PreferredContactMethod,
  type ServiceDivisionId,
} from '@/lib/config/enquiry';
import { getStoredAttribution, trackConversionEvent } from '@/lib/analytics';
import WhatsAppButton from '@/components/ui/WhatsAppButton';

interface QuoteFormProps {
  defaultService?: ServiceDivisionId;
  defaultPackage?: string;
  sourcePage: string;
  submitLabel?: string;
  eventName?: 'quote_submitted' | 'contact_submitted';
}

interface FormState {
  fullName: string;
  businessName: string;
  email: string;
  phone: string;
  country: string;
  serviceDivision: ServiceDivisionId | '';
  specificPackage: string;
  budgetRange: string;
  projectDescription: string;
  preferredContactMethod: PreferredContactMethod;
  companyWebsite: string; // honeypot
}

export default function QuoteForm({
  defaultService,
  defaultPackage = '',
  sourcePage,
  submitLabel = 'Submit Quote Request',
  eventName = 'quote_submitted',
}: QuoteFormProps) {
  const [form, setForm] = useState<FormState>({
    fullName: '',
    businessName: '',
    email: '',
    phone: '',
    country: 'Oman',
    serviceDivision: defaultService || '',
    specificPackage: defaultPackage,
    budgetRange: '',
    projectDescription: '',
    preferredContactMethod: 'whatsapp',
    companyWebsite: '',
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [serverError, setServerError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [confirmation, setConfirmation] = useState<{
    referenceCode: string;
    businessName: string;
    serviceLabel: string;
    acknowledgementSent: boolean;
  } | null>(null);

  const formStartedAtRef = useRef<number>(Date.now());

  // Sync URL query params (?service=...&package=...) on mount
  useEffect(() => {
    formStartedAtRef.current = Date.now();
    try {
      const params = new URLSearchParams(window.location.search);
      const serviceParam = params.get('service') as ServiceDivisionId | null;
      const packageParam = params.get('package');

      const validServices = new Set<string>(
        SERVICE_DIVISION_OPTIONS.map((o) => o.value)
      );

      setForm((prev) => ({
        ...prev,
        ...(serviceParam && validServices.has(serviceParam)
          ? { serviceDivision: serviceParam }
          : {}),
        ...(packageParam ? { specificPackage: packageParam } : {}),
      }));
    } catch {
      // ignore
    }
  }, []);

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[name];
        return next;
      });
    }
    if (serverError) setServerError(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setServerError(null);
    setErrors({});

    try {
      const attribution = getStoredAttribution();
      const response = await fetch('/api/enquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...form,
          sourcePage,
          utmSource: attribution.utmSource || null,
          utmMedium: attribution.utmMedium || null,
          utmCampaign: attribution.utmCampaign || null,
          formStartedAt: formStartedAtRef.current,
        }),
      });

      const data = await response.json();

      if (!response.ok || !data.ok) {
        if (data.errors && typeof data.errors === 'object') {
          setErrors(data.errors);
        }
        setServerError(
          data.message || 'Please check the form fields and try again.'
        );
        return;
      }

      const serviceLabel = getServiceDivisionLabel(form.serviceDivision);
      trackConversionEvent(eventName, {
        service: form.serviceDivision || 'unspecified',
        budget: form.budgetRange || 'unspecified',
        country: form.country || 'Oman',
        source_page: sourcePage,
      });

      setConfirmation({
        referenceCode: data.referenceCode,
        businessName: form.businessName,
        serviceLabel,
        acknowledgementSent: Boolean(data.notifications?.acknowledgementSent),
      });

      setForm({
        fullName: '',
        businessName: '',
        email: '',
        phone: '',
        country: 'Oman',
        serviceDivision: defaultService || '',
        specificPackage: '',
        budgetRange: '',
        projectDescription: '',
        preferredContactMethod: 'whatsapp',
        companyWebsite: '',
      });
    } catch {
      setServerError(
        'A network error occurred while submitting your enquiry. Please try again or reach us directly on WhatsApp.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  if (confirmation) {
    return (
      <div className="rounded-2xl border border-teal-200 bg-teal-50/60 p-6 sm:p-8">
        <div className="flex items-start gap-3.5">
          <CheckCircle2
            className="mt-0.5 h-6 w-6 shrink-0 text-teal-700"
            aria-hidden="true"
          />
          <div>
            <h3 className="text-xl font-bold text-slate-900">
              Enquiry Received — Reference {confirmation.referenceCode}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-700">
              Thank you for contacting VeBuild regarding{' '}
              <strong>{confirmation.businessName}</strong> (
              {confirmation.serviceLabel}). Your enquiry has been securely saved
              and routed to our team. We typically respond within one business
              day.
            </p>
            {confirmation.acknowledgementSent && (
              <p className="mt-2 text-xs font-medium text-teal-800">
                A confirmation email has also been sent to your inbox.
              </p>
            )}
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <WhatsAppButton
                label="Continue on WhatsApp"
                location="quote_confirmation"
                message={`Hello VeBuild, I just submitted enquiry ${confirmation.referenceCode} for ${confirmation.businessName} (${confirmation.serviceLabel}).`}
              />
              <button
                type="button"
                onClick={() => setConfirmation(null)}
                className="rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50"
              >
                Submit Another Enquiry
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  const inputBase =
    'mt-1.5 block w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 shadow-2xs transition-colors focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/15';
  const selectBase = `${inputBase} h-[42px] pe-8 truncate`;

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      {/* Honeypot anti-spam field — invisible to humans */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="companyWebsite">Company Website</label>
        <input
          id="companyWebsite"
          name="companyWebsite"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={form.companyWebsite}
          onChange={handleChange}
        />
      </div>

      {serverError && (
        <div
          role="alert"
          className="flex items-start gap-2.5 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-800"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
          <span>{serverError}</span>
        </div>
      )}

      {form.specificPackage && (
        <div className="flex items-center justify-between rounded-lg border border-blue-200 bg-blue-50 px-3.5 py-2.5 text-xs font-medium text-blue-900">
          <span>Selected package reference: {form.specificPackage}</span>
          <button
            type="button"
            onClick={() => setForm((prev) => ({ ...prev, specificPackage: '' }))}
            className="text-blue-700 underline hover:text-blue-900"
          >
            Clear
          </button>
        </div>
      )}

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="fullName"
            className="block text-sm font-medium text-slate-800"
          >
            Full Name <span className="text-red-600">*</span>
          </label>
          <input
            id="fullName"
            name="fullName"
            type="text"
            required
            autoComplete="name"
            placeholder="e.g. Ahmed Al-Balushi"
            value={form.fullName}
            onChange={handleChange}
            className={inputBase}
            aria-invalid={Boolean(errors.fullName)}
          />
          {errors.fullName && (
            <p className="mt-1 text-xs text-red-600">{errors.fullName}</p>
          )}
        </div>

        <div>
          <label
            htmlFor="businessName"
            className="block text-sm font-medium text-slate-800"
          >
            Business Name <span className="text-red-600">*</span>
          </label>
          <input
            id="businessName"
            name="businessName"
            type="text"
            required
            autoComplete="organization"
            placeholder="Your company or brand name"
            value={form.businessName}
            onChange={handleChange}
            className={inputBase}
            aria-invalid={Boolean(errors.businessName)}
          />
          {errors.businessName && (
            <p className="mt-1 text-xs text-red-600">{errors.businessName}</p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="email"
            className="block text-sm font-medium text-slate-800"
          >
            Email Address <span className="text-red-600">*</span>
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            autoComplete="email"
            placeholder="name@company.com"
            value={form.email}
            onChange={handleChange}
            className={inputBase}
            aria-invalid={Boolean(errors.email)}
          />
          {errors.email && (
            <p className="mt-1 text-xs text-red-600">{errors.email}</p>
          )}
        </div>

        <div>
          <label
            htmlFor="phone"
            className="block text-sm font-medium text-slate-800"
          >
            WhatsApp / Mobile Number <span className="text-red-600">*</span>
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            required
            autoComplete="tel"
            placeholder="+968 9XXX XXXX"
            value={form.phone}
            onChange={handleChange}
            className={inputBase}
            aria-invalid={Boolean(errors.phone)}
          />
          {errors.phone && (
            <p className="mt-1 text-xs text-red-600">{errors.phone}</p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="country"
            className="block text-sm font-medium text-slate-800"
          >
            Country <span className="text-red-600">*</span>
          </label>
          <select
            id="country"
            name="country"
            required
            value={form.country}
            onChange={handleChange}
            className={selectBase}
            aria-invalid={Boolean(errors.country)}
          >
            {COUNTRY_OPTIONS.map((country) => (
              <option key={country} value={country}>
                {country}
              </option>
            ))}
          </select>
          {errors.country && (
            <p className="mt-1 text-xs text-red-600">{errors.country}</p>
          )}
        </div>

        <div>
          <label
            htmlFor="serviceDivision"
            className="block text-sm font-medium text-slate-800"
          >
            Required Service <span className="text-red-600">*</span>
          </label>
          <select
            id="serviceDivision"
            name="serviceDivision"
            required
            value={form.serviceDivision}
            onChange={handleChange}
            className={selectBase}
            aria-invalid={Boolean(errors.serviceDivision)}
          >
            <option value="">Select a service division</option>
            {SERVICE_DIVISION_OPTIONS.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
          {errors.serviceDivision && (
            <p className="mt-1 text-xs text-red-600">{errors.serviceDivision}</p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="budgetRange"
            className="block text-sm font-medium text-slate-800"
          >
            Estimated Budget <span className="text-red-600">*</span>
          </label>
          <select
            id="budgetRange"
            name="budgetRange"
            required
            value={form.budgetRange}
            onChange={handleChange}
            className={selectBase}
            aria-invalid={Boolean(errors.budgetRange)}
          >
            <option value="">Select estimated budget range</option>
            {BUDGET_RANGE_OPTIONS.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
          {errors.budgetRange && (
            <p className="mt-1 text-xs text-red-600">{errors.budgetRange}</p>
          )}
        </div>

        <div>
          <span className="block text-sm font-medium text-slate-800">
            Preferred Contact Method <span className="text-red-600">*</span>
          </span>
          <div className="mt-1.5 grid grid-cols-3 gap-2">
            {PREFERRED_CONTACT_OPTIONS.map((option) => {
              const selected = form.preferredContactMethod === option.value;
              return (
                <label
                  key={option.value}
                  className={`flex cursor-pointer items-center justify-center rounded-lg border px-3 py-2.5 text-xs font-semibold transition-colors ${
                    selected
                      ? 'border-blue-700 bg-blue-50 text-blue-800'
                      : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  <input
                    type="radio"
                    name="preferredContactMethod"
                    value={option.value}
                    checked={selected}
                    onChange={handleChange}
                    className="sr-only"
                  />
                  <span>{option.label}</span>
                </label>
              );
            })}
          </div>
          {errors.preferredContactMethod && (
            <p className="mt-1 text-xs text-red-600">
              {errors.preferredContactMethod}
            </p>
          )}
        </div>
      </div>

      <div>
        <label
          htmlFor="projectDescription"
          className="block text-sm font-medium text-slate-800"
        >
          Project Description <span className="text-red-600">*</span>
        </label>
        <textarea
          id="projectDescription"
          name="projectDescription"
          required
          rows={5}
          placeholder="Tell us about your business, what you want to achieve, any existing website link, and your ideal timeline..."
          value={form.projectDescription}
          onChange={handleChange}
          className={inputBase}
          aria-invalid={Boolean(errors.projectDescription)}
        />
        {errors.projectDescription && (
          <p className="mt-1 text-xs text-red-600">
            {errors.projectDescription}
          </p>
        )}
      </div>

      <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center sm:justify-between">
        <button
          type="submit"
          disabled={isSubmitting}
          className="inline-flex items-center justify-center gap-2 rounded-lg bg-blue-700 px-6 py-3 text-sm font-semibold text-white shadow-xs transition-colors hover:bg-blue-800 disabled:cursor-not-allowed disabled:opacity-65"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              <span>Submitting...</span>
            </>
          ) : (
            <>
              <Send className="h-4 w-4" aria-hidden="true" />
              <span>{submitLabel}</span>
            </>
          )}
        </button>

        <p className="text-xs text-slate-500">
          Your enquiry is confidential and used only to respond to your request.
        </p>
      </div>
    </form>
  );
}
