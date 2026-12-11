'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  Download,
  LogOut,
  RefreshCw,
  Search,
  MessageCircle,
  Mail,
  Trash2,
  Save,
  CheckCircle2,
  Database,
  ExternalLink,
} from 'lucide-react';
import {
  LEAD_STATUSES,
  SERVICE_DIVISION_OPTIONS,
  getBudgetRangeLabel,
  getPreferredContactLabel,
  getServiceDivisionLabel,
  type LeadStatus,
} from '@/lib/config/enquiry';
import type { LeadRecord, LeadStats } from '@/lib/leads/types';

interface LeadsDashboardClientProps {
  username: string;
  initialLeads: LeadRecord[];
  initialStats: LeadStats;
}

const STATUS_BADGE_CLASSES: Record<LeadStatus, string> = {
  New: 'bg-blue-50 text-blue-800 border-blue-200',
  Contacted: 'bg-amber-50 text-amber-800 border-amber-200',
  Qualified: 'bg-indigo-50 text-indigo-800 border-indigo-200',
  'Proposal Sent': 'bg-purple-50 text-purple-800 border-purple-200',
  Won: 'bg-teal-50 text-teal-800 border-teal-200',
  Lost: 'bg-slate-100 text-slate-600 border-slate-200',
};

export default function LeadsDashboardClient({
  username,
  initialLeads,
  initialStats,
}: LeadsDashboardClientProps) {
  const router = useRouter();
  const [leads, setLeads] = useState<LeadRecord[]>(initialLeads);
  const [stats, setStats] = useState<LeadStats>(initialStats);
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [serviceFilter, setServiceFilter] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedId, setSelectedId] = useState<string | null>(
    initialLeads[0]?.id ?? null
  );
  const [isLoading, setIsLoading] = useState(false);
  const [savingId, setSavingId] = useState<string | null>(null);
  const [saveFeedback, setSaveFeedback] = useState<string | null>(null);

  const selectedLead = useMemo(
    () => leads.find((l) => l.id === selectedId) ?? null,
    [leads, selectedId]
  );

  const [draftStatus, setDraftStatus] = useState<LeadStatus>(
    selectedLead?.status ?? 'New'
  );
  const [draftNotes, setDraftNotes] = useState<string>(
    selectedLead?.internalNotes ?? ''
  );
  const [draftFollowUp, setDraftFollowUp] = useState<string>(
    selectedLead?.followUpDate ?? ''
  );

  const selectLead = (lead: LeadRecord) => {
    setSelectedId(lead.id);
    setDraftStatus(lead.status);
    setDraftNotes(lead.internalNotes);
    setDraftFollowUp(lead.followUpDate ?? '');
    setSaveFeedback(null);
  };

  const refreshLeads = async (
    nextStatus = statusFilter,
    nextService = serviceFilter,
    nextQuery = searchQuery
  ) => {
    setIsLoading(true);
    try {
      const params = new URLSearchParams();
      if (nextStatus !== 'all') params.set('status', nextStatus);
      if (nextService !== 'all') params.set('service', nextService);
      if (nextQuery.trim()) params.set('q', nextQuery.trim());

      const res = await fetch(`/api/admin/leads?${params.toString()}`, {
        cache: 'no-store',
      });
      if (res.status === 401) {
        router.push('/admin/login');
        return;
      }
      const data = await res.json();
      if (data.ok) {
        setLeads(data.leads);
        setStats(data.stats);
        if (
          selectedId &&
          !data.leads.some((item: LeadRecord) => item.id === selectedId)
        ) {
          const first = data.leads[0] ?? null;
          setSelectedId(first?.id ?? null);
          if (first) {
            setDraftStatus(first.status);
            setDraftNotes(first.internalNotes);
            setDraftFollowUp(first.followUpDate ?? '');
          }
        }
      }
    } finally {
      setIsLoading(false);
    }
  };

  const handleSaveSelected = async () => {
    if (!selectedLead) return;
    setSavingId(selectedLead.id);
    setSaveFeedback(null);

    try {
      const res = await fetch(`/api/admin/leads/${selectedLead.id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          status: draftStatus,
          internalNotes: draftNotes,
          followUpDate: draftFollowUp || null,
        }),
      });
      const data = await res.json();
      if (res.ok && data.ok) {
        setLeads((prev) =>
          prev.map((item) => (item.id === selectedLead.id ? data.lead : item))
        );
        setSaveFeedback('Changes saved.');
        await refreshLeads();
      }
    } finally {
      setSavingId(null);
    }
  };

  const handleDeleteLead = async (id: string) => {
    const confirmed = window.confirm(
      'Permanently delete this lead record? This action cannot be undone.'
    );
    if (!confirmed) return;

    const res = await fetch(`/api/admin/leads/${id}`, { method: 'DELETE' });
    if (res.ok) {
      setSelectedId(null);
      await refreshLeads();
    }
  };

  const handleLogout = async () => {
    await fetch('/api/admin/auth/logout', { method: 'POST' });
    router.push('/admin/login');
    router.refresh();
  };

  const replyWhatsAppHref = (lead: LeadRecord) => {
    const digits = lead.phone.replace(/[^\d]/g, '');
    if (digits.length < 8) return null;
    const msg = `Hello ${lead.fullName}, thank you for contacting VeBuild regarding ${lead.businessName} (${lead.referenceCode}).`;
    return `https://wa.me/${digits}?text=${encodeURIComponent(msg)}`;
  };

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Top Admin Header */}
      <header className="border-b border-slate-200 bg-slate-900 text-white">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-600 text-sm font-bold">
              VB
            </span>
            <div>
              <h1 className="text-base font-bold leading-tight">
                VeBuild Lead Management
              </h1>
              <p className="text-xs text-slate-400">
                Signed in as {username} · Storage:{' '}
                <span className="text-teal-300">
                  {stats.storageMode === 'supabase'
                    ? 'Supabase PostgreSQL'
                    : 'Local File Store'}
                </span>
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 text-xs font-semibold">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 px-3 py-2 text-slate-200 hover:bg-slate-800"
            >
              <span>View Live Site</span>
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
            <button
              type="button"
              onClick={() => {
                window.location.assign('/api/admin/leads?format=csv');
              }}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 px-3 py-2 text-slate-200 hover:bg-slate-800"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Export CSV</span>
            </button>
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 rounded-lg bg-slate-800 px-3 py-2 text-slate-200 hover:bg-red-700 hover:text-white"
            >
              <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Sign Out</span>
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {/* Storage Notice when using local file */}
        {stats.storageMode === 'local-file' && (
          <div className="mb-6 flex items-start gap-3 rounded-xl border border-blue-200 bg-blue-50 p-4 text-xs leading-relaxed text-blue-900">
            <Database className="mt-0.5 h-4 w-4 shrink-0 text-blue-700" aria-hidden="true" />
            <p>
              <strong>Local File Storage Active:</strong> Enquiries are
              currently persisted to local JSON storage. For production
              deployments on Vercel serverless, configure{' '}
              <code className="font-mono">SUPABASE_URL</code> and{' '}
              <code className="font-mono">SUPABASE_SERVICE_ROLE_KEY</code> using{' '}
              <code className="font-mono">supabase/schema.sql</code>.
            </p>
          </div>
        )}

        {/* KPI Summary Cards */}
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          <div className="rounded-xl border border-slate-200 bg-white p-4">
            <p className="text-xs font-medium text-slate-500">Total Leads</p>
            <p className="mt-1 text-2xl font-bold text-slate-900">
              {stats.total}
            </p>
          </div>
          {(['New', 'Contacted', 'Qualified', 'Proposal Sent', 'Won'] as LeadStatus[]).map(
            (st) => (
              <div
                key={st}
                className="rounded-xl border border-slate-200 bg-white p-4"
              >
                <p className="text-xs font-medium text-slate-500">{st}</p>
                <p className="mt-1 text-2xl font-bold text-slate-900">
                  {stats.byStatus[st] ?? 0}
                </p>
              </div>
            )
          )}
        </div>

        {/* Filters */}
        <div className="mt-6 flex flex-col gap-3 rounded-xl border border-slate-200 bg-white p-4 md:flex-row md:items-center">
          <div className="relative flex-1">
            <Search
              className="pointer-events-none absolute start-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
              aria-hidden="true"
            />
            <input
              type="search"
              placeholder="Search name, business, reference, email, or notes..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  refreshLeads(statusFilter, serviceFilter, searchQuery);
                }
              }}
              className="w-full rounded-lg border border-slate-300 py-2 pe-3 ps-9 text-sm text-slate-900 focus:border-blue-600 focus:outline-none"
            />
          </div>

          <select
            aria-label="Filter by status"
            value={statusFilter}
            onChange={(e) => {
              setStatusFilter(e.target.value);
              refreshLeads(e.target.value, serviceFilter, searchQuery);
            }}
            className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-800"
          >
            <option value="all">All Statuses</option>
            {LEAD_STATUSES.map((st) => (
              <option key={st} value={st}>
                {st}
              </option>
            ))}
          </select>

          <select
            aria-label="Filter by service division"
            value={serviceFilter}
            onChange={(e) => {
              setServiceFilter(e.target.value);
              refreshLeads(statusFilter, e.target.value, searchQuery);
            }}
            className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-800"
          >
            <option value="all">All Service Divisions</option>
            {SERVICE_DIVISION_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>

          <button
            type="button"
            onClick={() => refreshLeads()}
            disabled={isLoading}
            className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-slate-900 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700 disabled:opacity-60"
          >
            <RefreshCw
              className={`h-4 w-4 ${isLoading ? 'animate-spin' : ''}`}
              aria-hidden="true"
            />
            <span>Refresh</span>
          </button>
        </div>

        {/* Main Master-Detail Split */}
        <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Leads List */}
          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
              <div className="border-b border-slate-200 bg-slate-50 px-4 py-3 text-xs font-semibold uppercase tracking-wider text-slate-500">
                Enquiries ({leads.length})
              </div>

              {leads.length === 0 ? (
                <div className="p-8 text-center text-sm text-slate-500">
                  No enquiries match your current filters.
                </div>
              ) : (
                <ul className="max-h-[680px] divide-y divide-slate-100 overflow-y-auto">
                  {leads.map((lead) => {
                    const isSelected = lead.id === selectedId;
                    return (
                      <li key={lead.id}>
                        <button
                          type="button"
                          onClick={() => selectLead(lead)}
                          className={`w-full p-4 text-start transition-colors ${
                            isSelected ? 'bg-blue-50/70' : 'hover:bg-slate-50'
                          }`}
                        >
                          <div className="flex items-start justify-between gap-2">
                            <p className="text-sm font-bold text-slate-900">
                              {lead.businessName}
                            </p>
                            <span
                              className={`shrink-0 rounded-full border px-2 py-0.5 text-[11px] font-semibold ${STATUS_BADGE_CLASSES[lead.status]}`}
                            >
                              {lead.status}
                            </span>
                          </div>
                          <p className="mt-1 text-xs font-medium text-slate-700">
                            {lead.fullName} · {lead.country}
                          </p>
                          <p className="mt-1 truncate text-xs text-slate-500">
                            {getServiceDivisionLabel(lead.serviceDivision)}
                          </p>
                          <div className="mt-2 flex items-center justify-between text-[11px] text-slate-400">
                            <span className="font-mono">{lead.referenceCode}</span>
                            <span>
                              {new Date(lead.createdAt).toLocaleDateString('en-US', {
                                month: 'short',
                                day: 'numeric',
                                year: 'numeric',
                              })}
                            </span>
                          </div>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>
          </div>

          {/* Lead Detail & Management Panel */}
          <div className="lg:col-span-7">
            {selectedLead ? (
              <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-2xs">
                <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-100 pb-5">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-xs font-semibold text-blue-700">
                        {selectedLead.referenceCode}
                      </span>
                      <span
                        className={`rounded-full border px-2.5 py-0.5 text-xs font-semibold ${STATUS_BADGE_CLASSES[selectedLead.status]}`}
                      >
                        {selectedLead.status}
                      </span>
                    </div>
                    <h2 className="mt-1.5 text-xl font-bold text-slate-900">
                      {selectedLead.businessName}
                    </h2>
                    <p className="text-sm text-slate-600">
                      {selectedLead.fullName} · {selectedLead.country}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {replyWhatsAppHref(selectedLead) && (
                      <a
                        href={replyWhatsAppHref(selectedLead)!}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-lg bg-teal-700 px-3.5 py-2 text-xs font-semibold text-white hover:bg-teal-800"
                      >
                        <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>WhatsApp</span>
                      </a>
                    )}
                    <a
                      href={`mailto:${selectedLead.email}?subject=${encodeURIComponent(`Re: Your VeBuild Enquiry (${selectedLead.referenceCode})`)}`}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-800 hover:bg-slate-50"
                    >
                      <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Email</span>
                    </a>
                  </div>
                </div>

                {/* Metadata Grid */}
                <dl className="mt-5 grid grid-cols-1 gap-4 text-sm sm:grid-cols-2">
                  <div>
                    <dt className="text-xs font-medium text-slate-500">Email</dt>
                    <dd className="mt-0.5 font-medium text-slate-900">
                      {selectedLead.email}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs font-medium text-slate-500">
                      WhatsApp / Phone
                    </dt>
                    <dd className="mt-0.5 font-medium text-slate-900">
                      {selectedLead.phone}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs font-medium text-slate-500">
                      Requested Service
                    </dt>
                    <dd className="mt-0.5 font-medium text-slate-900">
                      {getServiceDivisionLabel(selectedLead.serviceDivision)}
                      {selectedLead.specificPackage
                        ? ` (${selectedLead.specificPackage})`
                        : ''}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs font-medium text-slate-500">
                      Estimated Budget
                    </dt>
                    <dd className="mt-0.5 font-medium text-slate-900">
                      {getBudgetRangeLabel(selectedLead.budgetRange)}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs font-medium text-slate-500">
                      Preferred Contact
                    </dt>
                    <dd className="mt-0.5 font-medium text-slate-900">
                      {getPreferredContactLabel(
                        selectedLead.preferredContactMethod
                      )}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs font-medium text-slate-500">
                      Source / Attribution
                    </dt>
                    <dd className="mt-0.5 text-xs text-slate-700">
                      {selectedLead.sourcePage}
                      {selectedLead.utmSource
                        ? ` · UTM: ${selectedLead.utmSource}/${selectedLead.utmMedium ?? '-'}`
                        : ''}
                    </dd>
                  </div>
                </dl>

                {/* Project Description */}
                <div className="mt-5 rounded-xl border border-slate-200 bg-slate-50 p-4">
                  <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                    Project Description
                  </p>
                  <p className="mt-2 whitespace-pre-wrap text-sm leading-relaxed text-slate-800">
                    {selectedLead.projectDescription}
                  </p>
                </div>

                {/* CRM Controls */}
                <div className="mt-6 space-y-4 border-t border-slate-200 pt-5">
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="lead-status"
                        className="block text-xs font-semibold uppercase tracking-wider text-slate-600"
                      >
                        Lead Status
                      </label>
                      <select
                        id="lead-status"
                        value={draftStatus}
                        onChange={(e) =>
                          setDraftStatus(e.target.value as LeadStatus)
                        }
                        className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900"
                      >
                        {LEAD_STATUSES.map((st) => (
                          <option key={st} value={st}>
                            {st}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="lead-followup"
                        className="block text-xs font-semibold uppercase tracking-wider text-slate-600"
                      >
                        Next Follow-Up Date
                      </label>
                      <input
                        id="lead-followup"
                        type="date"
                        value={draftFollowUp}
                        onChange={(e) => setDraftFollowUp(e.target.value)}
                        className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="lead-notes"
                      className="block text-xs font-semibold uppercase tracking-wider text-slate-600"
                    >
                      Internal Notes &amp; Follow-Up Log
                    </label>
                    <textarea
                      id="lead-notes"
                      rows={4}
                      value={draftNotes}
                      onChange={(e) => setDraftNotes(e.target.value)}
                      placeholder="Record call notes, proposal scope, quoted OMR figure, or next steps..."
                      className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-blue-600 focus:outline-none"
                    />
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                    <div className="flex items-center gap-3">
                      <button
                        type="button"
                        onClick={handleSaveSelected}
                        disabled={savingId === selectedLead.id}
                        className="inline-flex items-center gap-2 rounded-lg bg-blue-700 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-800 disabled:opacity-60"
                      >
                        <Save className="h-4 w-4" aria-hidden="true" />
                        <span>
                          {savingId === selectedLead.id
                            ? 'Saving...'
                            : 'Save Changes'}
                        </span>
                      </button>

                      {saveFeedback && (
                        <span className="inline-flex items-center gap-1 text-xs font-semibold text-teal-700">
                          <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                          {saveFeedback}
                        </span>
                      )}
                    </div>

                    <button
                      type="button"
                      onClick={() => handleDeleteLead(selectedLead.id)}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-red-200 px-3 py-2 text-xs font-semibold text-red-700 hover:bg-red-50"
                    >
                      <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Delete Lead</span>
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-12 text-center text-sm text-slate-500">
                Select an enquiry from the list to inspect details, update its
                pipeline status, or log internal follow-up notes.
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
