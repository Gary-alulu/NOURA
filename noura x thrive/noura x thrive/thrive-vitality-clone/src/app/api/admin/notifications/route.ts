import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import clientPromise from '@/lib/mongodb';
import { ObjectId } from 'mongodb';

export async function GET(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    if (!session) {
      return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });
    }

    const { searchParams } = new URL(request.url);
    const type = searchParams.get('type');
    const status = searchParams.get('status');
    const limit = parseInt(searchParams.get('limit') || '50');
    const page = parseInt(searchParams.get('page') || '1');

    const client = await clientPromise;
    const db = client.db('thrive-vitality');
    
    const query: any = {};
    if (type) query.type = type;
    if (status) query.status = status;

    const notifications = await db.collection('notifications')
      .find(query)
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(limit)
      .toArray();

    const total = await db.collection('notifications').countDocuments(query);

    return NextResponse.json({ 
      success: true, 
      data: notifications.map(notification => ({
        ...notification,
        _id: notification._id.toString()
      })),
      pagination: {
        page,
        limit,
        total,
        pages: Math.ceil(total / limit)
      }
    });
  } catch (error) {
    console.error('Notifications fetch error:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to fetch notifications' },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    if (!session) {
      return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });
    }

    const body = await request.json();
    const { type, recipient, subject, message, scheduleFor } = body;

    // Validation
    if (!type || !recipient || !subject || !message) {
      return NextResponse.json({ 
        success: false, 
        error: 'Type, recipient, subject, and message are required' 
      }, { status: 400 });
    }

    if (!['email', 'sms'].includes(type)) {
      return NextResponse.json({ 
        success: false, 
        error: 'Type must be either email or sms' 
      }, { status: 400 });
    }

    // Basic email validation
    if (type === 'email' && !recipient.includes('@')) {
      return NextResponse.json({ 
        success: false, 
        error: 'Invalid email address' 
      }, { status: 400 });
    }

    // Basic phone validation for SMS
    if (type === 'sms' && !/^\+?[\d\s\-\(\)]+$/.test(recipient)) {
      return NextResponse.json({ 
        success: false, 
        error: 'Invalid phone number format' 
      }, { status: 400 });
    }

    const client = await clientPromise;
    const db = client.db('thrive-vitality');
    
    const newNotification = {
      type,
      recipient: recipient.trim(),
      subject: subject.trim(),
      message: message.trim(),
      status: 'pending' as const,
      scheduledFor: scheduleFor ? new Date(scheduleFor) : undefined,
      createdAt: new Date(),
      updatedAt: new Date()
    };

    const result = await db.collection('notifications').insertOne(newNotification);

    // TODO: Implement actual email/SMS sending logic here
    // For now, we'll simulate sending
    setTimeout(async () => {
      try {
        await db.collection('notifications').updateOne(
          { _id: result.insertedId },
          { 
            $set: { 
              status: 'sent',
              sentAt: new Date(),
              updatedAt: new Date()
            } 
          }
        );
      } catch (error) {
        console.error('Error updating notification status:', error);
      }
    }, 2000);

    return NextResponse.json({ 
      success: true, 
      data: { ...newNotification, _id: result.insertedId.toString() }
    }, { status: 201 });
  } catch (error) {
    console.error('Notification creation error:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to create notification' },
      { status: 500 }
    );
  }
}

export async function DELETE(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    if (!session) {
      return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });
    }

    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');
    
    if (!id) {
      return NextResponse.json({ success: false, error: 'Notification ID is required' }, { status: 400 });
    }

    const client = await clientPromise;
    const db = client.db('thrive-vitality');
    
    const result = await db.collection('notifications').deleteOne({
      _id: new ObjectId(id)
    });

    if (result.deletedCount === 0) {
      return NextResponse.json({ success: false, error: 'Notification not found' }, { status: 404 });
    }

    return NextResponse.json({ 
      success: true, 
      message: 'Notification deleted successfully' 
    });
  } catch (error) {
    console.error('Notification deletion error:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to delete notification' },
      { status: 500 }
    );
  }
}