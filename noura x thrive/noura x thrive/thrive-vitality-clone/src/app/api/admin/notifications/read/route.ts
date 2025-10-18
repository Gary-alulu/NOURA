import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import clientPromise from '@/lib/mongodb';
import { ObjectId } from 'mongodb';

// PUT /api/admin/notifications/read - Mark notification(s) as read
export async function PUT(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    if (!session) {
      return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });
    }

    const body = await request.json();
    const { id, markAllAsRead } = body;

    const client = await clientPromise;
    const db = client.db('thrive-vitality');

    if (markAllAsRead) {
      // Mark all notifications as read
      const result = await db.collection('notifications').updateMany(
        { read: false },
        { 
          $set: { 
            read: true,
            readAt: new Date(),
            updatedAt: new Date()
          } 
        }
      );

      return NextResponse.json({ 
        success: true, 
        message: `Marked ${result.modifiedCount} notifications as read`
      });
    }

    if (!id) {
      return NextResponse.json({ 
        success: false, 
        error: 'Notification ID is required' 
      }, { status: 400 });
    }

    // Mark specific notification as read
    const result = await db.collection('notifications').updateOne(
      { _id: new ObjectId(id) },
      { 
        $set: { 
          read: true,
          readAt: new Date(),
          updatedAt: new Date()
        } 
      }
    );

    if (result.matchedCount === 0) {
      return NextResponse.json({ 
        success: false, 
        error: 'Notification not found' 
      }, { status: 404 });
    }

    return NextResponse.json({ 
      success: true, 
      message: 'Notification marked as read'
    });
  } catch (error) {
    console.error('Mark as read error:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to mark notification as read' },
      { status: 500 }
    );
  }
}