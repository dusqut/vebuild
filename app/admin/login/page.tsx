import { redirect } from 'next/navigation';
import { getAdminSession, isAdminAuthConfigured } from '@/lib/auth/admin';
import AdminLoginForm from '@/components/admin/AdminLoginForm';

export const dynamic = 'force-dynamic';

export default async function AdminLoginPage() {
  const session = await getAdminSession();
  if (session) {
    redirect('/admin/leads');
  }

  const configured = isAdminAuthConfigured();
  return <AdminLoginForm configured={configured} />;
}
