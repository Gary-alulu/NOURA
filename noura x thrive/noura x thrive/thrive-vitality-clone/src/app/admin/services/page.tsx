import { Metadata } from 'next';
import { Suspense } from 'react';
import ServiceManagement from '@/components/admin/ServiceManagement';

export const metadata: Metadata = {
  title: 'Service Management - Admin',
  description: 'Manage spa services and categories',
};

export default function ServicesPage() {
  return (
    <div className="p-6">
      <Suspense fallback={<div>Loading...</div>}>
        <ServiceManagement />
      </Suspense>
    </div>
  );
}