'use client';

import React from 'react';
import { useQuery } from '@tanstack/react-query';
import { get } from '@vehiclerental/api';
import type { User } from '@vehiclerental/types';
import Layout from '@vehiclerental/ui/src/components/Layout';
import LogoutButton from '../../components/LogoutButton';
import Button from '@vehiclerental/ui/src/components/Button';

type MeResponse = User;

/**
 * Fetch current user (calls GET /auth/me)
 * If your backend uses a different route, change 'auth/me' accordingly.
 */
const fetchMe = async (): Promise<MeResponse | null> => {
  const res = await get<MeResponse>('auth/me');
  return res?.data ?? null;
};

const ProfileInner: React.FC = () => {
  const { data: user, isLoading, isError, error, refetch } = useQuery(['me'], fetchMe, {
    staleTime: 1000 * 60 * 2, // 2 minutes
  });

  if (isLoading) {
    return (
      <Layout>
        <div className="max-w-lg mx-auto p-6">
          <p className="text-center">Loading profile…</p>
        </div>
      </Layout>
    );
  }

  if (isError) {
    return (
      <Layout>
        <div className="max-w-lg mx-auto p-6">
          <div className="alert alert-error mb-4">
            <div>
              <span>Failed to load profile. {(error as any)?.message ?? ''}</span>
            </div>
          </div>
          <div className="flex gap-2">
            <Button onClick={() => refetch()}>Retry</Button>
            <LogoutButton />
          </div>
        </div>
      </Layout>
    );
  }

  if (!user) {
    return (
      <Layout>
        <div className="max-w-lg mx-auto p-6">
          <p className="text-center">No profile available.</p>
          <div className="text-center mt-4">
            <LogoutButton />
          </div>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="max-w-2xl mx-auto mt-8 bg-base-100 p-6 rounded-lg shadow">
        <div className="flex items-start justify-between">
          <div>
            <h2 className="text-2xl font-bold mb-1">{user.name}</h2>
            <p className="text-sm text-muted">{user.role}</p>
          </div>
          <div className="flex items-center gap-2">
            <LogoutButton />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
          <div>
            <h3 className="text-sm text-muted">Email</h3>
            <p className="break-words">{user.email}</p>
          </div>
          <div>
            <h3 className="text-sm text-muted">Phone</h3>
            <p>{user.phone ?? '—'}</p>
          </div>
          <div>
            <h3 className="text-sm text-muted">Member since</h3>
            <p>{/* if available in user, show created_at else placeholder */}—</p>
          </div>
          <div>
            <h3 className="text-sm text-muted">Actions</h3>
            <div className="flex gap-2">
              <Button onClick={() => refetch()}>Refresh</Button>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default ProfileInner;
