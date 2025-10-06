import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import clientPromise from '@/lib/mongodb';

export async function GET(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    if (!session) {
      return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });
    }

    const client = await clientPromise;
    const db = client.db('thrive-vitality');
    
    // Fetch all services with category information
    const services = await db.collection('services')
      .aggregate([
        {
          $lookup: {
            from: 'servicecategories',
            localField: 'category',
            foreignField: '_id',
            as: 'categoryInfo'
          }
        },
        {
          $unwind: {
            path: '$categoryInfo',
            preserveNullAndEmptyArrays: true
          }
        },
        {
          $lookup: {
            from: 'bookings',
            localField: '_id',
            foreignField: 'serviceId',
            as: 'bookings'
          }
        },
        {
          $project: {
            name: 1,
            description: 1,
            category: { $ifNull: ['$categoryInfo.name', 'Uncategorized'] },
            price: 1,
            duration: 1,
            isActive: 1,
            isFeatured: 1,
            tags: 1,
            createdAt: 1,
            updatedAt: 1,
            bookingCount: { $size: '$bookings' },
            completedBookings: {
              $size: {
                $filter: {
                  input: '$bookings',
                  as: 'booking',
                  cond: { $eq: ['$$booking.status', 'completed'] }
                }
              }
            },
            totalRevenue: {
              $sum: {
                $filter: {
                  input: '$bookings',
                  as: 'booking',
                  cond: { $eq: ['$$booking.status', 'completed'] }
                }
              }
            },
            averageRating: { $avg: '$bookings.rating' }
          }
        },
        {
          $sort: { name: 1 }
        }
      ])
      .toArray();

    // Generate CSV content
    const headers = [
      'Service Name',
      'Description',
      'Category',
      'Price ($)',
      'Duration (min)',
      'Status',
      'Featured',
      'Tags',
      'Booking Count',
      'Completed Bookings',
      'Total Revenue ($)',
      'Average Rating',
      'Created Date',
      'Last Updated'
    ];

    const csvContent = [
      headers.join(','),
      ...services.map(service => [
        `"${service.name.replace(/"/g, '""')}"`,
        `"${(service.description || '').replace(/"/g, '""')}"`,
        `"${service.category}"`,
        service.price || 0,
        service.duration || 0,
        service.isActive ? 'Active' : 'Inactive',
        service.isFeatured ? 'Yes' : 'No',
        `"${(service.tags || []).join(', ')}"`,
        service.bookingCount,
        service.completedBookings,
        service.totalRevenue || 0,
        service.averageRating ? service.averageRating.toFixed(1) : 'N/A',
        new Date(service.createdAt).toLocaleDateString(),
        new Date(service.updatedAt).toLocaleDateString()
      ].join(','))
    ].join('\n');

    // Return CSV file
    const response = new NextResponse(csvContent, {
      status: 200,
      headers: {
        'Content-Type': 'text/csv',
        'Content-Disposition': `attachment; filename="services-export-${new Date().toISOString().split('T')[0]}.csv"`
      }
    });

    return response;
  } catch (error) {
    console.error('Service export error:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to export services' },
      { status: 500 }
    );
  }
}