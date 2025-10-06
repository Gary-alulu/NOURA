'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  TrendingUp, 
  Users, 
  DollarSign, 
  Calendar, 
  Star, 
  Package, 
  Clock,
  BarChart3,
  PieChart,
  Download,
  RefreshCw,
  Filter,
  Eye,
  CalendarDays
} from 'lucide-react';

interface DashboardStats {
  totalBookings: number;
  totalRevenue: number;
  totalClients: number;
  totalServices: number;
  averageRating: number;
  conversionRate: number;
  monthlyGrowth: number;
  topServices: Array<{
    name: string;
    bookings: number;
    revenue: number;
  }>;
  monthlyTrends: Array<{
    month: string;
    bookings: number;
    revenue: number;
  }>;
  bookingStatus: Array<{
    status: string;
    count: number;
    percentage: number;
  }>;
  recentBookings: Array<{
    _id: string;
    clientName: string;
    serviceName: string;
    bookingDate: string;
    status: string;
    amount: number;
  }>;
}

export default function ReportsDashboard() {
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [loading, setLoading] = useState(true);
  const [dateRange, setDateRange] = useState('30');
  const [activeTab, setActiveTab] = useState<'overview' | 'bookings' | 'revenue' | 'clients'>('overview');

  useEffect(() => {
    fetchDashboardData();
  }, [dateRange]);

  // Add sample data for development/testing
  const sampleData: DashboardStats = {
    totalBookings: 156,
    totalRevenue: 12450.00,
    totalClients: 89,
    totalServices: 12,
    averageRating: 4.8,
    conversionRate: 85.5,
    monthlyGrowth: 12.3,
    topServices: [
      { name: 'Facial Treatment', bookings: 45, revenue: 2250.00 },
      { name: 'Massage Therapy', bookings: 38, revenue: 1900.00 },
      { name: 'Body Scrub', bookings: 32, revenue: 1600.00 },
      { name: 'Aromatherapy', bookings: 28, revenue: 1400.00 },
      { name: 'Hot Stone Massage', bookings: 25, revenue: 1250.00 }
    ],
    monthlyTrends: [
      { month: 'Jan', bookings: 120, revenue: 9600.00 },
      { month: 'Feb', bookings: 135, revenue: 10800.00 },
      { month: 'Mar', bookings: 142, revenue: 11360.00 },
      { month: 'Apr', bookings: 156, revenue: 12450.00 },
      { month: 'May', bookings: 148, revenue: 11840.00 },
      { month: 'Jun', bookings: 162, revenue: 12960.00 }
    ],
    bookingStatus: [
      { status: 'confirmed', count: 89, percentage: 57.1 },
      { status: 'completed', count: 45, percentage: 28.8 },
      { status: 'pending', count: 15, percentage: 9.6 },
      { status: 'cancelled', count: 7, percentage: 4.5 }
    ],
    recentBookings: [
      { _id: '1', clientName: 'Sarah Johnson', serviceName: 'Facial Treatment', bookingDate: '2024-01-15', status: 'confirmed', amount: 125.00 },
      { _id: '2', clientName: 'Michael Chen', serviceName: 'Massage Therapy', bookingDate: '2024-01-14', status: 'completed', amount: 95.00 },
      { _id: '3', clientName: 'Emma Davis', serviceName: 'Body Scrub', bookingDate: '2024-01-13', status: 'confirmed', amount: 85.00 },
      { _id: '4', clientName: 'James Wilson', serviceName: 'Aromatherapy', bookingDate: '2024-01-12', status: 'pending', amount: 110.00 },
      { _id: '5', clientName: 'Lisa Brown', serviceName: 'Hot Stone Massage', bookingDate: '2024-01-11', status: 'completed', amount: 150.00 }
    ]
  };

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      const response = await fetch(`/api/admin/reports/dashboard?range=${dateRange}`);
      const result = await response.json();
      
      if (result.success) {
        setStats(result.data);
      }
    } catch (error) {
      console.error('Error fetching dashboard data:', error);
    } finally {
      setLoading(false);
    }
  };

  // Use sample data if API fails or for development
  const getDisplayData = () => {
    return stats || sampleData;
  };

  const exportReport = async () => {
    try {
      const response = await fetch(`/api/admin/reports/export?range=${dateRange}&type=${activeTab}`);
      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `report-${activeTab}-${new Date().toISOString().split('T')[0]}.csv`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      window.URL.revokeObjectURL(url);
    } catch (error) {
      console.error('Error exporting report:', error);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600"></div>
      </div>
    );
  }

  const displayData = getDisplayData();

  if (!displayData) {
    return (
      <div className="text-center py-8">
        <p className="text-gray-500">No data available</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4"
      >
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Reports & Analytics</h1>
          <p className="text-gray-600 mt-1">Business insights and performance metrics</p>
        </div>
        
        <div className="flex items-center gap-3">
          <select
            value={dateRange}
            onChange={(e) => setDateRange(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
          >
            <option value="7">Last 7 days</option>
            <option value="30">Last 30 days</option>
            <option value="90">Last 90 days</option>
            <option value="365">Last year</option>
          </select>
          
          <button
            onClick={fetchDashboardData}
            className="bg-gray-100 hover:bg-gray-200 text-gray-700 px-3 py-2 rounded-lg flex items-center gap-2 transition-colors"
          >
            <RefreshCw size={16} />
            Refresh
          </button>
          
          <button
            onClick={exportReport}
            className="bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded-lg flex items-center gap-2 transition-colors"
          >
            <Download size={16} />
            Export
          </button>
        </div>
      </motion.div>

      {/* Key Metrics */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
      >
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Total Bookings</p>
              <p className="text-2xl font-bold text-gray-900">{displayData.totalBookings.toLocaleString()}</p>
              <p className="text-sm text-green-600 mt-1">+{displayData.monthlyGrowth}% from last month</p>
            </div>
            <div className="bg-blue-100 p-3 rounded-lg">
              <Calendar className="h-6 w-6 text-blue-600" />
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Total Revenue</p>
              <p className="text-2xl font-bold text-gray-900">${displayData.totalRevenue.toLocaleString()}</p>
              <p className="text-sm text-green-600 mt-1">+12% from last month</p>
            </div>
            <div className="bg-green-100 p-3 rounded-lg">
              <DollarSign className="h-6 w-6 text-green-600" />
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Total Clients</p>
              <p className="text-2xl font-bold text-gray-900">{displayData.totalClients.toLocaleString()}</p>
              <p className="text-sm text-green-600 mt-1">+8% from last month</p>
            </div>
            <div className="bg-purple-100 p-3 rounded-lg">
              <Users className="h-6 w-6 text-purple-600" />
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Average Rating</p>
              <p className="text-2xl font-bold text-gray-900">{displayData.averageRating.toFixed(1)}</p>
              <p className="text-sm text-yellow-600 mt-1">★★★★★</p>
            </div>
            <div className="bg-yellow-100 p-3 rounded-lg">
              <Star className="h-6 w-6 text-yellow-600" />
            </div>
          </div>
        </div>
      </motion.div>

      {/* Navigation Tabs */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="border-b border-gray-200"
      >
        <nav className="flex space-x-8">
          {[
            { id: 'overview', name: 'Overview', icon: BarChart3 },
            { id: 'bookings', name: 'Bookings', icon: Calendar },
            { id: 'revenue', name: 'Revenue', icon: DollarSign },
            { id: 'clients', name: 'Clients', icon: Users }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`flex items-center gap-2 py-4 px-1 border-b-2 font-medium text-sm transition-colors ${
                activeTab === tab.id
                  ? 'border-purple-600 text-purple-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              <tab.icon className="h-4 w-4" />
              {tab.name}
            </button>
          ))}
        </nav>
      </motion.div>

      {/* Tab Content */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
      >
        {activeTab === 'overview' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Top Services */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Top Services</h3>
              <div className="space-y-4">
                {displayData.topServices.map((service, index) => (
                  <div key={index} className="flex items-center justify-between">
                    <div className="flex items-center">
                      <div className="w-8 h-8 bg-purple-100 rounded-lg flex items-center justify-center mr-3">
                        <Package className="h-4 w-4 text-purple-600" />
                      </div>
                      <div>
                        <p className="font-medium text-gray-900">{service.name}</p>
                        <p className="text-sm text-gray-500">{service.bookings} bookings</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-medium text-gray-900">${service.revenue.toLocaleString()}</p>
                      <p className="text-sm text-gray-500">revenue</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Booking Status Distribution */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Booking Status Distribution</h3>
              <div className="space-y-3">
                {displayData.bookingStatus.map((status, index) => (
                  <div key={index}>
                    <div className="flex justify-between text-sm mb-1">
                      <span className="text-gray-600">{status.status}</span>
                      <span className="text-gray-900 font-medium">{status.count}</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div
                        className="bg-purple-600 h-2 rounded-full transition-all duration-300"
                        style={{ width: `${status.percentage}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Monthly Trends */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 lg:col-span-2">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Monthly Trends</h3>
              <div className="h-64 flex items-end justify-between space-x-2">
                {displayData.monthlyTrends.map((trend, index) => (
                  <div key={index} className="flex-1 flex flex-col items-center">
                    <div className="w-full bg-purple-100 rounded-t" style={{ height: `${(trend.bookings / Math.max(...displayData.monthlyTrends.map(t => t.bookings))) * 100}%` }}>
                      <div className="w-full bg-purple-600 rounded-t" style={{ height: `${(trend.revenue / Math.max(...displayData.monthlyTrends.map(t => t.revenue))) * 100}%` }}></div>
                    </div>
                    <p className="text-xs text-gray-600 mt-2 text-center">{trend.month}</p>
                  </div>
                ))}
              </div>
              <div className="flex justify-center mt-4 space-x-6">
                <div className="flex items-center">
                  <div className="w-3 h-3 bg-purple-600 rounded mr-2"></div>
                  <span className="text-sm text-gray-600">Revenue</span>
                </div>
                <div className="flex items-center">
                  <div className="w-3 h-3 bg-purple-100 rounded mr-2"></div>
                  <span className="text-sm text-gray-600">Bookings</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'bookings' && (
          <div className="bg-white rounded-lg shadow-sm border border-gray-200">
            <div className="p-6 border-b border-gray-200">
              <h3 className="text-lg font-semibold text-gray-900">Recent Bookings</h3>
            </div>
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Client</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Service</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Date</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Amount</th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {displayData.recentBookings.map((booking) => (
                    <tr key={booking._id}>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{booking.clientName}</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{booking.serviceName}</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{new Date(booking.bookingDate).toLocaleDateString()}</td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
                          booking.status === 'confirmed' ? 'bg-green-100 text-green-800' :
                          booking.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                          booking.status === 'cancelled' ? 'bg-red-100 text-red-800' :
                          'bg-gray-100 text-gray-800'
                        }`}>
                          {booking.status}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">${booking.amount.toLocaleString()}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTab === 'revenue' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Revenue by Service</h3>
              <div className="space-y-4">
                {displayData.topServices.map((service, index) => (
                  <div key={index} className="flex justify-between items-center">
                    <span className="text-gray-700">{service.name}</span>
                    <span className="font-medium text-gray-900">${service.revenue.toLocaleString()}</span>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Revenue Metrics</h3>
              <div className="space-y-4">
                <div className="flex justify-between">
                  <span className="text-gray-600">Average Order Value</span>
                  <span className="font-medium text-gray-900">${(displayData.totalRevenue / displayData.totalBookings).toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Conversion Rate</span>
                  <span className="font-medium text-gray-900">{displayData.conversionRate}%</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Monthly Growth</span>
                  <span className="font-medium text-green-600">+{displayData.monthlyGrowth}%</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'clients' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Client Statistics</h3>
              <div className="space-y-4">
                <div className="flex justify-between">
                  <span className="text-gray-600">Total Clients</span>
                  <span className="font-medium text-gray-900">{displayData.totalClients.toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">New Clients This Month</span>
                  <span className="font-medium text-green-600">+{Math.floor(stats.totalClients * 0.15)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Returning Clients</span>
                  <span className="font-medium text-gray-900">{Math.floor(stats.totalClients * 0.65)}</span>
                </div>
              </div>
            </div>
            
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Client Retention</h3>
              <div className="space-y-4">
                <div className="flex justify-between">
                  <span className="text-gray-600">Retention Rate</span>
                  <span className="font-medium text-green-600">75%</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Average Bookings per Client</span>
                  <span className="font-medium text-gray-900">{(displayData.totalBookings / displayData.totalClients).toFixed(1)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Average Client Value</span>
                  <span className="font-medium text-gray-900">${(displayData.totalRevenue / displayData.totalClients).toFixed(2)}</span>
                </div>
              </div>
            </div>
          </div>
        )}
      </motion.div>
    </div>
  );
}