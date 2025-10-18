import { Metadata } from 'next';
import { Suspense } from 'react';
import StaffManagement from '@/components/admin/StaffManagement';

export const metadata: Metadata = {
  title: 'Staff Management - Admin Dashboard',
  description: 'Manage your team members and their roles',
};

function StaffContent() {
  return (
    <div className="p-6">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Staff Management</h1>
        <p className="text-gray-600">Manage your team members and their roles</p>
      </div>
      
      <StaffManagement />
    </div>
  );
}

export default function AdminStaffPage() {
  return (
    <Suspense fallback={<div>Loading staff management...</div>}>
      <StaffContent />
    </Suspense>
  );
}