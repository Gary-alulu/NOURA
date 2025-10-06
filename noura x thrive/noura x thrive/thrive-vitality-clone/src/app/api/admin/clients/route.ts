import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/app/api/auth/[...nextauth]/route';
import { connectToDatabase } from '@/lib/mongodb';
import { ObjectId } from 'mongodb';

export async function GET(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    if (!session || session.user?.role !== 'admin') {
      return NextResponse.json({ success: false, message: 'Unauthorized' }, { status: 401 });
    }

    const { db } = await connectToDatabase();
    
    const clients = await db.collection('users')
      .find({ role: 'user' })
      .project({
        password: 0,
        verificationToken: 0,
        resetPasswordToken: 0,
        resetPasswordExpires: 0
      })
      .toArray();

    // Get booking statistics for each client
    const clientsWithStats = await Promise.all(
      clients.map(async (client) => {
        const bookings = await db.collection('bookings')
          .find({ clientId: client._id.toString() })
          .toArray();

        const totalBookings = bookings.length;
        const totalSpent = bookings.reduce((sum, booking) => sum + (booking.price || 0), 0);
        const lastVisit = bookings
          .filter(b => b.status === 'completed')
          .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())[0]?.date;

        // Determine status based on recent activity
        const thirtyDaysAgo = new Date();
        thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);
        
        const hasRecentBooking = bookings.some(b => 
          new Date(b.date) > thirtyDaysAgo && 
          (b.status === 'confirmed' || b.status === 'completed')
        );

        let status = 'inactive';
        if (bookings.length === 0) {
          status = 'new';
        } else if (hasRecentBooking) {
          status = 'active';
        }

        return {
          ...client,
          _id: client._id.toString(),
          totalBookings,
          totalSpent,
          lastVisit,
          status,
          createdAt: client.createdAt || new Date(),
          updatedAt: client.updatedAt || new Date()
        };
      })
    );

    return NextResponse.json({ 
      success: true, 
      clients: clientsWithStats 
    });

  } catch (error) {
    console.error('Error fetching clients:', error);
    return NextResponse.json({ 
      success: false, 
      message: 'Internal server error' 
    }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    if (!session || session.user?.role !== 'admin') {
      return NextResponse.json({ success: false, message: 'Unauthorized' }, { status: 401 });
    }

    const body = await request.json();
    const { name, email, phone, dateOfBirth, address, notes } = body;

    // Validate required fields
    if (!name || !email || !phone) {
      return NextResponse.json({ 
        success: false, 
        message: 'Name, email, and phone are required' 
      }, { status: 400 });
    }

    const { db } = await connectToDatabase();

    // Check if email already exists
    const existingUser = await db.collection('users').findOne({ email });
    if (existingUser) {
      return NextResponse.json({ 
        success: false, 
        message: 'Email already exists' 
      }, { status: 400 });
    }

    // Create new client
    const newClient = {
      name,
      email,
      phone,
      dateOfBirth: dateOfBirth ? new Date(dateOfBirth) : null,
      address: address || '',
      notes: notes || '',
      role: 'user',
      isVerified: true,
      createdAt: new Date(),
      updatedAt: new Date(),
      preferences: {
        notifications: {
          email: true,
          sms: true
        },
        reminders: {
          email: true,
          sms: true
        }
      }
    };

    const result = await db.collection('users').insertOne(newClient);

    return NextResponse.json({ 
      success: true, 
      client: {
        _id: result.insertedId.toString(),
        ...newClient,
        totalBookings: 0,
        totalSpent: 0,
        status: 'new'
      }
    });

  } catch (error) {
    console.error('Error adding client:', error);
    return NextResponse.json({ 
      success: false, 
      message: 'Internal server error' 
    }, { status: 500 });
  }
}