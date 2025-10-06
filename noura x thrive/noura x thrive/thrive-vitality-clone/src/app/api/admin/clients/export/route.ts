import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/app/api/auth/[...nextauth]/route';
import { connectToDatabase } from '@/lib/mongodb';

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

        return {
          name: client.name,
          email: client.email,
          phone: client.phone,
          dateOfBirth: client.dateOfBirth ? new Date(client.dateOfBirth).toLocaleDateString() : '',
          address: client.address || '',
          totalBookings,
          totalSpent,
          lastVisit: lastVisit ? new Date(lastVisit).toLocaleDateString() : 'Never',
          status: client.status || 'active',
          createdAt: client.createdAt ? new Date(client.createdAt).toLocaleDateString() : '',
          notes: client.notes || ''
        };
      })
    );

    // Create CSV content
    const headers = [
      'Name',
      'Email',
      'Phone',
      'Date of Birth',
      'Address',
      'Total Bookings',
      'Total Spent',
      'Last Visit',
      'Status',
      'Member Since',
      'Notes'
    ];

    const csvContent = [
      headers.join(','),
      ...clientsWithStats.map(client => [
        `"${client.name}"`,
        `"${client.email}"`,
        `"${client.phone}"`,
        `"${client.dateOfBirth}"`,
        `"${client.address.replace(/"/g, '""')}"`,
        client.totalBookings,
        client.totalSpent,
        `"${client.lastVisit}"`,
        `"${client.status}"`,
        `"${client.createdAt}"`,
        `"${client.notes.replace(/"/g, '""')}"`
      ].join(','))
    ].join('\n');

    // Return CSV file
    return new NextResponse(csvContent, {
      headers: {
        'Content-Type': 'text/csv',
        'Content-Disposition': `attachment; filename="clients-${new Date().toISOString().split('T')[0]}.csv"`
      }
    });

  } catch (error) {
    console.error('Error exporting clients:', error);
    return NextResponse.json({ 
      success: false, 
      message: 'Internal server error' 
    }, { status: 500 });
  }
}