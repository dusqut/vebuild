import { NextRequest, NextResponse } from 'next/server';
import { getAdminSession } from '@/lib/auth/admin';
import type { LeadStatus, ServiceDivisionId } from '@/lib/config/enquiry';
import { getLeadStats, listLeads } from '@/lib/leads/storage';
import type { LeadRecord } from '@/lib/leads/types';

function csvEscape(val: string | null | undefined): string {
  const str = String(val ?? '');
  if (/[",\r\n]/.test(str)) {
    return `"${str.replace(/"/g, '""')}"`;
  }
  return str;
}

function leadsToCsv(leads: LeadRecord[]): string {
  const header = [
    'Reference',
    'Date',
    'Status',
    'Full Name',
    'Business Name',
    'Email',
    'Phone / WhatsApp',
    'Country',
    'Service Division',
    'Package',
    'Budget',
    'Preferred Contact',
    'Source Page',
    'UTM Source',
    'Follow-Up Date',
    'Description',
    'Internal Notes',
  ];
  const rows = leads.map((l) =>
    [
      l.referenceCode,
      l.createdAt,
      l.status,
      l.fullName,
      l.businessName,
      l.email,
      l.phone,
      l.country,
      l.serviceDivision,
      l.specificPackage,
      l.budgetRange,
      l.preferredContactMethod,
      l.sourcePage,
      l.utmSource,
      l.followUpDate,
      l.projectDescription,
      l.internalNotes,
    ]
      .map(csvEscape)
      .join(',')
  );
  return [header.join(','), ...rows].join('\r\n');
}

export async function GET(request: NextRequest) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json(
      { ok: false, message: 'Unauthorized' },
      { status: 401 }
    );
  }

  try {
    const { searchParams } = new URL(request.url);
    const status = (searchParams.get('status') || 'all') as LeadStatus | 'all';
    const serviceDivision = (searchParams.get('service') || 'all') as
      | ServiceDivisionId
      | 'all';
    const search = searchParams.get('q') || '';
    const format = searchParams.get('format') || 'json';

    const [leads, stats] = await Promise.all([
      listLeads({ status, serviceDivision, search }),
      getLeadStats(),
    ]);

    if (format === 'csv') {
      const csv = leadsToCsv(leads);
      return new NextResponse(csv, {
        status: 200,
        headers: {
          'Content-Type': 'text/csv; charset=utf-8',
          'Content-Disposition': `attachment; filename="vebuild-leads-${new Date().toISOString().slice(0, 10)}.csv"`,
          'Cache-Control': 'no-store',
        },
      });
    }

    return NextResponse.json(
      { ok: true, leads, stats },
      { headers: { 'Cache-Control': 'no-store' } }
    );
  } catch (error) {
    console.error('Failed to list leads:', error);
    return NextResponse.json(
      { ok: false, message: 'Failed to load leads.' },
      { status: 500 }
    );
  }
}
