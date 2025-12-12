'use client';

import React from 'react';
import Layout from '@vehiclerental/ui/src/components/Layout';
import { useVehicles } from '@vehiclerental/api';

export default function VehiclesPage() {
  const { data, isLoading, error } = useVehicles();

  if (isLoading) return <Layout><p>Loading...</p></Layout>;
  if (error) return <Layout><p>Error loading vehicles</p></Layout>;

  return (
    <Layout>
      <h1 className="text-2xl mb-4">Vehicles</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {data?.map((v) => (
          <div key={v.id} className="card p-4 shadow">
            <h3 className="font-bold">{v.vehicle_name}</h3>
            <p>Type: {v.type}</p>
            <p>Daily: ${v.daily_rent_price}</p>
            <p>Status: {v.availability_status}</p>
          </div>
        ))}
      </div>
    </Layout>
  );
}
