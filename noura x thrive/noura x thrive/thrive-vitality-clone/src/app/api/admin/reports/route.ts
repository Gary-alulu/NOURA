import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth/next';
import { authOptions } from '@/lib/auth';
import { client } from '@/lib/db';
import { ObjectId } from 'mongodb';

export async function GET(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    
    if (!session || session.user.role !== 'admin') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { searchParams } = new URL(request.url);
    const startDate = searchParams.get('startDate') || new Date(new Date().setDate(new Date().getDate() - 30)).toISOString();
    const endDate = searchParams.get('endDate') || new Date().toISOString();
    const reportType = searchParams.get('reportType') || 'bookings';
    const serviceId = searchParams.get('serviceId');
    const status = searchParams.get('status');

    await client.connect();
    const db = client.db('booking-app');

    let matchStage: any = {
      date: {
        $gte: new Date(startDate),
        $lte: new Date(endDate)
      }
    };

    if (serviceId) {
      matchStage.serviceId = new ObjectId(serviceId);
    }

    if (status) {
      matchStage.status = status;
    }

    let reportData: any = {};

    switch (reportType) {
      case 'bookings':
        reportData = await generateBookingsReport(db, matchStage);
        break;
      case 'revenue':
        reportData = await generateRevenueReport(db, matchStage);
        break;
      case 'customers':
        reportData = await generateCustomerReport(db, matchStage);
        break;
      case 'services':
        reportData = await generateServicesReport(db, matchStage);
        break;
      default:
        reportData = await generateBookingsReport(db, matchStage);
    }

    return NextResponse.json({ success: true, data: reportData });

  } catch (error) {
    console.error('Reports API Error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  } finally {
    await client.close();
  }
}

async function generateBookingsReport(db: any, matchStage: any) {
  const bookings = await db.collection('bookings')
    .aggregate([
      { $match: matchStage },
      {
        $group: {
          _id: null,
          totalBookings: { $sum: 1 },
          totalRevenue: { $sum: '$price' },
          totalCustomers: { $addToSet: '$clientEmail' }
        }
      },
      {
        $project: {
          _id: 0,
          totalBookings: 1,
          totalRevenue: { $round: ['$totalRevenue', 2] },
          totalCustomers: { $size: '$totalCustomers' },
          averageBookingValue: {
            $round: [
              { $divide: ['$totalRevenue', '$totalBookings'] },
              2
            ]
          }
        }
      }
    ])
    .toArray();

  const topServices = await db.collection('bookings')
    .aggregate([
      { $match: matchStage },
      {
        $lookup: {
          from: 'services',
          localField: 'serviceId',
          foreignField: '_id',
          as: 'service'
        }
      },
      { $unwind: '$service' },
      {
        $group: {
          _id: '$service.name',
          count: { $sum: 1 },
          revenue: { $sum: '$price' }
        }
      },
      { $sort: { count: -1 } },
      { $limit: 10 },
      {
        $project: {
          name: '$_id',
          count: 1,
          revenue: { $round: ['$revenue', 2] },
          _id: 0
        }
      }
    ])
    .toArray();

  const monthlyTrends = await db.collection('bookings')
    .aggregate([
      { $match: matchStage },
      {
        $group: {
          _id: {
            year: { $year: '$date' },
            month: { $month: '$date' }
          },
          bookings: { $sum: 1 },
          revenue: { $sum: '$price' }
        }
      },
      { $sort: { '_id.year': 1, '_id.month': 1 } },
      {
        $project: {
          month: {
            $concat: [
              { $arrayElemAt: [['', 'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'], '$_id.month'] },
              ' ',
              { $toString: '$_id.year' }
            ]
          },
          bookings: 1,
          revenue: { $round: ['$revenue', 2] },
          _id: 0
        }
      }
    ])
    .toArray();

  const summary = bookings[0] || {
    totalBookings: 0,
    totalRevenue: 0,
    totalCustomers: 0,
    averageBookingValue: 0
  };

  return {
    ...summary,
    topServices,
    monthlyTrends
  };
}

