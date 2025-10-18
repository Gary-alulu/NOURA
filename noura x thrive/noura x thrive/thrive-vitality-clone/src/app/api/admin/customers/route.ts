import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/app/api/auth/[...nextauth]/route';
import { MongoClient } from 'mongodb';
import { ObjectId } from 'mongodb';

const uri = process.env.MONGODB_URI || 'mongodb://localhost:27017';

export async function GET(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    
    if (!session || session.user.role !== 'admin') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { searchParams } = new URL(request.url);
    const search = searchParams.get('search') || '';
    const status = searchParams.get('status') || 'all';
    const sortBy = searchParams.get('sortBy') || 'name';
    const sortOrder = searchParams.get('sortOrder') || 'asc';

    const client = new MongoClient(uri);
    await client.connect();
    const db = client.db('booking-app');

    let matchStage: any = {};
    
    if (search) {
      matchStage.$or = [
        { clientName: { $regex: search, $options: 'i' } },
        { clientEmail: { $regex: search, $options: 'i' } },
        { clientPhone: { $regex: search, $options: 'i' } }
      ];
    }

    const customers = await db.collection('bookings')
      .aggregate([
        { $match: matchStage },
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
        },
        { $sort: { [sortBy]: sortOrder === 'asc' ? 1 : -1 } }
      ])
      .toArray();

    await client.close();

    return NextResponse.json({ customers });
  } catch (error) {
    console.error('Error fetching customers:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    
    if (!session || session.user.role !== 'admin') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const body = await request.json();
    const { name, email, phone } = body;

    if (!name || !email) {
      return NextResponse.json({ error: 'Name and email are required' }, { status: 400 });
    }

    const client = new MongoClient(uri);
    await client.connect();
    const db = client.db('booking-app');

    const existingCustomer = await db.collection('bookings').findOne({ clientEmail: email });
    if (existingCustomer) {
      await client.close();
      return NextResponse.json({ error: 'Customer with this email already exists' }, { status: 400 });
    }

    await client.close();

    return NextResponse.json({ message: 'Customer created successfully' });
  } catch (error) {
    console.error('Error creating customer:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}