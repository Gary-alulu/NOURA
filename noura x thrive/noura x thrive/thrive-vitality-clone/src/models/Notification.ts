import mongoose, { Document, Schema } from 'mongoose';

export interface INotification extends Document {
  _id: string;
  title: string;
  message: string;
  type: 'booking' | 'reminder' | 'promotion' | 'system' | 'alert';
  priority: 'low' | 'medium' | 'high';
  recipient: {
    type: 'user' | 'role' | 'all';
    id?: string;
    role?: string;
  };
  readBy: Array<{
    userId: string;
    readAt: Date;
  }>;
  isRead: boolean;
  scheduledFor?: Date;
  sentAt?: Date;
  expiresAt?: Date;
  data?: Record<string, any>;
  createdAt: Date;
  updatedAt: Date;
}

const NotificationSchema = new Schema<INotification>(
  {
    title: {
      type: String,
      required: true,
      trim: true,
      maxlength: 100,
    },
    message: {
      type: String,
      required: true,
      trim: true,
      maxlength: 500,
    },
    type: {
      type: String,
      enum: ['booking', 'reminder', 'promotion', 'system', 'alert'],
      required: true,
    },
    priority: {
      type: String,
      enum: ['low', 'medium', 'high'],
      default: 'medium',
    },
    recipient: {
      type: {
        type: String,
        enum: ['user', 'role', 'all'],
        required: true,
      },
      id: String,
      role: String,
    },
    readBy: [
      {
        userId: { type: String, required: true },
        readAt: { type: Date, default: Date.now },
      },
    ],
    isRead: {
      type: Boolean,
      default: false,
    },
    scheduledFor: Date,
    sentAt: Date,
    expiresAt: Date,
    data: {
      type: Schema.Types.Mixed,
      default: {},
    },
  },
  {
    timestamps: true,
  }
);

// Indexes for efficient querying
NotificationSchema.index({ recipient: 1, createdAt: -1 });
NotificationSchema.index({ type: 1, priority: -1 });
NotificationSchema.index({ expiresAt: 1 }, { expireAfterSeconds: 0 });

export default mongoose.models.Notification || mongoose.model<INotification>('Notification', NotificationSchema);