'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function LegacyJobsPage() {
  const router = useRouter();

  useEffect(() => {
    router.replace('/student/jobs');
  }, [router]);

  return (
    <div className="py-20 text-center text-xs font-bold text-slate-400">
      Redirecting to Jobs Directory...
    </div>
  );
}
