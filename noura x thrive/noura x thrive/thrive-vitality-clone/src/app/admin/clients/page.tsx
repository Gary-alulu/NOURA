import { Metadata } from 'next';
import { Suspense } from 'react';
import ClientManagement from '@/components/admin/ClientManagement';

export const metadata: Metadata = {
  title: 'Client Management - Admin Dashboard',
  description: 'Manage your clients and their booking history',
};

export default function ClientsPage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <Suspense fallback={<div>Loading...</div>}>
        <ClientManagement />
      </Suspense>
    </div>
  );
}