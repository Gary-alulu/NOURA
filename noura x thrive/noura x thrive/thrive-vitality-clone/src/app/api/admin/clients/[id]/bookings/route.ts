import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/app/api/auth/[...nextauth]/route';
import { connectToDatabase } from '@/lib/mongodb';

export async function GET(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const session = await getServerSession(authOptions);
    if (!session || session.user?.role !== 'admin') {
      return NextResponse.json({ success: false, message: 'Unauthorized' }, { status: 401 });
    }

    const { id } = params;
    
    const { db } = await connectToDatabase();
    
    // Verify client exists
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

    // Get client's bookings
    const bookings = await db.collection('bookings')
      .find({ clientId: id })
      .sort({ date: -1, time: -1 })
      .toArray();

    // Get service details for each booking
    const bookingsWithServices = await Promise.all(
      bookings.map(async (booking) => {
        let serviceName = 'Unknown Service';
        let servicePrice = 0;

        if (booking.serviceId) {
          const service = await db.collection('services').findOne({
            _id: new ObjectId(booking.serviceId)
          });
          
          if (service) {
            serviceName = service.name;
            servicePrice = service.price;
          }
        }

        return {
          _id: booking._id.toString(),
          service: serviceName,
          date: booking.date,
          time: booking.time,
          status: booking.status,
          price: servicePrice,
          notes: booking.notes || '',
          createdAt: booking.createdAt,
          updatedAt: booking.updatedAt
        };
      })
    );

    return NextResponse.json({ 
      success: true, 
      bookings: bookingsWithServices 
    });

  } catch (error) {
    console.error('Error fetching client bookings:', error);
    return NextResponse.json({ 
      success: false, 
      message: 'Internal server error' 
    }, { status: 500 });
  }
}

// Add this import at the top
import { ObjectId } from 'mongodb';