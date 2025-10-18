import { Metadata } from 'next';
import { Suspense } from 'react';
import ReportsDashboard from '@/components/admin/ReportsDashboard';

export const metadata: Metadata = {
  title: 'Reports & Analytics - Admin',
  description: 'View business analytics and reports',
};

export default function ReportsPage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <Suspense fallback={<div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600"></div>
      </div>}>
        <ReportsDashboard />
      </Suspense>
    </div>
  );
}