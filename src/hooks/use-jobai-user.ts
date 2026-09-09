'use client';

import { useEffect, useState } from 'react';

export type AppRole = 'STUDENT' | 'EMPLOYER' | 'ADMIN';

export function useJobAIUser() {
  const [role, setRole] = useState<AppRole>('STUDENT');
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    let active = true;
    fetch('/api/user/me')
      .then((response) => (response.ok ? response.json() : null))
      .then((data) => {
        if (active && data?.user?.role) setRole(data.user.role as AppRole);
      })
      .catch(() => undefined)
      .finally(() => {
        if (active) setLoaded(true);
      });

    return () => {
      active = false;
    };
  }, []);

  return { role, loaded, isEmployer: role === 'EMPLOYER', isAdmin: role === 'ADMIN' };
}
