import { NextRequest, NextResponse } from 'next/server';
import { connectToDatabase } from '@/lib/mongodb';
import Booking from '@/lib/models/Booking';
import Log from '@/lib/models/Log';

export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    await connectToDatabase();
    const { id } = params;

    const booking = await Booking.findById(id).lean();

    if (!booking) {
      return NextResponse.json(
        { success: false, error: 'Booking not found' },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      data: booking
    });
  } catch (error) {
    console.error('Booking fetch error:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to fetch booking' },
      { status: 500 }
    );
  }
}

export async function PUT(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    await connectToDatabase();
    const { id } = params;
    const body = await request.json();

    const oldBooking = await Booking.findById(id);
    if (!oldBooking) {
      return NextResponse.json(
        { success: false, error: 'Booking not found' },
        { status: 404 }
      );
    }

    const updatedBooking = await Booking.findByIdAndUpdate(
      id,
      { ...body, updatedAt: new Date() },
      { new: true }
    );

    // Log the status change if it occurred
    if (body.status && body.status !== oldBooking.status) {
      await Log.create({
        action: 'booking_status_changed',
        adminName: 'Admin', // This should come from session/auth
        details: {
          bookingId: id,
          oldStatus: oldBooking.status,
          newStatus: body.status,
          clientName: oldBooking.clientName
        }
      });
    }

    return NextResponse.json({
      success: true,
      data: updatedBooking
    });
  } catch (error) {
    console.error('Booking update error:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to update booking' },
      { status: 500 }
    );
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    await connectToDatabase();
    const { id } = params;

    const booking = await Booking.findByIdAndDelete(id);

    if (!booking) {
      return NextResponse.json(
        { success: false, error: 'Booking not found' },
        { status: 404 }
      );
    }

    // Log the deletion
    await Log.create({
      action: 'booking_deleted',
      adminName: 'Admin', // This should come from session/auth
      details: {
        bookingId: id,
        clientName: booking.clientName,
        serviceName: booking.serviceName,
        date: booking.date
      }
    });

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