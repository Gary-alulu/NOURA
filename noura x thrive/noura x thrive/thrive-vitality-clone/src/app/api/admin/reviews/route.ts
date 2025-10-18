import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import Review from '@/models/Review';
import { connectToDatabase } from '@/lib/mongodb';

// GET /api/admin/reviews - Get all reviews with filtering and pagination
export async function GET(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    
    if (!session?.user?.email) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    await connectToDatabase();

    const { searchParams } = new URL(request.url);
    const page = parseInt(searchParams.get('page') || '1');
    const limit = parseInt(searchParams.get('limit') || '10');
    const serviceId = searchParams.get('serviceId');
    const staffId = searchParams.get('staffId');
    const rating = searchParams.get('rating');
    const status = searchParams.get('status'); // approved, pending, featured
    const search = searchParams.get('search');

    const skip = (page - 1) * limit;

    // Build query
    const query: any = {};
    if (serviceId) query.serviceId = serviceId;
    if (staffId) query.staffId = staffId;
    if (rating) query.rating = parseInt(rating);
    if (status) {
      switch (status) {
        case 'approved':
          query.isApproved = true;
          break;
        case 'pending':
          query.isApproved = false;
          break;
        case 'featured':
          query.isFeatured = true;
          break;
      }
    }
    if (search) {
      query.$or = [
        { title: { $regex: search, $options: 'i' } },
        { comment: { $regex: search, $options: 'i' } },
      ];
    }

    const reviews = await Review.find(query)
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit)
      .lean();

    const total = await Review.countDocuments(query);

    // Calculate statistics
    const stats = await Review.aggregate([
      { $match: query },
      {
        $group: {
          _id: null,
          averageRating: { $avg: '$rating' },
          totalReviews: { $sum: 1 },
          ratingDistribution: {
            $push: '$rating',
          },
        },
      },
    ]);

    const ratingDistribution = [5, 4, 3, 2, 1].reduce((acc, rating) => {
      acc[rating] = reviews.filter(r => r.rating === rating).length;
      return acc;
    }, {} as Record<number, number>);

    return NextResponse.json({
      reviews,
      pagination: {
        page,
        limit,
        total,
        pages: Math.ceil(total / limit),
      },
      stats: stats[0] || { averageRating: 0, totalReviews: 0 },
      ratingDistribution,
    });
  } catch (error) {
    console.error('Error fetching reviews:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

// POST /api/admin/reviews - Create a new review (for admin testing)
export async function POST(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    
    if (!session?.user?.email) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    await connectToDatabase();

    const body = await request.json();
    const { bookingId, clientId, serviceId, staffId, rating, title, comment, images, tags } = body;

    // Validate required fields
    if (!bookingId || !clientId || !serviceId || !staffId || !rating || !title || !comment) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
    }

    // Validate rating
    if (rating < 1 || rating > 5) {
      return NextResponse.json({ error: 'Rating must be between 1 and 5' }, { status: 400 });
    }

    // Check if review already exists for this booking
    const existingReview = await Review.findOne({ bookingId });
    if (existingReview) {
      return NextResponse.json({ error: 'Review already exists for this booking' }, { status: 400 });
    }

    const review = new Review({
      bookingId,
      clientId,
      serviceId,
      staffId,
      rating,
      title,
      comment,
      images,
      tags,
      isVerified: true, // Admin created reviews are verified
      isApproved: true, // Admin created reviews are auto-approved
    });

    await review.save();

    return NextResponse.json({ review }, { status: 201 });
  } catch (error) {
    console.error('Error creating review:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}