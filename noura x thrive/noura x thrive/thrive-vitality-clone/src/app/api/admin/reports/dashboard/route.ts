import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/app/api/auth/[...nextauth]/route';
import { connectToDatabase } from '@/lib/mongodb';
import { Booking } from '@/models/Booking';
import { User } from '@/models/User';
import { Service } from '@/models/Service';

export async function GET(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    
    if (!session || session.user.role !== 'admin') {
      return NextResponse.json(
        { success: false, message: 'Unauthorized' },
        { status: 401 }
      );
    }

    await connectToDatabase();
    
    const { searchParams } = new URL(request.url);
    const range = parseInt(searchParams.get('range') || '30');
    
    const startDate = new Date();
    startDate.setDate(startDate.getDate() - range);
    
    // Get bookings in date range
    const bookings = await Booking.find({
      bookingDate: { $gte: startDate }
    }).populate('userId', 'name email').populate('serviceId', 'name price category');
    
    // Calculate basic stats
    const totalBookings = bookings.length;
    const totalRevenue = bookings.reduce((sum, booking) => sum + (booking.price || 0), 0);
    
    // Get unique clients
    const uniqueClients = new Set(bookings.map(b => b.userId?.toString())).size;
    
    // Get all services
    const services = await Service.find({});
    const totalServices = services.length;
    
    // Calculate average rating
    const ratedBookings = bookings.filter(b => b.rating);
    const averageRating = ratedBookings.length > 0 
      ? ratedBookings.reduce((sum, b) => sum + (b.rating || 0), 0) / ratedBookings.length 
      : 0;
    
    // Calculate conversion rate (confirmed bookings / total bookings)
    const confirmedBookings = bookings.filter(b => b.status === 'confirmed').length;
    const conversionRate = totalBookings > 0 ? (confirmedBookings / totalBookings) * 100 : 0;
    
    // Calculate monthly growth (simplified calculation)
    const monthlyGrowth = 15; // Placeholder - would need more complex calculation
    
    // Get top services by bookings and revenue
    const serviceStats = {};
    bookings.forEach(booking => {
      const serviceId = booking.serviceId?._id?.toString();
      if (serviceId && booking.serviceId) {
        if (!serviceStats[serviceId]) {
          serviceStats[serviceId] = {
            name: booking.serviceId.name,
            bookings: 0,
            revenue: 0
          };
        }
        serviceStats[serviceId].bookings += 1;
        serviceStats[serviceId].revenue += booking.price || 0;
      }
    });
    
    const topServices = Object.values(serviceStats)
      .sort((a: any, b: any) => b.revenue - a.revenue)
      .slice(0, 5);
    
    // Get booking status distribution
    const statusCounts = {};
    bookings.forEach(booking => {
      statusCounts[booking.status] = (statusCounts[booking.status] || 0) + 1;
    });
    
    const bookingStatus = Object.entries(statusCounts).map(([status, count]) => ({
      status,
      count,
      percentage: (count / totalBookings) * 100
    }));
    
    // Get monthly trends (last 6 months)
    const monthlyTrends = [];
    for (let i = 5; i >= 0; i--) {
      const date = new Date();
      date.setMonth(date.getMonth() - i);
      const monthStart = new Date(date.getFullYear(), date.getMonth(), 1);
      const monthEnd = new Date(date.getFullYear(), date.getMonth() + 1, 0);
      
      const monthBookings = bookings.filter(b => {
        const bookingDate = new Date(b.bookingDate);
        return bookingDate >= monthStart && bookingDate <= monthEnd;
      });
      
      monthlyTrends.push({
        month: date.toLocaleDateString('en-US', { month: 'short' }),
        bookings: monthBookings.length,
        revenue: monthBookings.reduce((sum, b) => sum + (b.price || 0), 0)
      });
    }
    
    // Get recent bookings
    const recentBookings = bookings
      .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
      .slice(0, 10)
      .map(booking => ({
        _id: booking._id.toString(),
        clientName: booking.userId?.name || 'Unknown',
        serviceName: booking.serviceId?.name || 'Unknown',
        bookingDate: booking.bookingDate,
        status: booking.status,
        amount: booking.price || 0
      }));
    
    const dashboardData = {
      totalBookings,
      totalRevenue,
      totalClients: uniqueClients,
      totalServices,
      averageRating: Math.round(averageRating * 10) / 10,
      conversionRate: Math.round(conversionRate * 10) / 10,
      monthlyGrowth,
      topServices,
      monthlyTrends,
      bookingStatus,
      recentBookings
    };
    
    return NextResponse.json({
      success: true,
      data: dashboardData
    });
    
  } catch (error) {
    console.error('Dashboard API Error:', error);
    return NextResponse.json(
      { success: false, message: 'Internal server error' },
      { status: 500 }
    );
  }
}