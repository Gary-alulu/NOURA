import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/app/api/auth/[...nextauth]/route';
import { MongoClient } from 'mongodb';

export async function GET(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    
    if (!session || session.user.role !== 'admin') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const client = new MongoClient(process.env.MONGODB_URI || 'mongodb://localhost:27017');
    await client.connect();
    const db = client.db('booking-app');

    // Get today's date range
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);

    // Get next 7 days range
    const nextWeek = new Date(today);
    nextWeek.setDate(nextWeek.getDate() + 7);

    // Get current month range
    const firstDayOfMonth = new Date(today.getFullYear(), today.getMonth(), 1);
    const lastDayOfMonth = new Date(today.getFullYear(), today.getMonth() + 1, 0);

    // Total bookings today
    const totalBookingsToday = await db.collection('bookings').countDocuments({
      date: { $gte: today.toISOString().split('T')[0], $lt: tomorrow.toISOString().split('T')[0] }
    });

    // Upcoming appointments (next 7 days)
    const upcomingAppointments = await db.collection('bookings').countDocuments({
      date: { $gte: today.toISOString().split('T')[0], $lte: nextWeek.toISOString().split('T')[0] },
      status: { $in: ['Pending', 'Confirmed'] }
    });

    // Most booked service this month
    const mostBookedService = await db.collection('bookings').aggregate([
      {
        $match: {
          date: { $gte: firstDayOfMonth.toISOString().split('T')[0], $lte: lastDayOfMonth.toISOString().split('T')[0] }
        }
      },
      {
        $group: {
          _id: '$serviceName',
          count: { $sum: 1 }
        }
      },
      {
        $sort: { count: -1 }
      },
      {
        $limit: 1
      }
    ]).toArray();

    // Recent notifications (last 5 logs)
    const recentLogs = await db.collection('adminLogs').find({})
      .sort({ timestamp: -1 })
      .limit(5)
      .toArray();

    // Get upcoming appointments list for the week
    const upcomingAppointmentsList = await db.collection('bookings').find({
      date: { $gte: today.toISOString().split('T')[0], $lte: nextWeek.toISOString().split('T')[0] },
      status: { $in: ['Pending', 'Confirmed'] }
    })
      .sort({ date: 1, time: 1 })
      .limit(10)
      .toArray();

    // Get today's revenue
    const todayRevenue = await db.collection('bookings').aggregate([
      {
        $match: {
          date: { $gte: today.toISOString().split('T')[0], $lt: tomorrow.toISOString().split('T')[0] },
          status: 'Confirmed'
        }
      },
      {
        $group: {
          _id: null,
          totalRevenue: { $sum: { $toDouble: '$price' } }
        }
      }
    ]).toArray();

    // Get total customers
    const totalCustomers = await db.collection('bookings').distinct('email').then(emails => emails.length);

    await client.close();

    return NextResponse.json({
      success: true,
      data: {
        totalBookingsToday,
        upcomingAppointments,
        mostBookedService: mostBookedService[0] || null,
        todayRevenue: todayRevenue[0]?.totalRevenue || 0,
        totalCustomers,
        recentLogs: recentLogs.map(log => ({
          action: log.action,
          adminName: log.adminName,
          details: log.details,
          timestamp: log.timestamp
        })),
        upcomingAppointmentsList: upcomingAppointmentsList.map(apt => ({
          _id: apt._id.toString(),
          clientName: apt.clientName,
          serviceName: apt.serviceName,
          date: apt.date,
          time: apt.time,
          status: apt.status
        }))
      }
    });
  } catch (error) {
    console.error('Dashboard data error:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to fetch dashboard data' },
      { status: 500 }
    );
  }
}