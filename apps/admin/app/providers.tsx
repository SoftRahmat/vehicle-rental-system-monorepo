'use client';

import React, { useState } from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';

/**
 * Client-only provider that constructs QueryClient on the client.
 * Must be 'use client' because QueryClient is non-serializable.
 */
export default function Providers({ children }: { children: React.ReactNode }) {
  // create QueryClient lazily and only on the client
  const [queryClient] = useState(() => new QueryClient());

  return <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>;
}
