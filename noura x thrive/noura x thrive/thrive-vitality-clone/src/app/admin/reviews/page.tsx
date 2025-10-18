import { Suspense } from 'react';
import ReviewManagement from '@/components/admin/ReviewManagement';

export const metadata = {
  title: 'Review Management - Admin',
  description: 'Manage customer reviews and ratings',
};

export default function ReviewsPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Suspense fallback={<div>Loading...</div>}>
        <ReviewManagement />
      </Suspense>
    </div>
  );
}