import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/app/api/auth/[...nextauth]/route';
import { connectToDatabase } from '@/lib/mongodb';
import { ObjectId } from 'mongodb';

export async function GET(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    if (!session || session.user.role !== 'admin') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { searchParams } = new URL(request.url);
    const startDate = searchParams.get('startDate');
    const endDate = searchParams.get('endDate');

    if (!startDate || !endDate) {
      return NextResponse.json({ error: 'Start date and end date are required' }, { status: 400 });
    }

    const { db } = await connectToDatabase();
    
    const bookings = await db.collection('bookings').find({
      date: {
        $gte: startDate,
        $lte: endDate
      }
    }).toArray();

    const bookingsWithColors = bookings.map(booking => ({
      ...booking,
      _id: booking._id.toString(),
      color: getStatusColor(booking.status)
    }));

    return NextResponse.json({
      success: true,
      bookings: bookingsWithColors
    });

  } catch (error) {
    console.error('Error fetching calendar bookings:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

function getStatusColor(status: string): string {
  const colors = {
    pending: '#FEF3C7', // yellow-100
    confirmed: '#D1FAE5', // green-100
    completed: '#DBEAFE', // blue-100
    cancelled: '#FEE2E2' // red-100
  };
  return colors[status as keyof typeof colors] || '#F3F4F6';
}