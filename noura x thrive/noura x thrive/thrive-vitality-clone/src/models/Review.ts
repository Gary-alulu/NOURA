import mongoose, { Document, Schema } from 'mongoose';

export interface IReview extends Document {
  _id: string;
  bookingId: string;
  clientId: string;
  serviceId: string;
  staffId: string;
  rating: number; // 1-5 stars
  title: string;
  comment: string;
  images?: string[];
  isVerified: boolean; // verified as actual booking
  isApproved: boolean;
  isFeatured: boolean;
  helpfulVotes: number;
  response?: {
    text: string;
    author: string;
    createdAt: Date;
  };
  tags?: string[]; // e.g., ['relaxing', 'professional', 'clean']
  createdAt: Date;
  updatedAt: Date;
}

const ReviewSchema = new Schema<IReview>(
  {
    bookingId: {
      type: String,
      required: true,
      index: true,
    },
    clientId: {
      type: String,
      required: true,
      index: true,
    },
    serviceId: {
      type: String,
      required: true,
      index: true,
    },
    staffId: {
      type: String,
      required: true,
      index: true,
    },
    rating: {
      type: Number,
      required: true,
      min: 1,
      max: 5,
    },
    title: {
      type: String,
      required: true,
      trim: true,
      maxlength: 100,
    },
    comment: {
      type: String,
      required: true,
      trim: true,
      maxlength: 1000,
    },
    images: [{
      type: String,
      trim: true,
    }],
    isVerified: {
      type: Boolean,
      default: false,
    },
    isApproved: {
      type: Boolean,
      default: false,
    },
    isFeatured: {
      type: Boolean,
      default: false,
    },
    helpfulVotes: {
      type: Number,
      default: 0,
    },
    response: {
      text: {
        type: String,
        trim: true,
        maxlength: 500,
      },
      author: {
        type: String,
        trim: true,
      },
      createdAt: {
        type: Date,
        default: Date.now,
      },
    },
    tags: [{
      type: String,
      trim: true,
      lowercase: true,
    }],
  },
  {
    timestamps: true,
  }
);

// Compound index for efficient querying
ReviewSchema.index({ serviceId: 1, rating: -1 });
ReviewSchema.index({ staffId: 1, rating: -1 });
ReviewSchema.index({ clientId: 1, createdAt: -1 });
ReviewSchema.index({ isApproved: 1, isFeatured: -1, createdAt: -1 });

// Calculate average rating for a service
ReviewSchema.statics.getAverageRating = async function(serviceId: string) {
  const result = await this.aggregate([
    { $match: { serviceId, isApproved: true } },
    {
      $group: {
        _id: '$serviceId',
        averageRating: { $avg: '$rating' },
        totalReviews: { $sum: 1 },
      },
    },
  ]);
  
  return result.length > 0 ? result[0] : { averageRating: 0, totalReviews: 0 };
};

// Calculate average rating for a staff member
ReviewSchema.statics.getStaffAverageRating = async function(staffId: string) {
  const result = await this.aggregate([
    { $match: { staffId, isApproved: true } },
    {
      $group: {
        _id: '$staffId',
        averageRating: { $avg: '$rating' },
        totalReviews: { $sum: 1 },
      },
    },
  ]);
  
  return result.length > 0 ? result[0] : { averageRating: 0, totalReviews: 0 };
};

export default mongoose.models.Review || mongoose.model<IReview>('Review', ReviewSchema);