async function generateRevenueReport(db: any, matchStage: any) {
  const revenueByService = await db.collection('bookings')
    .aggregate([
      { $match: matchStage },
      {
        $lookup: {
          from: 'services',
          localField: 'serviceId',
          foreignField: '_id',
          as: 'service'
        }
      },
      { $unwind: '$service' },
      {
        $group: {
          _id: '$service.name',
          revenue: { $sum: '$price' },
          count: { $sum: 1 }
        }
      },
      { $sort: { revenue: -1 } },
      {
        $project: {
          service: '$_id',
          revenue: { $round: ['$revenue', 2] },
          count: 1,
          _id: 0
        }
      }
    ])
    .toArray();

  const dailyRevenue = await db.collection('bookings')
    .aggregate([
      { $match: matchStage },
      {
        $group: {
          _id: {
            $dateToString: { format: '%Y-%m-%d', date: '$date' }
          },
          revenue: { $sum: '$price' },
          bookings: { $sum: 1 }
        }
      },
      { $sort: { _id: 1 } },
      {
        $project: {
          date: '$_id',
          revenue: { $round: ['$revenue', 2] },
          bookings: 1,
          _id: 0
        }
      }
    ])
    .toArray();

  const totalRevenue = revenueByService.reduce((sum, item) => sum + item.revenue, 0);

  return {
    totalRevenue: Math.round(totalRevenue * 100) / 100,
    revenueByService,
    dailyRevenue,
    averageDailyRevenue: Math.round((totalRevenue / dailyRevenue.length) * 100) / 100
  };
}

async function generateCustomerReport(db: any, matchStage: any) {
  const customerStats = await db.collection('bookings')
    .aggregate([
      { $match: matchStage },
      {
        $group: {
          _id: '$clientEmail',
          totalBookings: { $sum: 1 },
          totalSpent: { $sum: '$price' },
          firstBooking: { $min: '$date' },
          lastBooking: { $max: '$date' }
        }
      },
      {
        $project: {
          email: '$_id',
          totalBookings: 1,
          totalSpent: { $round: ['$totalSpent', 2] },
          firstBooking: 1,
          lastBooking: 1,
          _id: 0
        }
      },
      { $sort: { totalSpent: -1 } },
      { $limit: 50 }
    ])
    .toArray();

  const newVsReturning = await db.collection('bookings')
    .aggregate([
      { $match: matchStage },
      {
        $group: {
          _id: '$clientEmail',
          bookingCount: { $sum: 1 },
          firstBooking: { $min: '$date' }
        }
      },
      {
        $group: {
          _id: {
            $cond: [
              { $eq: ['$bookingCount', 1] },
              'new',
              'returning'
            ]
          },
          count: { $sum: 1 }
        }
      },
      {
        $project: {
          type: '$_id',
          count: 1,
          _id: 0
        }
      }
    ])
    .toArray();

  const totalCustomers = customerStats.length;
  const totalBookings = customerStats.reduce((sum, customer) => sum + customer.totalBookings, 0);
  const averageBookingsPerCustomer = Math.round((totalBookings / totalCustomers) * 100) / 100;

  return {
    totalCustomers,
    totalBookings,
    averageBookingsPerCustomer,
    customerStats,
    newVsReturning
  };
}

async function generateServicesReport(db: any, matchStage: any) {
  const servicePerformance = await db.collection('bookings')
    .aggregate([
      { $match: matchStage },
      {
        $lookup: {
          from: 'services',
          localField: 'serviceId',
          foreignField: '_id',
          as: 'service'
        }
      },
      { $unwind: '$service' },
      {
        $group: {
          _id: '$serviceId',
          serviceName: { $first: '$service.name' },
          totalBookings: { $sum: 1 },
          totalRevenue: { $sum: '$price' },
          averagePrice: { $avg: '$price' }
        }
      },
      { $sort: { totalBookings: -1 } },
      {
        $project: {
          serviceId: '$_id',
          serviceName: 1,
          totalBookings: 1,
          totalRevenue: { $round: ['$totalRevenue', 2] },
          averagePrice: { $round: ['$averagePrice', 2] },
          _id: 0
        }
      }
    ])
    .toArray();

  const statusDistribution = await db.collection('bookings')
    .aggregate([
      { $match: matchStage },
      {
        $lookup: {
          from: 'services',
          localField: 'serviceId',
          foreignField: '_id',
          as: 'service'
        }
      },
      { $unwind: '$service' },
      {
        $group: {
          _id: {
            service: '$service.name',
            status: '$status'
          },
          count: { $sum: 1 }
        }
      },
      {
        $group: {
          _id: '$_id.service',
          statuses: {
            $push: {
              status: '$_id.status',
              count: '$count'
            }
          },
          total: { $sum: '$count' }
        }
      },
      {
        $project: {
          service: '$_id',
          statuses: 1,
          total: 1,
          _id: 0
        }
      }
    ])
    .toArray();

  return {
    servicePerformance,
    statusDistribution,
    totalServices: servicePerformance.length
  };
}