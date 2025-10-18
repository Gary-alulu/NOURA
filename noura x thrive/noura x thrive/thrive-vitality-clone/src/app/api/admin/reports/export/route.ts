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
    const type = searchParams.get('type') || 'overview';
    
    const startDate = new Date();
    startDate.setDate(startDate.getDate() - range);
    
    let csvContent = '';
    let filename = '';
    
    switch (type) {
      case 'bookings':
        csvContent = await generateBookingsReport(startDate);
        filename = `bookings-report-${new Date().toISOString().split('T')[0]}.csv`;
        break;
      case 'revenue':
        csvContent = await generateRevenueReport(startDate);
        filename = `revenue-report-${new Date().toISOString().split('T')[0]}.csv`;
        break;
      case 'clients':
        csvContent = await generateClientsReport(startDate);
        filename = `clients-report-${new Date().toISOString().split('T')[0]}.csv`;
        break;
      default:
        csvContent = await generateOverviewReport(startDate);
        filename = `overview-report-${new Date().toISOString().split('T')[0]}.csv`;
    }
    
    // Create response with CSV content
    const response = new NextResponse(csvContent, {
      status: 200,
      headers: {
        'Content-Type': 'text/csv',
        'Content-Disposition': `attachment; filename="${filename}"`
      }
    });
    
    return response;
    
  } catch (error) {
    console.error('Export Report API Error:', error);
    return NextResponse.json(
      { success: false, message: 'Internal server error' },
      { status: 500 }
    );
  }
}

async function generateOverviewReport(startDate: Date): Promise<string> {
  const bookings = await Booking.find({
    bookingDate: { $gte: startDate }
  }).populate('userId', 'name email').populate('serviceId', 'name price category');
  
  const totalBookings = bookings.length;
  const totalRevenue = bookings.reduce((sum, booking) => sum + (booking.price || 0), 0);
  const confirmedBookings = bookings.filter(b => b.status === 'confirmed').length;
  const conversionRate = totalBookings > 0 ? (confirmedBookings / totalBookings) * 100 : 0;
  
  const statusCounts = {};
  bookings.forEach(booking => {
    statusCounts[booking.status] = (statusCounts[booking.status] || 0) + 1;
  });
  
  let csv = 'Metric,Value\n';
  csv += `Total Bookings,${totalBookings}\n`;
  csv += `Total Revenue,$${totalRevenue.toFixed(2)}\n`;
  csv += `Confirmed Bookings,${confirmedBookings}\n`;
  csv += `Conversion Rate,${conversionRate.toFixed(1)}%\n`;
  csv += `Average Booking Value,$${(totalRevenue / totalBookings || 0).toFixed(2)}\n`;
  
  csv += '\nStatus Distribution\n';
  csv += 'Status,Count,Percentage\n';
  Object.entries(statusCounts).forEach(([status, count]) => {
    const percentage = (count / totalBookings) * 100;
    csv += `${status},${count},${percentage.toFixed(1)}%\n`;
  });
  
  return csv;
}

async function generateBookingsReport(startDate: Date): Promise<string> {
  const bookings = await Booking.find({
    bookingDate: { $gte: startDate }
  }).populate('userId', 'name email').populate('serviceId', 'name price category')
    .sort({ bookingDate: -1 });
  
  let csv = 'Date,Client,Service,Status,Amount,Booking Date\n';
  
  bookings.forEach(booking => {
    const date = new Date(booking.createdAt).toLocaleDateString();
    const client = booking.userId?.name || 'Unknown';
    const service = booking.serviceId?.name || 'Unknown';
    const status = booking.status;
    const amount = booking.price || 0;
    const bookingDate = new Date(booking.bookingDate).toLocaleDateString();
    
    // Escape values that might contain commas
    csv += `"${date}","${client}","${service}","${status}","${amount}","${bookingDate}"\n`;
  });
  
  return csv;
}

async function generateRevenueReport(startDate: Date): Promise<string> {
  const bookings = await Booking.find({
    bookingDate: { $gte: startDate },
    status: 'confirmed'
  }).populate('serviceId', 'name category');
  
  const monthlyRevenue = {};
  const serviceRevenue = {};
  
  bookings.forEach(booking => {
    const month = new Date(booking.bookingDate).toLocaleDateString('en-US', { year: 'numeric', month: 'short' });
    monthlyRevenue[month] = (monthlyRevenue[month] || 0) + (booking.price || 0);
    
    const service = booking.serviceId?.name || 'Unknown';
    serviceRevenue[service] = (serviceRevenue[service] || 0) + (booking.price || 0);
  });
  
  let csv = 'Monthly Revenue\n';
  csv += 'Month,Revenue\n';
  Object.entries(monthlyRevenue).forEach(([month, revenue]) => {
    csv += `${month},$${revenue.toFixed(2)}\n`;
  });
  
  csv += '\nRevenue by Service\n';
  csv += 'Service,Revenue,Percentage\n';
  const totalRevenue = Object.values(monthlyRevenue).reduce((sum, rev) => sum + rev, 0);
  Object.entries(serviceRevenue).forEach(([service, revenue]) => {
    const percentage = (revenue / totalRevenue) * 100;
    csv += `"${service}",$${revenue.toFixed(2)},${percentage.toFixed(1)}%\n`;
  });
  
  return csv;
}

async function generateClientsReport(startDate: Date): Promise<string> {
  const clients = await User.find({ role: 'user' });
  const bookings = await Booking.find({
    bookingDate: { $gte: startDate }
  }).populate('userId', 'name email');
  
  const clientStats = {};
  
  bookings.forEach(booking => {
    const clientId = booking.userId?._id?.toString();
    if (clientId) {
      if (!clientStats[clientId]) {
        clientStats[clientId] = {
          name: booking.userId.name,
          email: booking.userId.email,
          bookings: 0,
          totalSpent: 0,
          lastVisit: null
        };
      }
      clientStats[clientId].bookings += 1;
      clientStats[clientId].totalSpent += booking.price || 0;
      if (!clientStats[clientId].lastVisit || new Date(booking.bookingDate) > new Date(clientStats[clientId].lastVisit)) {
        clientStats[clientId].lastVisit = booking.bookingDate;
      }
    }
  });
  
  let csv = 'Client Name,Email,Total Bookings,Total Spent,Last Visit\n';
  
  Object.values(clientStats).forEach((stats: any) => {
    csv += `"${stats.name}","${stats.email}",${stats.bookings},$${stats.totalSpent.toFixed(2)},"${stats.lastVisit ? new Date(stats.lastVisit).toLocaleDateString() : 'Never'}"\n`;
  });
  
  return csv;
}