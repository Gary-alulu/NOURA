import { Metadata } from 'next';
import { Suspense } from 'react';
import InventoryManagement from '@/components/admin/InventoryManagement';

export const metadata: Metadata = {
  title: 'Inventory Management - Admin Dashboard',
  description: 'Manage spa inventory and supplies',
};

export default function InventoryPage() {
  return (
    <Suspense fallback={<div className="flex items-center justify-center min-h-screen">Loading inventory...</div>}>
      <InventoryManagement />
    </Suspense>
  );
}