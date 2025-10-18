import clientPromise from '@/lib/mongodb';
import { ObjectId } from 'mongodb';

export interface NotificationData {
  userId: string;
  bookingId?: string;
  category: 'booking' | 'reminder' | 'cancellation' | 'system' | 'promotion';
  type: string;
  title: string;
  message: string;
  scheduledFor?: Date;
  metadata?: Record<string, any>;
}

export class NotificationService {
  private static instance: NotificationService;
  
  private constructor() {}
  
  public static getInstance(): NotificationService {
    if (!NotificationService.instance) {
      NotificationService.instance = new NotificationService();
    }
    return NotificationService.instance;
  }

  async createNotification(data: NotificationData): Promise<string> {
    try {
      const client = await clientPromise;
      const db = client.db('thrive-vitality');

      const notification = {
        ...data,
        read: false,
        createdAt: new Date(),
        updatedAt: new Date()
      };

      const result = await db.collection('notifications').insertOne(notification);
      
      if (!result.insertedId) {
        throw new Error('Failed to create notification');
      }

      return result.insertedId.toString();
    } catch (error) {
      console.error('Error creating notification:', error);
      throw error;
    }
  }

  async createBookingNotification(
    userId: string,
    bookingId: string,
    type: 'created' | 'updated' | 'cancelled' | 'confirmed' | 'reminder',
    bookingData?: any
  ): Promise<string> {
    const messages = {
      created: 'Your booking has been successfully created.',
      updated: 'Your booking has been updated.',
      cancelled: 'Your booking has been cancelled.',
      confirmed: 'Your booking has been confirmed.',
      reminder: 'Reminder: You have a booking coming up soon.'
    };

    const notificationData: NotificationData = {
      userId,
      bookingId,
      category: type === 'reminder' ? 'reminder' : 'booking',
      type,
      title: `Booking ${type}`,
      message: messages[type],
      metadata: bookingData
    };

    return this.createNotification(notificationData);
  }

  async createReminderNotification(
    userId: string,
    bookingId: string,
    bookingData: any,
    hoursBefore: number = 24
  ): Promise<string> {
    const scheduledFor = new Date(bookingData.date);
    scheduledFor.setHours(scheduledFor.getHours() - hoursBefore);

    return this.createNotification({
      userId,
      bookingId,
      category: 'reminder',
      type: 'reminder',
      title: 'Booking Reminder',
      message: `Reminder: You have a ${bookingData.service} booking in ${hoursBefore} hours.`,
      scheduledFor,
      metadata: bookingData
    });
  }

  async markAsRead(notificationId: string): Promise<void> {
    try {
      const client = await clientPromise;
      const db = client.db('thrive-vitality');

      await db.collection('notifications').updateOne(
        { _id: new ObjectId(notificationId) },
        { 
          $set: { 
            read: true,
            readAt: new Date(),
            updatedAt: new Date()
          } 
        }
      );
    } catch (error) {
      console.error('Error marking notification as read:', error);
      throw error;
    }
  }

  async markAllAsRead(userId: string): Promise<number> {
    try {
      const client = await clientPromise;
      const db = client.db('thrive-vitality');

      const result = await db.collection('notifications').updateMany(
        { userId, read: false },
        { 
          $set: { 
            read: true,
            readAt: new Date(),
            updatedAt: new Date()
          } 
        }
      );

      return result.modifiedCount;
    } catch (error) {
      console.error('Error marking all notifications as read:', error);
      throw error;
    }
  }

  async getUnreadCount(userId: string): Promise<number> {
    try {
      const client = await clientPromise;
      const db = client.db('thrive-vitality');

      const count = await db.collection('notifications').countDocuments({
        userId,
        read: false
      });

      return count;
    } catch (error) {
      console.error('Error getting unread count:', error);
      throw error;
    }
  }

  async deleteNotification(notificationId: string): Promise<void> {
    try {
      const client = await clientPromise;
      const db = client.db('thrive-vitality');

      const result = await db.collection('notifications').deleteOne({
        _id: new ObjectId(notificationId)
      });

      if (result.deletedCount === 0) {
        throw new Error('Notification not found');
      }
    } catch (error) {
      console.error('Error deleting notification:', error);
      throw error;
    }
  }
}

export const notificationService = NotificationService.getInstance();