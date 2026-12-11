import { redirect } from 'next/navigation';
import { getAdminSession } from '@/lib/auth/admin';
import { getLeadStats, listLeads } from '@/lib/leads/storage';
import LeadsDashboardClient from '@/components/admin/LeadsDashboardClient';

export const dynamic = 'force-dynamic';

export default async function AdminLeadsPage() {
  const session = await getAdminSession();
  if (!session) {
    redirect('/admin/login');
  }

  const [leads, stats] = await Promise.all([listLeads(), getLeadStats()]);

  return (
    <LeadsDashboardClient
      username={session.username}
      initialLeads={leads}
      initialStats={stats}
    />
  );
}
