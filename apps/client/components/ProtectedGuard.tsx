'use client';

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { getToken } from '@vehiclerental/api';

type Props = {
  children: React.ReactNode;
  fallback?: React.ReactNode;
};

/**
 * ProtectedGuard
 * - renders children if token exists
 * - otherwise redirects to /login
 *
 * Use at top of client-only pages:
 * <ProtectedGuard><YourProtectedPage /></ProtectedGuard>
 */
const ProtectedGuard: React.FC<Props> = ({ children, fallback = null }) => {
  const router = useRouter();
  const [authChecked, setAuthChecked] = useState(false);

  useEffect(() => {
    const token = getToken();
    if (!token) {
      router.replace('/signin');
      return;
    }
    setAuthChecked(true);
  }, [router]);

  if (!authChecked) return <>{fallback}</>;
  return <>{children}</>;
};

export default ProtectedGuard;
