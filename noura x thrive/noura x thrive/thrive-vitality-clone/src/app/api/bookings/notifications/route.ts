import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import clientPromise from '@/lib/mongodb';

// GET /api/bookings/notifications - Get user booking notifications
export async function GET(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    if (!session) {
      return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });
    }

    const { searchParams } = new URL(request.url);
    const limit = parseInt(searchParams.get('limit') || '20');
    const read = searchParams.get('read');

    const client = await clientPromise;
    const db = client.db('thrive-vitality');

    // Build query for user notifications
    const query: any = {
      userId: session.user.id,
      category: { $in: ['booking', 'reminder', 'cancellation'] }
    };

    if (read !== null) {
      query.read = read === 'true';
    }

    const notifications = await db.collection('notifications')
      .find(query)
      .sort({ createdAt: -1 })
      .limit(limit)
      .toArray();

    return NextResponse.json({ 
      success: true, 
      data: notifications.map(notification => ({
        ...notification,
        _id: notification._id.toString()
      }))
    });
  } catch (error) {
    console.error('Booking notifications fetch error:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to fetch booking notifications' },
      { status: 500 }
    );
  }
}

// POST /api/bookings/notifications - Create booking notification
export async function POST(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    if (!session) {
      return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });
    }

    const body = await request.json();
    const { bookingId, type, message, scheduledFor } = body;

    if (!bookingId || !type || !message) {
      return NextResponse.json({ 
        success: false, 
        error: 'Booking ID, type, and message are required' 
      }, { status: 400 });
    }

    const client = await clientPromise;
    const db = client.db('thrive-vitality');

    // Get booking details
    const booking = await db.collection('bookings').findOne({
      _id: bookingId,
      userId: session.user.id
    });

    if (!booking) {
      return NextResponse.json({ 
        success: false, 
        error: 'Booking not found' 
      }, { status: 404 });
    }

    const notification = {
      userId: session.user.id,
      bookingId,
      category: 'booking',
      type,
      title: `Booking ${type}`,
      message,
      read: false,
      scheduledFor: scheduledFor ? new Date(scheduledFor) : undefined,
      createdAt: new Date(),
      updatedAt: new Date()
    };

    const result = await db.collection('notifications').insertOne(notification);

    return NextResponse.json({ 
      success: true, 
      message: 'Booking notification created successfully',
      data: { ...notification, _id: result.insertedId }
    }, { status: 201 });
  } catch (error) {
    console.error('Booking notification creation error:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to create booking notification' },
      { status: 500 }
    );
  }
}