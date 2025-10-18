import { Metadata } from 'next';
import { Suspense } from 'react';
import PromotionalTools from '@/components/admin/PromotionalTools';

export const metadata: Metadata = {
  title: 'Promotional Tools - Admin Dashboard',
  description: 'Manage promotional campaigns, discounts, and special offers',
};

export default function PromotionsPage() {
  return (
    <Suspense fallback={<div className="flex items-center justify-center min-h-screen">Loading...</div>}>
      <PromotionalTools />
    </Suspense>
  );
}