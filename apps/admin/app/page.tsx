import React from 'react';
import Layout from '@vehiclerental/ui/src/components/Layout';
import { useVehicles } from '@vehiclerental/api';
import Button from '@vehiclerental/ui/src/components/Button';

export default function AdminPage() {
  const { data, isLoading } = useVehicles();

  if (isLoading) return <Layout><p>Loading...</p></Layout>;
  return (
    <Layout>
      <h1 className="text-2xl mb-4">Admin Dashboard</h1>
      <Button onClick={() => alert('Create vehicle mutation example')}>Create vehicle</Button>
      <div className="mt-4 grid gap-4">
        {data?.map((v) => (
          <div key={v.id} className="card p-4">
            <div className="flex justify-between">
              <div>
                <h3 className="font-bold">{v.vehicle_name}</h3>
                <p>{v.registration_number}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </Layout>
  );
}
