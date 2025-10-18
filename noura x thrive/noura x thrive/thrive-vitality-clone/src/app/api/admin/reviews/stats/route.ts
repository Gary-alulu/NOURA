import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { connectToDatabase } from '@/lib/mongodb';
import Review from '@/models/Review';

export async function GET(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    
    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    if (session.user.role !== 'admin') {
      return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
    }

    await connectToDatabase();

    // Get review statistics
    const stats = await Review.aggregate([
      {
        $group: {
          _id: null,
          totalReviews: { $sum: 1 },
          averageRating: { $avg: '$rating' },
          ratingDistribution: {
            $push: {
              $cond: [
                { $eq: ['$rating', 5] },
                'five',
                {
                  $cond: [
                    { $eq: ['$rating', 4] },
                    'four',
                    {
                      $cond: [
                        { $eq: ['$rating', 3] },
                        'three',
                        {
                          $cond: [
                            { $eq: ['$rating', 2] },
                            'two',
                            'one'
                          ]
                        }
                      ]
                    }
                  ]
                }
              ]
            }
          }
        }
      }
    ]);

    // Count reviews by rating
    const ratingCounts = await Review.aggregate([
      {
        $group: {
          _id: '$rating',
          count: { $sum: 1 }
        }
      }
    ]);

    const ratingDistribution = {
      5: ratingCounts.find(r => r._id === 5)?.count || 0,
      4: ratingCounts.find(r => r._id === 4)?.count || 0,
      3: ratingCounts.find(r => r._id === 3)?.count || 0,
      2: ratingCounts.find(r => r._id === 2)?.count || 0,
      1: ratingCounts.find(r => r._id === 1)?.count || 0,
    };

    const result = {
      totalReviews: stats[0]?.totalReviews || 0,
      averageRating: stats[0]?.averageRating || 0,
      ratingDistribution,
      pendingReviews: await Review.countDocuments({ isApproved: false }),
      featuredReviews: await Review.countDocuments({ isFeatured: true }),
      verifiedReviews: await Review.countDocuments({ isVerified: true }),
    };

    return NextResponse.json(result);
  } catch (error) {
    console.error('Error fetching review stats:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}