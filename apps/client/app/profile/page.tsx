'use client';

import ProtectedGuard from '../../components/ProtectedGuard';
import ProfileInner from './ProfileInner';

export default function ProfilePage() {
  return (
    <ProtectedGuard fallback={<p>Checking auth...</p>}>
      <ProfileInner />
    </ProtectedGuard>
  );
}
