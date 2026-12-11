import crypto from 'crypto';
import fs from 'fs/promises';
import path from 'path';
import { LEAD_STATUSES, type LeadStatus } from '../config/enquiry';
import type {
  CreateLeadInput,
  LeadFilters,
  LeadRecord,
  LeadStats,
  UpdateLeadInput,
} from './types';

function isSupabaseConfigured(): boolean {
  return Boolean(
    process.env.SUPABASE_URL?.trim() &&
      process.env.SUPABASE_SERVICE_ROLE_KEY?.trim()
  );
}

export function getStorageMode(): 'supabase' | 'local-file' {
  return isSupabaseConfigured() ? 'supabase' : 'local-file';
}

function generateReferenceCode(): string {
  const year = new Date().getFullYear();
  const suffix = crypto.randomBytes(2).toString('hex').toUpperCase();
  return `VB-${year}-${suffix}`;
}

function getLocalFilePath(): string {
  if (process.env.LEADS_STORAGE_PATH?.trim()) {
    return path.resolve(process.env.LEADS_STORAGE_PATH.trim());
  }
  // On Vercel serverless without Supabase, /tmp is the only writable path
  if (process.env.VERCEL) {
    return '/tmp/vebuild-leads.json';
  }
  return path.join(process.cwd(), 'data', 'leads.json');
}

// ---------- Local File Storage Adapter ----------

let fileWriteQueue: Promise<unknown> = Promise.resolve();

function withFileLock<T>(operation: () => Promise<T>): Promise<T> {
  const next = fileWriteQueue.then(operation, operation);
  fileWriteQueue = next.catch(() => undefined);
  return next;
}

async function readLocalLeads(): Promise<LeadRecord[]> {
  const filePath = getLocalFilePath();
  try {
    const raw = await fs.readFile(/*turbopackIgnore: true*/ filePath, 'utf-8');
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as LeadRecord[]) : [];
  } catch (err: unknown) {
    const code = (err as NodeJS.ErrnoException)?.code;
    if (code === 'ENOENT') return [];
    throw err;
  }
}

async function writeLocalLeads(leads: LeadRecord[]): Promise<void> {
  const filePath = getLocalFilePath();
  await fs.mkdir(/*turbopackIgnore: true*/ path.dirname(filePath), { recursive: true });
  const tmpPath = `${filePath}.${crypto.randomBytes(4).toString('hex')}.tmp`;
  await fs.writeFile(/*turbopackIgnore: true*/ tmpPath, JSON.stringify(leads, null, 2), 'utf-8');
  await fs.rename(/*turbopackIgnore: true*/ tmpPath, /*turbopackIgnore: true*/ filePath);
}

// ---------- Supabase REST Adapter ----------

interface SupabaseLeadRow {
  id: string;
  reference_code: string;
  full_name: string;
  business_name: string;
  email: string;
  phone: string;
  country: string;
  service_division: LeadRecord['serviceDivision'];
  specific_package: string | null;
  budget_range: string;
  project_description: string;
  preferred_contact_method: LeadRecord['preferredContactMethod'];
  source_page: string;
  utm_source: string | null;
  utm_medium: string | null;
  utm_campaign: string | null;
  status: LeadStatus;
  internal_notes: string;
  follow_up_date: string | null;
  created_at: string;
  updated_at: string;
}

