import { NextRequest, NextResponse } from 'next/server';
import { connectToDatabase } from '@/lib/mongodb';
import Booking from '@/lib/models/Booking';
import Log from '@/lib/models/Log';

export async function GET(request: NextRequest) {
  try {
    await connectToDatabase();

    const { searchParams } = new URL(request.url);
    const startDate = searchParams.get('startDate');
    const endDate = searchParams.get('endDate');
    const format = searchParams.get('format') || 'csv'; // csv or excel

    // Build date range query
    const query: any = {};
    if (startDate || endDate) {
      query.date = {};
      if (startDate) {
        query.date.$gte = new Date(startDate);
      }
      if (endDate) {
        query.date.$lte = new Date(endDate);
      }
    }

    // Get bookings for export
    const bookings = await Booking.find(query)
      .sort({ date: 1, time: 1 })
      .lean();

    // Transform data for export
    const exportData = bookings.map(booking => ({
      'Client Name': booking.clientName,
      'Phone': booking.phone,
      'Email': booking.email || '',
      'Service': booking.serviceName,
      'Date': booking.date.toISOString().split('T')[0],
      'Time': booking.time,
      'Status': booking.status,
      'Price': booking.price || 0,
      'Notes': booking.notes || '',
      'Created': booking.createdAt.toISOString()
    }));

    // Log the export action
    await Log.create({
      action: 'export_bookings',
      adminName: 'Admin', // This should come from session/auth
      details: {
        startDate,
        endDate,
        format,
        recordCount: bookings.length
      }
    });

    return NextResponse.json({
      success: true,
      data: exportData,
      count: bookings.length
    });
  } catch (error) {
    console.error('Export error:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to export bookings' },
      { status: 500 }
    );
  }
}
