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
    
    if (!ObjectId.isValid(id)) {
      return NextResponse.json({ 
        success: false, 
        message: 'Invalid client ID' 
      }, { status: 400 });
    }

    const { db } = await connectToDatabase();
    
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

    // Get client statistics
    const bookings = await db.collection('bookings')
      .find({ clientId: id })
      .toArray();

    const totalBookings = bookings.length;
    const totalSpent = bookings.reduce((sum, booking) => sum + (booking.price || 0), 0);
    const lastVisit = bookings
      .filter(b => b.status === 'completed')
      .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())[0]?.date;

    return NextResponse.json({ 
      success: true, 
      client: {
        ...client,
        _id: client._id.toString(),
        totalBookings,
        totalSpent,
        lastVisit
      }
    });

  } catch (error) {
    console.error('Error fetching client:', error);
    return NextResponse.json({ 
      success: false, 
      message: 'Internal server error' 
    }, { status: 500 });
  }
}

export async function PUT(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const session = await getServerSession(authOptions);
    if (!session || session.user?.role !== 'admin') {
      return NextResponse.json({ success: false, message: 'Unauthorized' }, { status: 401 });
    }

    const { id } = params;
    const body = await request.json();
    const { name, email, phone, dateOfBirth, address, notes, preferences } = body;

    if (!ObjectId.isValid(id)) {
      return NextResponse.json({ 
        success: false, 
        message: 'Invalid client ID' 
      }, { status: 400 });
    }

    const { db } = await connectToDatabase();

    // Check if email already exists for another user
    const existingUser = await db.collection('users').findOne({
      email,
      _id: { $ne: new ObjectId(id) }
    });

    if (existingUser) {
      return NextResponse.json({ 
        success: false, 
        message: 'Email already exists' 
      }, { status: 400 });
    }

    const updateData = {
      name,
      email,
      phone,
      dateOfBirth: dateOfBirth ? new Date(dateOfBirth) : null,
      address: address || '',
      notes: notes || '',
      preferences: preferences || {},
      updatedAt: new Date()
    };

    const result = await db.collection('users').updateOne(
      { _id: new ObjectId(id), role: 'user' },
      { $set: updateData }
    );

    if (result.matchedCount === 0) {
      return NextResponse.json({ 
        success: false, 
        message: 'Client not found' 
      }, { status: 404 });
    }

    return NextResponse.json({ 
      success: true, 
      message: 'Client updated successfully' 
    });

  } catch (error) {
    console.error('Error updating client:', error);
    return NextResponse.json({ 
      success: false, 
      message: 'Internal server error' 
    }, { status: 500 });
  }
}

export async function DELETE(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const session = await getServerSession(authOptions);
    if (!session || session.user?.role !== 'admin') {
      return NextResponse.json({ success: false, message: 'Unauthorized' }, { status: 401 });
    }

    const { id } = params;

    if (!ObjectId.isValid(id)) {
      return NextResponse.json({ 
        success: false, 
        message: 'Invalid client ID' 
      }, { status: 400 });
    }

    const { db } = await connectToDatabase();

    // Check if client has any bookings
    const bookings = await db.collection('bookings').countDocuments({ clientId: id });
    
    if (bookings > 0) {
      return NextResponse.json({ 
        success: false, 
        message: 'Cannot delete client with existing bookings' 
      }, { status: 400 });
    }

    const result = await db.collection('users').deleteOne({
      _id: new ObjectId(id),
      role: 'user'
    });

    if (result.deletedCount === 0) {
      return NextResponse.json({ 
        success: false, 
        message: 'Client not found' 
      }, { status: 404 });
    }

    return NextResponse.json({ 
      success: true, 
      message: 'Client deleted successfully' 
    });

  } catch (error) {
    console.error('Error deleting client:', error);
    return NextResponse.json({ 
      success: false, 
      message: 'Internal server error' 
    }, { status: 500 });
  }
}