function rowToLead(row: SupabaseLeadRow): LeadRecord {
  return {
    id: row.id,
    referenceCode: row.reference_code,
    fullName: row.full_name,
    businessName: row.business_name,
    email: row.email,
    phone: row.phone,
    country: row.country,
    serviceDivision: row.service_division,
    specificPackage: row.specific_package,
    budgetRange: row.budget_range,
    projectDescription: row.project_description,
    preferredContactMethod: row.preferred_contact_method,
    sourcePage: row.source_page,
    utmSource: row.utm_source,
    utmMedium: row.utm_medium,
    utmCampaign: row.utm_campaign,
    status: row.status,
    internalNotes: row.internal_notes ?? '',
    followUpDate: row.follow_up_date,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}

function leadToRow(lead: LeadRecord): SupabaseLeadRow {
  return {
    id: lead.id,
    reference_code: lead.referenceCode,
    full_name: lead.fullName,
    business_name: lead.businessName,
    email: lead.email,
    phone: lead.phone,
    country: lead.country,
    service_division: lead.serviceDivision,
    specific_package: lead.specificPackage,
    budget_range: lead.budgetRange,
    project_description: lead.projectDescription,
    preferred_contact_method: lead.preferredContactMethod,
    source_page: lead.sourcePage,
    utm_source: lead.utmSource,
    utm_medium: lead.utmMedium,
    utm_campaign: lead.utmCampaign,
    status: lead.status,
    internal_notes: lead.internalNotes,
    follow_up_date: lead.followUpDate,
    created_at: lead.createdAt,
    updated_at: lead.updatedAt,
  };
}

async function supabaseFetch(
  endpoint: string,
  init: RequestInit = {}
): Promise<Response> {
  const baseUrl = process.env.SUPABASE_URL!.replace(/\/$/, '');
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY!;
  const headers = new Headers(init.headers);
  headers.set('apikey', serviceKey);
  headers.set('Authorization', `Bearer ${serviceKey}`);
  if (!headers.has('Content-Type')) {
    headers.set('Content-Type', 'application/json');
  }

  return fetch(`${baseUrl}/rest/v1/${endpoint}`, {
    ...init,
    headers,
    cache: 'no-store',
  });
}

// ---------- Public Repository API ----------

export async function createLead(input: CreateLeadInput): Promise<LeadRecord> {
  const now = new Date().toISOString();
  const lead: LeadRecord = {
    id: crypto.randomUUID(),
    referenceCode: generateReferenceCode(),
    fullName: input.fullName,
    businessName: input.businessName,
    email: input.email,
    phone: input.phone,
    country: input.country,
    serviceDivision: input.serviceDivision,
    specificPackage: input.specificPackage ?? null,
    budgetRange: input.budgetRange,
    projectDescription: input.projectDescription,
    preferredContactMethod: input.preferredContactMethod,
    sourcePage: input.sourcePage,
    utmSource: input.utmSource ?? null,
    utmMedium: input.utmMedium ?? null,
    utmCampaign: input.utmCampaign ?? null,
    status: 'New',
    internalNotes: '',
    followUpDate: null,
    createdAt: now,
    updatedAt: now,
  };

  if (isSupabaseConfigured()) {
    const res = await supabaseFetch('leads', {
      method: 'POST',
      headers: { Prefer: 'return=representation' },
      body: JSON.stringify(leadToRow(lead)),
    });
    if (!res.ok) {
      const errText = await res.text();
      throw new Error(`Supabase insert failed (${res.status}): ${errText}`);
    }
    const rows = (await res.json()) as SupabaseLeadRow[];
    return rows[0] ? rowToLead(rows[0]) : lead;
  }

  return withFileLock(async () => {
    const leads = await readLocalLeads();
    leads.unshift(lead);
    await writeLocalLeads(leads);
    return lead;
  });
}

function applyFilters(leads: LeadRecord[], filters?: LeadFilters): LeadRecord[] {
  if (!filters) return leads;
  return leads.filter((lead) => {
    if (filters.status && filters.status !== 'all' && lead.status !== filters.status) {
      return false;
    }
    if (
      filters.serviceDivision &&
      filters.serviceDivision !== 'all' &&
      lead.serviceDivision !== filters.serviceDivision
    ) {
      return false;
    }
    if (filters.search && filters.search.trim().length > 0) {
      const q = filters.search.trim().toLowerCase();
      const haystack = [
        lead.referenceCode,
        lead.fullName,
        lead.businessName,
        lead.email,
        lead.phone,
        lead.country,
        lead.projectDescription,
        lead.internalNotes,
      ]
        .join(' ')
        .toLowerCase();
      if (!haystack.includes(q)) return false;
    }
    return true;
  });
}

export async function listLeads(filters?: LeadFilters): Promise<LeadRecord[]> {
  let all: LeadRecord[];
  if (isSupabaseConfigured()) {
    const res = await supabaseFetch('leads?select=*&order=created_at.desc');
    if (!res.ok) {
      const errText = await res.text();
      throw new Error(`Supabase select failed (${res.status}): ${errText}`);
    }
    const rows = (await res.json()) as SupabaseLeadRow[];
    all = rows.map(rowToLead);
  } else {
    all = await readLocalLeads();
    all.sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  }
  return applyFilters(all, filters);
}

export async function updateLead(
  id: string,
  updates: UpdateLeadInput
): Promise<LeadRecord | null> {
  const now = new Date().toISOString();

  if (isSupabaseConfigured()) {
    const patch: Record<string, unknown> = { updated_at: now };
    if (updates.status !== undefined) patch.status = updates.status;
    if (updates.internalNotes !== undefined) {
      patch.internal_notes = updates.internalNotes;
    }
    if (updates.followUpDate !== undefined) {
      patch.follow_up_date = updates.followUpDate;
    }

    const res = await supabaseFetch(
      `leads?id=eq.${encodeURIComponent(id)}`,
      {
        method: 'PATCH',
        headers: { Prefer: 'return=representation' },
        body: JSON.stringify(patch),
      }
    );
    if (!res.ok) {
      const errText = await res.text();
      throw new Error(`Supabase update failed (${res.status}): ${errText}`);
    }
    const rows = (await res.json()) as SupabaseLeadRow[];
    return rows[0] ? rowToLead(rows[0]) : null;
  }

  return withFileLock(async () => {
    const leads = await readLocalLeads();
    const index = leads.findIndex((item) => item.id === id);
    if (index === -1) return null;

    const existing = leads[index];
    const updated: LeadRecord = {
      ...existing,
      ...(updates.status !== undefined ? { status: updates.status } : {}),
      ...(updates.internalNotes !== undefined
        ? { internalNotes: updates.internalNotes }
        : {}),
      ...(updates.followUpDate !== undefined
        ? { followUpDate: updates.followUpDate }
        : {}),
      updatedAt: now,
    };

    leads[index] = updated;
    await writeLocalLeads(leads);
    return updated;
  });
}

export async function deleteLead(id: string): Promise<boolean> {
  if (isSupabaseConfigured()) {
    const res = await supabaseFetch(
      `leads?id=eq.${encodeURIComponent(id)}`,
      { method: 'DELETE' }
    );
    return res.ok;
  }

  return withFileLock(async () => {
    const leads = await readLocalLeads();
    const next = leads.filter((item) => item.id !== id);
    if (next.length === leads.length) return false;
    await writeLocalLeads(next);
    return true;
  });
}

export async function getLeadStats(): Promise<LeadStats> {
  const leads = await listLeads();
  const byStatus = LEAD_STATUSES.reduce(
    (acc, status) => {
      acc[status] = 0;
      return acc;
    },
    {} as Record<LeadStatus, number>
  );
  const byService: Record<string, number> = {};

  for (const lead of leads) {
    if (lead.status in byStatus) {
      byStatus[lead.status] += 1;
    }
    byService[lead.serviceDivision] = (byService[lead.serviceDivision] ?? 0) + 1;
  }

  return {
    total: leads.length,
    byStatus,
    byService,
    storageMode: getStorageMode(),
  };
}
