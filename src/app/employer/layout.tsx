import { redirect } from 'next/navigation';
import { getOrSyncCurrentUser } from '@/lib/auth-helpers';

export default async function EmployerLayout({ children }: { children: React.ReactNode }) {
  const user = await getOrSyncCurrentUser();

  if (user?.role !== 'EMPLOYER' && user?.role !== 'ADMIN') {
    redirect('/student');
  }

  return children;
}
