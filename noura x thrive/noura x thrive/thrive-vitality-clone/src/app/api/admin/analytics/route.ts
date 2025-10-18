import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/app/api/auth/[...nextauth]/route';
import { MongoClient } from 'mongodb';

export async function GET(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    
    if (!session || session.user.role !== 'admin') {
      return NextResponse.json({ 
        success: false, 
        error: 'Unauthorized' 
      }, { status: 401 });
    }

    const client = new MongoClient(process.env.MONGODB_URI || 'mongodb://localhost:27017');
    await client.connect();
    const db = client.db('booking-app');

    const today = new Date();

    // Get bookings by day for the last 7 days
    const sevenDaysAgo = new Date();
    sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);
    
    const bookingsByDay = await db.collection('bookings').aggregate([
      {
        $match: {
          date: { $gte: sevenDaysAgo.toISOString().split('T')[0] }
        }
      },
      {
        $group: {
          _id: '$date',
          bookings: { $sum: 1 }
        }
      },
      {
        $sort: { _id: 1 }
      },
      {
        $project: {
          day: '$_id',
          bookings: 1,
          _id: 0
        }
      }
    ]).toArray();

    // Get services distribution for current month
    const firstDayOfMonth = new Date(today.getFullYear(), today.getMonth(), 1);
    const lastDayOfMonth = new Date(today.getFullYear(), today.getMonth() + 1, 0);
    
    const servicesDistribution = await db.collection('bookings').aggregate([
      {
        $match: {
          date: {
            $gte: firstDayOfMonth.toISOString().split('T')[0],
            $lte: lastDayOfMonth.toISOString().split('T')[0]
          }
        }
      },
      {
        $group: {
          _id: '$serviceName',
          value: { $sum: 1 }
        }
      },
      {
        $sort: { value: -1 }
      },
      {
        $limit: 6
      },
      {
        $project: {
          name: '$_id',
          value: 1,
          _id: 0
        }
      }
    ]).toArray();

    // Add colors to services distribution
    const colors = ['#f59e0b', '#f97316', '#ea580c', '#dc2626', '#b91c1c', '#991b1b'];
    const servicesWithColors = servicesDistribution.map((service, index) => ({
      ...service,
      color: colors[index % colors.length]
    }));

    // Get monthly trends for the last 6 months
    const monthlyTrends = [];
    for (let i = 5; i >= 0; i--) {
      const monthStart = new Date(today.getFullYear(), today.getMonth() - i, 1);
      const monthEnd = new Date(today.getFullYear(), today.getMonth() - i + 1, 0);
      
      const monthData = await db.collection('bookings').aggregate([
        {
          $match: {
            date: {
              $gte: monthStart.toISOString().split('T')[0],
              $lte: monthEnd.toISOString().split('T')[0]
            }
          }
        },
        {
          $group: {
            _id: null,
            bookings: { $sum: 1 },
            revenue: { $sum: { $toDouble: '$price' } }
          }
        }
      ]).toArray();

      monthlyTrends.push({
        month: monthStart.toLocaleString('default', { month: 'short' }),
        bookings: monthData[0]?.bookings || 0,
        revenue: monthData[0]?.revenue || 0
      });
    }

    // Get peak booking hours for today
    const todayStr = today.toISOString().split('T')[0];
    const peakHours = await db.collection('bookings').aggregate([
      {
        $match: { date: todayStr }
      },
      {
        $group: {
          _id: '$time',
          bookings: { $sum: 1 }
        }
      },
      {
        $sort: { _id: 1 }
      },
      {
        $limit: 12
      },
      {
        $project: {
          hour: '$_id',
          bookings: 1,
          _id: 0
        }
      }
    ]).toArray();

    await client.close();

    return NextResponse.json({ 
      success: true, 
      data: {
        bookingsByDay,
        servicesDistribution: servicesWithColors,
        monthlyTrends,
        peakHours
      }
    });
  } catch (error) {
    console.error('Analytics API error:', error);
    return NextResponse.json({ 
      success: false, 
      error: 'Failed to fetch analytics data' 
    }, { status: 500 });
  }
}