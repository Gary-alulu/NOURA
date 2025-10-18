'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Bell, 
  X, 
  Check, 
  Clock, 
  AlertCircle, 
  Info, 
  MessageCircle,
  Calendar,
  User,
  DollarSign,
  Settings,
  Trash2,
  RefreshCw,
  Filter,
  Search
} from 'lucide-react';

interface Notification {
  _id: string;
  title: string;
  message: string;
  type: 'info' | 'success' | 'warning' | 'error';
  category: 'booking' | 'payment' | 'system' | 'user' | 'reminder';
  read: boolean;
  createdAt: string;
  actionUrl?: string;
  actionText?: string;
  userId?: string;
  bookingId?: string;
  relatedData?: any;
}

interface NotificationStats {
  total: number;
  unread: number;
  byCategory: Record<string, number>;
  byType: Record<string, number>;
}

export default function NotificationCenter() {
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [filteredNotifications, setFilteredNotifications] = useState<Notification[]>([]);
  const [stats, setStats] = useState<NotificationStats>({
    total: 0,
    unread: 0,
    byCategory: {},
    byType: {}
  });
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<'all' | 'unread' | 'booking' | 'payment' | 'system' | 'user' | 'reminder'>('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [showDropdown, setShowDropdown] = useState(false);
  const [selectedNotification, setSelectedNotification] = useState<Notification | null>(null);

  useEffect(() => {
    fetchNotifications();
    
    // Set up polling for new notifications
    const interval = setInterval(fetchNotifications, 30000); // Check every 30 seconds
    
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    filterNotifications();
  }, [notifications, filter, searchTerm]);

  const fetchNotifications = async () => {
    try {
      const response = await fetch('/api/admin/notifications');
      const result = await response.json();
      
      if (result.success) {
        setNotifications(result.data);
        calculateStats(result.data);
      }
    } catch (error) {
      console.error('Error fetching notifications:', error);
      // Use sample data for development
      const sampleNotifications: Notification[] = [
        {
          _id: '1',
          title: 'New Booking Received',
          message: 'John Doe booked a Swedish Massage for tomorrow at 2:00 PM',
          type: 'info',
          category: 'booking',
          read: false,
          createdAt: new Date(Date.now() - 1000 * 60 * 5).toISOString(),
          actionUrl: '/admin/bookings/1',
          actionText: 'View Booking',
          bookingId: '1',
          userId: 'user1'
        },
        {
          _id: '2',
          title: 'Payment Confirmed',
          message: 'Payment of $120 received for Deep Tissue Massage',
          type: 'success',
          category: 'payment',
          read: false,
          createdAt: new Date(Date.now() - 1000 * 60 * 15).toISOString(),
          actionUrl: '/admin/payments/1',
          actionText: 'View Payment',
          relatedData: { amount: 120, service: 'Deep Tissue Massage' }
        },
        {
          _id: '3',
          title: 'System Maintenance',
          message: 'System will undergo maintenance tonight from 2:00 AM to 4:00 AM',
          type: 'warning',
          category: 'system',
          read: true,
          createdAt: new Date(Date.now() - 1000 * 60 * 60 * 2).toISOString()
        },
        {
          _id: '4',
          title: 'Booking Reminder',
          message: 'Sarah Johnson has an appointment in 30 minutes',
          type: 'reminder',
          category: 'reminder',
          read: false,
          createdAt: new Date(Date.now() - 1000 * 60 * 60).toISOString(),
          actionUrl: '/admin/bookings/2',
          actionText: 'View Details',
          bookingId: '2'
        }
      ];
      setNotifications(sampleNotifications);
      calculateStats(sampleNotifications);
    } finally {
      setLoading(false);
    }
  };

  const calculateStats = (notificationList: Notification[]) => {
    const stats: NotificationStats = {
      total: notificationList.length,
      unread: notificationList.filter(n => !n.read).length,
      byCategory: {},
      byType: {}
    };

    notificationList.forEach(notification => {
      stats.byCategory[notification.category] = (stats.byCategory[notification.category] || 0) + 1;
      stats.byType[notification.type] = (stats.byType[notification.type] || 0) + 1;
    });

    setStats(stats);
  };

  const filterNotifications = () => {
    let filtered = notifications;

    // Apply category filter
    if (filter !== 'all') {
      if (filter === 'unread') {
        filtered = filtered.filter(n => !n.read);
      } else {
        filtered = filtered.filter(n => n.category === filter);
      }
    }

    // Apply search filter
    if (searchTerm) {
      filtered = filtered.filter(n => 
        n.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        n.message.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    setFilteredNotifications(filtered);
  };

  const markAsRead = async (notificationId: string) => {
    try {
      await fetch(`/api/admin/notifications/${notificationId}/read`, {
        method: 'PUT'
      });
      
      setNotifications(prev => 
        prev.map(n => n._id === notificationId ? { ...n, read: true } : n)
      );
    } catch (error) {
      console.error('Error marking notification as read:', error);
    }
  };

  const markAllAsRead = async () => {
    try {
      await fetch('/api/admin/notifications/read-all', {
        method: 'PUT'
      });
      
      setNotifications(prev => prev.map(n => ({ ...n, read: true })));
    } catch (error) {
      console.error('Error marking all notifications as read:', error);
    }
  };

  const deleteNotification = async (notificationId: string) => {
    try {
      await fetch(`/api/admin/notifications/${notificationId}`, {
        method: 'DELETE'
      });
      
      setNotifications(prev => prev.filter(n => n._id !== notificationId));
    } catch (error) {
      console.error('Error deleting notification:', error);
    }
  };

  const clearAllNotifications = async () => {
    if (!confirm('Are you sure you want to clear all notifications?')) return;
    
    try {
      await fetch('/api/admin/notifications/clear-all', {
        method: 'DELETE'
      });
      
      setNotifications([]);
    } catch (error) {
      console.error('Error clearing notifications:', error);
    }
  };

  const getNotificationIcon = (category: string, type: string) => {
    const iconClass = "h-5 w-5";
    
    switch (category) {
      case 'booking':
        return <Calendar className={iconClass} />;
      case 'payment':
        return <DollarSign className={iconClass} />;
      case 'system':
        return <Settings className={iconClass} />;
      case 'user':
        return <User className={iconClass} />;
      case 'reminder':
        return <Clock className={iconClass} />;
      default:
        return <MessageCircle className={iconClass} />;
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'success':
        return 'text-green-600 bg-green-100';
      case 'warning':
        return 'text-yellow-600 bg-yellow-100';
      case 'error':
        return 'text-red-600 bg-red-100';
      default:
        return 'text-blue-600 bg-blue-100';
    }
  };

  const formatTimeAgo = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffInSeconds = Math.floor((now.getTime() - date.getTime()) / 1000);

    if (diffInSeconds < 60) return 'just now';
    if (diffInSeconds < 3600) return `${Math.floor(diffInSeconds / 60)}m ago`;
    if (diffInSeconds < 86400) return `${Math.floor(diffInSeconds / 3600)}h ago`;
    return `${Math.floor(diffInSeconds / 86400)}d ago`;
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Notifications</h1>
          <p className="text-gray-600 mt-1">Stay updated with your business activities</p>
        </div>
        
        <div className="flex items-center gap-3">
          <div className="relative">
            <button
              onClick={() => setShowDropdown(!showDropdown)}
              className="bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded-lg flex items-center gap-2 transition-colors"
            >
              <Bell className="h-4 w-4" />
              {stats.unread > 0 && (
                <span className="bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                  {stats.unread}
                </span>
              )}
            </button>
            
            {showDropdown && (
              <div className="absolute right-0 mt-2 w-64 bg-white rounded-lg shadow-lg border border-gray-200 z-50">
                <div className="p-4 border-b border-gray-200">
                  <h3 className="font-semibold text-gray-900">Quick Actions</h3>
                </div>
                <div className="p-2">
                  <button
                    onClick={markAllAsRead}
                    className="w-full text-left px-3 py-2 text-sm text-gray-700 hover:bg-gray-100 rounded"
                  >
                    Mark all as read
                  </button>
                  <button
                    onClick={clearAllNotifications}
                    className="w-full text-left px-3 py-2 text-sm text-red-600 hover:bg-red-50 rounded"
                  >
                    Clear all notifications
                  </button>
                  <button
                    onClick={() => {
                      setShowDropdown(false);
                      fetchNotifications();
                    }}
                    className="w-full text-left px-3 py-2 text-sm text-gray-700 hover:bg-gray-100 rounded"
                  >
                    Refresh notifications
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Total</p>
              <p className="text-2xl font-bold text-gray-900">{stats.total}</p>
            </div>
            <div className="bg-blue-100 p-2 rounded-lg">
              <Bell className="h-6 w-6 text-blue-600" />
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Unread</p>
              <p className="text-2xl font-bold text-gray-900">{stats.unread}</p>
            </div>
            <div className="bg-red-100 p-2 rounded-lg">
              <AlertCircle className="h-6 w-6 text-red-600" />
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Bookings</p>
              <p className="text-2xl font-bold text-gray-900">{stats.byCategory.booking || 0}</p>
            </div>
            <div className="bg-green-100 p-2 rounded-lg">
              <Calendar className="h-6 w-6 text-green-600" />
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Payments</p>
              <p className="text-2xl font-bold text-gray-900">{stats.byCategory.payment || 0}</p>
            </div>
            <div className="bg-purple-100 p-2 rounded-lg">
              <DollarSign className="h-6 w-6 text-purple-600" />
            </div>
          </div>
        </div>
      </div>

      {/* Filters and Search */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="flex-1">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search notifications..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
              />
            </div>
          </div>
          
          <div className="flex gap-2">
            <select
              value={filter}
              onChange={(e) => setFilter(e.target.value as any)}
              className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
            >
              <option value="all">All</option>
              <option value="unread">Unread</option>
              <option value="booking">Bookings</option>
              <option value="payment">Payments</option>
              <option value="system">System</option>
              <option value="user">Users</option>
              <option value="reminder">Reminders</option>
            </select>
            
            <button
              onClick={fetchNotifications}
              className="bg-gray-100 hover:bg-gray-200 text-gray-700 px-3 py-2 rounded-lg flex items-center gap-2 transition-colors"
            >
              <RefreshCw className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Notifications List */}
      <div className="space-y-4">
        {loading ? (
          <div className="flex items-center justify-center py-12">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-purple-600"></div>
          </div>
        ) : filteredNotifications.length === 0 ? (
          <div className="text-center py-12">
            <Bell className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <p className="text-gray-500">No notifications found</p>
          </div>
        ) : (
          <AnimatePresence>
            {filteredNotifications.map((notification) => (
              <motion.div
                key={notification._id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className={`bg-white rounded-lg shadow-sm border p-4 ${
                  !notification.read ? 'border-purple-200 bg-purple-50' : 'border-gray-200'
                }`}
              >
                <div className="flex items-start gap-4">
                  <div className={`p-2 rounded-lg ${getTypeColor(notification.type)}`}>
                    {getNotificationIcon(notification.category, notification.type)}
                  </div>
                  
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex-1">
                        <h3 className="text-sm font-medium text-gray-900">
                          {notification.title}
                        </h3>
                        <p className="text-sm text-gray-600 mt-1">
                          {notification.message}
                        </p>
                        
                        {notification.actionUrl && notification.actionText && (
                          <div className="mt-2">
                            <a
                              href={notification.actionUrl}
                              className="text-sm text-purple-600 hover:text-purple-700 font-medium"
                              onClick={() => markAsRead(notification._id)}
                            >
                              {notification.actionText} →
                            </a>
                          </div>
                        )}
                      </div>
                      
                      <div className="flex items-center gap-2">
                        <span className="text-xs text-gray-500">
                          {formatTimeAgo(notification.createdAt)}
                        </span>
                        
                        {!notification.read && (
                          <button
                            onClick={() => markAsRead(notification._id)}
                            className="text-purple-600 hover:text-purple-700"
                            title="Mark as read"
                          >
                            <Check className="h-4 w-4" />
                          </button>
                        )}
                        
                        <button
                          onClick={() => deleteNotification(notification._id)}
                          className="text-gray-400 hover:text-red-600"
                          title="Delete"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        )}
      </div>
    </div>
  );
}