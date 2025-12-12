'use client';

import React from 'react';
import { useRouter } from 'next/navigation';
import { clearAuth } from '@vehiclerental/api';
import Button from '@vehiclerental/ui/src/components/Button';

const LogoutButton: React.FC = () => {
  const router = useRouter();
  const onLogout = () => {
    clearAuth();
    // optional: clear query cache / react-query state by reloading or programmatic invalidation
    router.push('/signin');
  };
  return <Button variant="ghost" onClick={onLogout}>Logout</Button>;
};

export default LogoutButton;
