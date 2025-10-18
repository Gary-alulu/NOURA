import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/app/api/auth/[...nextauth]/route';
import { MongoClient } from 'mongodb';
import { ObjectId } from 'mongodb';

const uri = process.env.MONGODB_URI || 'mongodb://localhost:27017';

export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const session = await getServerSession(authOptions);
    
    if (!session || session.user.role !== 'admin') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { id } = params;

    const client = new MongoClient(uri);
    await client.connect();
    const db = client.db('booking-app');

    const customer = await db.collection('bookings')
      .aggregate([
        { $match: { clientEmail: id } },
        {
          $group: {
            _id: '$clientEmail',
            name: { $first: '$clientName' },
            email: { $first: '$clientEmail' },
            phone: { $first: '$clientPhone' },
            totalBookings: { $sum: 1 },
            totalSpent: { $sum: '$price' },
            firstBooking: { $min: '$date' },
            lastBooking: { $max: '$date' },
            status: { 
              $first: { 
                $cond: [
                  { $gte: [{ $max: '$date' }, new Date(Date.now() - 90 * 24 * 60 * 60 * 1000)] },
                  'active',
                  'inactive'
                ]
              }
            }
          }
        },
        {
          $project: {
            _id: 0,
            id: '$_id',
            name: 1,
            email: 1,
            phone: 1,
            totalBookings: 1,
            totalSpent: { $round: ['$totalSpent', 2] },
            firstBooking: 1,
            lastBooking: 1,
            status: 1
          }
        }
      ])
      .toArray();

    const bookings = await db.collection('bookings')
      .find({ clientEmail: id })
      .sort({ date: -1 })
      .toArray();

    await client.close();

    if (customer.length === 0) {
      return NextResponse.json({ error: 'Customer not found' }, { status: 404 });
    }

    return NextResponse.json({
      customer: customer[0],
      bookings: bookings.map(booking => ({
        ...booking,
        _id: booking._id.toString()
      }))
    });
  } catch (error) {
    console.error('Error fetching customer details:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

export async function PUT(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const session = await getServerSession(authOptions);
    
    if (!session || session.user.role !== 'admin') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { id } = params;
    const body = await request.json();
    const { name, phone } = body;

    const client = new MongoClient(uri);
    await client.connect();
    const db = client.db('booking-app');

    const updateData: any = {};
    if (name) updateData.clientName = name;
    if (phone) updateData.clientPhone = phone;

    await db.collection('bookings').updateMany(
      { clientEmail: id },
      { $set: updateData }
    );

    await client.close();

    return NextResponse.json({ message: 'Customer updated successfully' });
  } catch (error) {
    console.error('Error updating customer:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const session = await getServerSession(authOptions);
    
    if (!session || session.user.role !== 'admin') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { id } = params;

    const client = new MongoClient(uri);
    await client.connect();
    const db = client.db('booking-app');

    await db.collection('bookings').deleteMany({ clientEmail: id });

    await client.close();

    return NextResponse.json({ message: 'Customer deleted successfully' });
  } catch (error) {
    console.error('Error deleting customer:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}