import AdminDashboard from '@/components/AdminDashboard';
import { getAdminSessionEmail } from '@/lib/adminAuth';

export default async function AdminPage() {
  const adminEmail = await getAdminSessionEmail();
  return <AdminDashboard initialAdminEmail={adminEmail} />;
}