import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { connectToDatabase } from '@/lib/mongodb';

// GET - Get notification preferences
export async function GET(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    
    if (!session) {
      return NextResponse.json({ 
        success: false, 
        error: 'Unauthorized' 
      }, { status: 401 });
    }

    const client = await connectToDatabase();
    const db = client.db('thrive-vitality');

    // Get admin notification preferences
    const admin = await db.collection('admins').findOne({
      email: session.user?.email
    });

    if (!admin) {
      return NextResponse.json({ 
        success: false, 
        error: 'Admin not found' 
      }, { status: 404 });
    }

    // Get client notification preferences (if client is logged in)
    let clientPreferences = null;
    if (session.user?.email && session.user?.role === 'client') {
      clientPreferences = await db.collection('clients').findOne({
        email: session.user.email
      }, {
        projection: {
          emailNotifications: 1,
          smsNotifications: 1,
          reminder24h: 1,
          reminder1w: 1,
          followUpEmails: 1
        }
      });
    }

    return NextResponse.json({
      success: true,
      data: {
        admin: admin.settings || {
          notifySMS: false,
          notifyEmail: true,
          calendarSync: true
        },
        client: clientPreferences || {
          emailNotifications: true,
          smsNotifications: false,
          reminder24h: true,
          reminder1w: true,
          followUpEmails: true
        }
      }
    });

  } catch (error) {
    console.error('Notification preferences fetch error:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to fetch notification preferences' },
      { status: 500 }
    );
  }
}

// PUT - Update notification preferences
export async function PUT(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    
    if (!session) {
      return NextResponse.json({ 
        success: false, 
        error: 'Unauthorized' 
      }, { status: 401 });
    }

    const body = await request.json();
    const { adminPreferences, clientPreferences } = body;

    const client = await connectToDatabase();
    const db = client.db('thrive-vitality');

    // Update admin preferences
    if (adminPreferences && session.user?.role === 'admin') {
      await db.collection('admins').updateOne(
        { email: session.user.email },
        { 
          $set: { 
            settings: {
              notifySMS: adminPreferences.notifySMS || false,
              notifyEmail: adminPreferences.notifyEmail !== false, // Default to true
              calendarSync: adminPreferences.calendarSync !== false, // Default to true
              ...adminPreferences
            },
            updatedAt: new Date()
          } 
        }
      );
    }

    // Update client preferences
    if (clientPreferences && session.user?.role === 'client') {
      await db.collection('clients').updateOne(
        { email: session.user.email },
        { 
          $set: { 
            emailNotifications: clientPreferences.emailNotifications !== false,
            smsNotifications: clientPreferences.smsNotifications || false,
            reminder24h: clientPreferences.reminder24h !== false,
            reminder1w: clientPreferences.reminder1w !== false,
            followUpEmails: clientPreferences.followUpEmails !== false,
            updatedAt: new Date()
          } 
        },
        { upsert: true }
      );
    }

    return NextResponse.json({
      success: true,
      message: 'Notification preferences updated successfully'
    });

  } catch (error) {
    console.error('Notification preferences update error:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to update notification preferences' },
      { status: 500 }
    );
  }
}