import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/app/api/auth/[...nextauth]/route';
import { connectToDatabase } from '@/lib/mongodb';
import { ObjectId } from 'mongodb';

export async function GET(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const session = await getServerSession(authOptions);
    if (!session || session.user?.role !== 'admin') {
      return NextResponse.json({ success: false, message: 'Unauthorized' }, { status: 401 });
    }

    const { id } = params;
    
    const { db } = await connectToDatabase();
    
    // Verify client exists
    const client = await db.collection('users').findOne({
      _id: new ObjectId(id),
      role: 'user'
    });

    if (!client) {
      return NextResponse.json({ 
        success: false, 
        message: 'Client not found' 
      }, { status: 404 });
    }

    // Get all client bookings
    const bookings = await db.collection('bookings')
      .find({ clientId: id })
      .toArray();

    // Calculate statistics
    const totalBookings = bookings.length;
    const totalSpent = bookings.reduce((sum, booking) => sum + (booking.price || 0), 0);
    
    const completedBookings = bookings.filter(b => b.status === 'completed');
    const cancelledBookings = bookings.filter(b => b.status === 'cancelled');
    const pendingBookings = bookings.filter(b => b.status === 'pending');
    const confirmedBookings = bookings.filter(b => b.status === 'confirmed');

    const lastVisit = completedBookings
      .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())[0]?.date;

    const firstBooking = bookings
      .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())[0]?.date;

    // Calculate monthly spending trend (last 6 months)
    const sixMonthsAgo = new Date();
    sixMonthsAgo.setMonth(sixMonthsAgo.getMonth() - 6);

    const monthlySpending = await Promise.all(
      Array.from({ length: 6 }, async (_, i) => {
        const startDate = new Date();
        startDate.setMonth(startDate.getMonth() - i);
        startDate.setDate(1);
        startDate.setHours(0, 0, 0, 0);

        const endDate = new Date(startDate);
        endDate.setMonth(endDate.getMonth() + 1);

        const monthBookings = await db.collection('bookings').find({
          clientId: id,
          date: {
            $gte: startDate.toISOString().split('T')[0],
            $lt: endDate.toISOString().split('T')[0]
          },
          status: 'completed'
        }).toArray();

        const monthTotal = monthBookings.reduce((sum, booking) => sum + (booking.price || 0), 0);

        return {
          month: startDate.toLocaleString('default', { month: 'short', year: 'numeric' }),
          total: monthTotal,
          bookings: monthBookings.length
        };
      })
    );

    // Get most booked services
    const serviceBookings = {};
    for (const booking of bookings) {
      if (booking.serviceId) {
        const service = await db.collection('services').findOne({
          _id: new ObjectId(booking.serviceId)
        });
        
        if (service) {
          const serviceName = service.name;
          serviceBookings[serviceName] = (serviceBookings[serviceName] || 0) + 1;
        }
      }
    }

    const mostBookedServices = Object.entries(serviceBookings)
      .sort(([,a], [,b]) => (b as number) - (a as number))
      .slice(0, 3)
      .map(([service, count]) => ({ service, count }));

    // Calculate average booking value
    const averageBookingValue = totalBookings > 0 ? totalSpent / totalBookings : 0;

    // Determine client loyalty level
    let loyaltyLevel = 'New';
    if (totalBookings >= 20) {
      loyaltyLevel = 'VIP';
    } else if (totalBookings >= 10) {
      loyaltyLevel = 'Regular';
    } else if (totalBookings >= 5) {
      loyaltyLevel = 'Returning';
    }

    const stats = {
      totalBookings,
      totalSpent,
      completedBookings: completedBookings.length,
      cancelledBookings: cancelledBookings.length,
      pendingBookings: pendingBookings.length,
      confirmedBookings: confirmedBookings.length,
      lastVisit,
      firstBooking,
      averageBookingValue,
      loyaltyLevel,
      monthlySpending,
      mostBookedServices,
      bookingFrequency: {
        monthly: totalBookings > 0 ? (totalBookings / Math.max(1, Math.ceil((Date.now() - new Date(firstBooking || Date.now()).getTime()) / (30 * 24 * 60 * 60 * 1000))) : 0,
        weekly: totalBookings > 0 ? (totalBookings / Math.max(1, Math.ceil((Date.now() - new Date(firstBooking || Date.now()).getTime()) / (7 * 24 * 60 * 60 * 1000))) : 0
      }
    };

    return NextResponse.json({ 
      success: true, 
      stats 
    });

  } catch (error) {
    console.error('Error fetching client stats:', error);
    return NextResponse.json({ 
      success: false, 
      message: 'Internal server error' 
    }, { status: 500 });
  }
}