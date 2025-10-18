import { NextRequest, NextResponse } from 'next/server';
import { connectToDatabase } from '@/lib/mongodb';

export async function GET(request: NextRequest) {
  try {
    const { db } = await connectToDatabase();
    
    const { searchParams } = new URL(request.url);
    const date = searchParams.get('date');
    const serviceId = searchParams.get('serviceId');
    
    if (!date) {
      return NextResponse.json(
        { 
          success: false, 
          error: 'Date parameter is required' 
        },
        { status: 400 }
      );
    }
    
    // Generate time slots from 9 AM to 6 PM with 1-hour intervals
    const timeSlots = [];
    for (let hour = 9; hour <= 17; hour++) {
      timeSlots.push({
        time: `${hour.toString().padStart(2, '0')}:00`,
        available: true
      });
    }
    
    try {
      // Check for existing bookings on the selected date
      const existingBookings = await db.collection('bookings').find({
        date: new Date(date),
        status: { $in: ['confirmed', 'pending'] }
      }).project({ time: 1 }).toArray();
      
      // Mark booked time slots as unavailable
      const bookedTimes = existingBookings.map(booking => booking.time);
      const availableSlots = timeSlots.map(slot => ({
        ...slot,
        available: !bookedTimes.includes(slot.time)
      }));
      
      return NextResponse.json({
        success: true,
        slots: availableSlots
      });
    } catch (dbError) {
      console.error('Database query failed, returning all slots as available:', dbError);
      // Fallback: return all slots as available if database query fails
      return NextResponse.json({
        success: true,
        slots: timeSlots
      });
    }
  } catch (error) {
    console.error('Error fetching available slots:', error);
    return NextResponse.json(
      { 
        success: false, 
        error: 'Failed to fetch available slots' 
      },
      { status: 500 }
    );
  }
}