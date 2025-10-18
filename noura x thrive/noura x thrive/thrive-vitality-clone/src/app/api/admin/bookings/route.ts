import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import clientPromise from '@/lib/mongodb';

export async function GET(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    
    if (!session) {
      return NextResponse.json({ 
        success: false, 
        error: 'Unauthorized' 
      }, { status: 401 });
    }

    const client = await clientPromise;
    const db = client.db('thrive-vitality');

    const { searchParams } = new URL(request.url);
    const page = parseInt(searchParams.get('page') || '1');
    const limit = parseInt(searchParams.get('limit') || '10');
    const status = searchParams.get('status');
    const service = searchParams.get('service');
    const dateFrom = searchParams.get('dateFrom');
    const dateTo = searchParams.get('dateTo');
    const search = searchParams.get('search');

    // Build query
    const query: any = {};
    
    if (status) {
      query.status = status;
    }
    
    if (service) {
      query.service = service;
    }
    
    if (dateFrom || dateTo) {
      query.date = {};
      if (dateFrom) {
        query.date.$gte = new Date(dateFrom);
      }
      if (dateTo) {
        query.date.$lte = new Date(dateTo);
      }
    }
    
    if (search) {
      query.$or = [
        { name: { $regex: search, $options: 'i' } },
        { phone: { $regex: search, $options: 'i' } },
        { email: { $regex: search, $options: 'i' } }
      ];
    }

    const skip = (page - 1) * limit;

    // Get bookings with pagination
    const bookings = await db.collection('bookings')
      .find(query)
      .sort({ date: -1, time: -1 })
      .skip(skip)
      .limit(limit)
      .toArray();

    // Get total count for pagination
    const totalCount = await db.collection('bookings').countDocuments(query);

    // Get unique services for filter dropdown
    const services = await db.collection('bookings').distinct('service');

    return NextResponse.json({
      success: true,
      data: {
        bookings: bookings.map(booking => ({
          _id: booking._id.toString(),
          name: booking.name,
          email: booking.email,
          phone: booking.phone,
          service: booking.service,
          date: booking.date,
          time: booking.time,
          status: booking.status,
          price: booking.price,
          notes: booking.notes,
          createdAt: booking.createdAt
        })),
        totalCount,
        totalPages: Math.ceil(totalCount / limit),
        currentPage: page,
        services
      }
    });
  } catch (error) {
    console.error('Bookings fetch error:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to fetch bookings' },
      { status: 500 }
    );
  }
}

// PUT - Update booking
export async function PUT(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    
    if (!session) {
      return NextResponse.json({ 
        success: false, 
        error: 'Unauthorized' 
      }, { status: 401 });
    }

    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');
    
    if (!id) {
      return NextResponse.json({ 
        success: false, 
        error: 'Booking ID is required' 
      }, { status: 400 });
    }

    const body = await request.json();
    const { name, email, phone, service, date, time, status, price, notes } = body;

    // Validation
    if (!name || !email || !phone || !service || !date || !time) {
      return NextResponse.json({ 
        success: false, 
        error: 'Missing required fields' 
      }, { status: 400 });
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json({ 
        success: false, 
        error: 'Invalid email format' 
      }, { status: 400 });
    }

    const client = await clientPromise;
    const db = client.db('thrive-vitality');

    // Check for existing booking at the same date and time (excluding current booking)
    const existingBooking = await db.collection('bookings').findOne({
      _id: { $ne: id },
      date: new Date(date),
      time: time
    });

    if (existingBooking) {
      return NextResponse.json({ 
        success: false, 
        error: 'Time slot already booked' 
      }, { status: 409 });
    }

    const updatedBooking = {
      name,
      email,
      phone,
      service,
      date: new Date(date),
      time,
      status: status || 'pending',
      price: price || null,
      notes: notes || '',
      updatedAt: new Date()
    };

    const result = await db.collection('bookings').updateOne(
      { _id: id },
      { $set: updatedBooking }
    );

    if (result.matchedCount === 0) {
      return NextResponse.json({ 
        success: false, 
        error: 'Booking not found' 
      }, { status: 404 });
    }

    return NextResponse.json({
      success: true,
      message: 'Booking updated successfully',
      booking: {
        _id: id,
        ...updatedBooking,
        date: updatedBooking.date.toISOString()
      }
    });

  } catch (error) {
    console.error('Booking update error:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to update booking' },
      { status: 500 }
    );
  }
}

// DELETE - Delete booking
export async function DELETE(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    
    if (!session) {
      return NextResponse.json({ 
        success: false, 
        error: 'Unauthorized' 
      }, { status: 401 });
    }

    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');
    
    if (!id) {
      return NextResponse.json({ 
        success: false, 
        error: 'Booking ID is required' 
      }, { status: 400 });
    }

    const client = await clientPromise;
    const db = client.db('thrive-vitality');

    const result = await db.collection('bookings').deleteOne({
      _id: id
    });

    if (result.deletedCount === 0) {
      return NextResponse.json({ 
        success: false, 
        error: 'Booking not found' 
      }, { status: 404 });
    }

    return NextResponse.json({
      success: true,
      message: 'Booking deleted successfully'
    });

  } catch (error) {
    console.error('Booking deletion error:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to delete booking' },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    
    if (!session) {
      return NextResponse.json({ 
        success: false, 
        error: 'Unauthorized' 
      }, { status: 401 });
    }

    const body = await request.json();
    const { name, email, phone, service, date, time, status, price, notes } = body;

    // Validation
    if (!name || !email || !phone || !service || !date || !time) {
      return NextResponse.json({ 
        success: false, 
        error: 'Missing required fields' 
      }, { status: 400 });
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json({ 
        success: false, 
        error: 'Invalid email format' 
      }, { status: 400 });
    }

    const client = await clientPromise;
    const db = client.db('thrive-vitality');

    // Check for existing booking at the same date and time
    const existingBooking = await db.collection('bookings').findOne({
      date: new Date(date),
      time: time
    });

    if (existingBooking) {
      return NextResponse.json({ 
        success: false, 
        error: 'Time slot already booked' 
      }, { status: 409 });
    }

    const newBooking = {
      name,
      email,
      phone,
      service,
      date: new Date(date),
      time,
      status: status || 'pending',
      price: price || null,
      notes: notes || '',
      createdAt: new Date(),
      updatedAt: new Date()
    };

    const result = await db.collection('bookings').insertOne(newBooking);

    return NextResponse.json({
      success: true,
      message: 'Booking created successfully',
      booking: {
        _id: result.insertedId.toString(),
        ...newBooking,
        date: newBooking.date.toISOString()
      }
    }, { status: 201 });

  } catch (error) {
    console.error('Booking creation error:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to create booking' },
      { status: 500 }
    );
  }
}