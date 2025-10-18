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
    
    // Get notification statistics
    const stats = await db.collection('notifications').aggregate([
      {
        $group: {
          _id: null,
          totalSent: {
            $sum: {
              $cond: [{ $in: ['$status', ['sent', 'delivered']] }, 1, 0]
            }
          },
          totalPending: {
            $sum: {
              $cond: [{ $eq: ['$status', 'pending'] }, 1, 0]
            }
          },
          totalFailed: {
            $sum: {
              $cond: [{ $eq: ['$status', 'failed'] }, 1, 0]
            }
          }
        }
      }
    ]).toArray();

    // Get email and SMS counts
    const emailStats = await db.collection('notifications').aggregate([
      { $match: { type: 'email' } },
      {
        $group: {
          _id: '$status',
          count: { $sum: 1 }
        }
      }
    ]).toArray();

    const smsStats = await db.collection('notifications').aggregate([
      { $match: { type: 'sms' } },
      {
        $group: {
          _id: '$status',
          count: { $sum: 1 }
        }
      }
    ]).toArray();

    const emailSent = emailStats.find(s => s._id === 'sent' || s._id === 'delivered')?.count || 0;
    const smsSent = smsStats.find(s => s._id === 'sent' || s._id === 'delivered')?.count || 0;

    const defaultStats = stats[0] || { totalSent: 0, totalPending: 0, totalFailed: 0 };

    return NextResponse.json({ 
      success: true, 
      data: {
        totalSent: defaultStats.totalSent,
        totalPending: defaultStats.totalPending,
        totalFailed: defaultStats.totalFailed,
        emailSent,
        smsSent
      }
    });
  } catch (error) {
    console.error('Notification stats fetch error:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to fetch notification statistics' },
      { status: 500 }
    );
  }
}