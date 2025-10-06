'use client';

import { useState, useEffect } from 'react';
import { Star, ThumbsUp, MessageSquare, User, Calendar, Search, Filter, Eye, Check, X, Flag, Award } from 'lucide-react';

interface Review {
  _id: string;
  bookingId: string;
  clientId: string;
  serviceId: string;
  staffId: string;
  rating: number;
  title: string;
  comment: string;
  images?: string[];
  isVerified: boolean;
  isApproved: boolean;
  isFeatured: boolean;
  helpfulVotes: number;
  response?: {
    text: string;
    author: string;
    createdAt: string;
  };
  tags?: string[];
  createdAt: string;
  clientName?: string;
  serviceName?: string;
  staffName?: string;
}

export default function ReviewManagement() {
  const [reviews, setReviews] = useState<Review[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<'all' | 'approved' | 'pending' | 'featured'>('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedReview, setSelectedReview] = useState<Review | null>(null);
  const [showResponseModal, setShowResponseModal] = useState(false);
  const [responseText, setResponseText] = useState('');
  const [stats, setStats] = useState({
    averageRating: 0,
    totalReviews: 0,
    ratingDistribution: {} as Record<number, number>,
  });

  useEffect(() => {
    fetchReviews();
  }, []);

  const useSampleData = () => {
    const sampleReviews: Review[] = [
      {
        _id: '1',
        bookingId: 'booking1',
        clientId: 'client1',
        serviceId: 'service1',
        staffId: 'staff1',
        rating: 5,
        title: 'Amazing Experience!',
        comment: 'The Swedish massage was absolutely incredible. The therapist was very professional and the atmosphere was so relaxing. I will definitely be coming back!',
        isVerified: true,
        isApproved: true,
        isFeatured: true,
        helpfulVotes: 12,
        tags: ['relaxing', 'professional'],
        createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24).toISOString(),
        clientName: 'Sarah Johnson',
        serviceName: 'Swedish Massage',
        staffName: 'Anna Smith',
      },
      {
        _id: '2',
        bookingId: 'booking2',
        clientId: 'client2',
        serviceId: 'service2',
        staffId: 'staff2',
        rating: 4,
        title: 'Great Service',
        comment: 'Very good deep tissue massage. Helped with my back pain significantly.',
        isVerified: true,
        isApproved: false,
        isFeatured: false,
        helpfulVotes: 8,
        tags: ['therapeutic'],
        createdAt: new Date(Date.now() - 1000 * 60 * 60 * 48).toISOString(),
        clientName: 'Mike Chen',
        serviceName: 'Deep Tissue Massage',
        staffName: 'David Wilson',
      },
    ];
    setReviews(sampleReviews);
    setStats({
      averageRating: 4.5,
      totalReviews: 2,
      ratingDistribution: { 5: 1, 4: 1, 3: 0, 2: 0, 1: 0 },
    });
  };

  const fetchReviews = async () => {
    try {
      const response = await fetch('/api/admin/reviews');
      const data = await response.json();
      
      if (response.ok && data.reviews) {
        setReviews(data.reviews);
        setStats({
          averageRating: data.stats?.averageRating || 0,
          totalReviews: data.stats?.totalReviews || 0,
          ratingDistribution: data.ratingDistribution || {},
        });
      } else {
        console.error('API response error:', data.error || 'Unknown error');
        // Use sample data as fallback
        useSampleData();
      }
    } catch (error) {
      console.error('Error fetching reviews:', error);
      useSampleData();
    } finally {
      setLoading(false);
    }
  };

  const updateReview = async (reviewId: string, updates: any) => {
    try {
      const response = await fetch(`/api/admin/reviews/${reviewId}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(updates),
      });

      if (response.ok) {
        setReviews(reviews.map(review => 
          review._id === reviewId ? { ...review, ...updates } : review
        ));
      }
    } catch (error) {
      console.error('Error updating review:', error);
    }
  };

  const submitResponse = async () => {
    if (!selectedReview || !responseText.trim()) return;

    try {
      const response = await fetch(`/api/admin/reviews/${selectedReview._id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          response: {
            text: responseText.trim(),
            author: 'Admin',
          },
        }),
      });

      if (response.ok) {
        setReviews(reviews.map(review => 
          review._id === selectedReview._id 
            ? { 
                ...review, 
                response: {
                  text: responseText.trim(),
                  author: 'Admin',
                  createdAt: new Date().toISOString(),
                }
              }
            : review
        ));
        setShowResponseModal(false);
        setResponseText('');
        setSelectedReview(null);
      }
    } catch (error) {
      console.error('Error submitting response:', error);
    }
  };

  const filteredReviews = reviews.filter(review => {
    const matchesFilter = 
      filter === 'all' ||
      (filter === 'approved' && review.isApproved) ||
      (filter === 'pending' && !review.isApproved) ||
      (filter === 'featured' && review.isFeatured);

    const matchesSearch = 
      searchTerm === '' ||
      review.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      review.comment.toLowerCase().includes(searchTerm.toLowerCase()) ||
      review.clientName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      review.serviceName?.toLowerCase().includes(searchTerm.toLowerCase());

    return matchesFilter && matchesSearch;
  });

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        className={`w-4 h-4 ${
          i < rating ? 'text-yellow-400 fill-current' : 'text-gray-300'
        }`}
      />
    ));
  };

  if (loading) {
    return (
      <div className="p-6">
        <div className="animate-pulse space-y-4">
          <div className="h-8 bg-gray-200 rounded w-1/4"></div>
          <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
            {[...Array(5)].map((_, i) => (
              <div key={i} className="h-24 bg-gray-200 rounded"></div>
            ))}
          </div>
          <div className="space-y-2">
            <div className="h-32 bg-gray-200 rounded"></div>
            <div className="h-32 bg-gray-200 rounded"></div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Review Management</h1>
          <p className="text-gray-600">Manage customer reviews and ratings</p>
        </div>
        <div className="flex items-center space-x-2">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
            <input
              type="text"
              placeholder="Search reviews..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value as any)}
            className="border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="all">All Reviews</option>
            <option value="approved">Approved</option>
            <option value="pending">Pending</option>
            <option value="featured">Featured</option>
          </select>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
        <div className="bg-white p-4 rounded-lg shadow">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Average Rating</p>
              <p className="text-2xl font-bold text-gray-900">{stats.averageRating.toFixed(1)}</p>
            </div>
            <div className="flex">
              {renderStars(Math.round(stats.averageRating))}
            </div>
          </div>
        </div>
        <div className="bg-white p-4 rounded-lg shadow">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Total Reviews</p>
              <p className="text-2xl font-bold text-gray-900">{stats.totalReviews}</p>
            </div>
            <MessageSquare className="w-8 h-8 text-blue-500" />
          </div>
        </div>
        {[5, 4, 3, 2, 1].map((rating) => (
          <div key={rating} className="bg-white p-4 rounded-lg shadow">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">{rating} Star</p>
                <p className="text-2xl font-bold text-gray-900">
                  {stats.ratingDistribution[rating] || 0}
                </p>
              </div>
              <Star className={`w-8 h-8 ${rating >= 4 ? 'text-yellow-400' : rating >= 3 ? 'text-orange-400' : 'text-gray-400'}`} />
            </div>
          </div>
        ))}
      </div>

      {/* Reviews List */}
      <div className="bg-white rounded-lg shadow">
        <div className="p-4 border-b border-gray-200">
          <h2 className="text-lg font-semibold">Reviews</h2>
        </div>
        <div className="divide-y divide-gray-200">
          {filteredReviews.length === 0 ? (
            <div className="p-8 text-center text-gray-500">
              <MessageSquare className="w-12 h-12 mx-auto mb-4 text-gray-300" />
              <p>No reviews found</p>
            </div>
          ) : (
            filteredReviews.map((review) => (
              <div key={review._id} className="p-6">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center space-x-2 mb-2">
                      <div className="flex">{renderStars(review.rating)}</div>
                      <span className="text-sm text-gray-600">
                        {review.rating} out of 5
                      </span>
                      {review.isVerified && (
                        <span className="bg-green-100 text-green-800 text-xs px-2 py-1 rounded-full">
                          Verified
                        </span>
                      )}
                      {review.isFeatured && (
                        <span className="bg-yellow-100 text-yellow-800 text-xs px-2 py-1 rounded-full">
                          Featured
                        </span>
                      )}
                    </div>
                    <h3 className="font-semibold text-gray-900 mb-2">{review.title}</h3>
                    <p className="text-gray-700 mb-3">{review.comment}</p>
                    {review.tags && review.tags.length > 0 && (
                      <div className="flex flex-wrap gap-1 mb-3">
                        {review.tags.map((tag) => (
                          <span key={tag} className="bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded">
                            {tag}
                          </span>
                        ))}
                      </div>
                    )}
                    <div className="flex items-center space-x-4 text-sm text-gray-500 mb-3">
                      <div className="flex items-center space-x-1">
                        <User className="w-4 h-4" />
                        <span>{review.clientName || 'Anonymous'}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <MessageSquare className="w-4 h-4" />
                        <span>{review.serviceName}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Calendar className="w-4 h-4" />
                        <span>{new Date(review.createdAt).toLocaleDateString()}</span>
                      </div>
                    </div>
                    {review.response && (
                      <div className="bg-gray-50 p-3 rounded-lg mb-3">
                        <div className="flex items-center space-x-2 mb-1">
                          <span className="font-medium text-sm">Response from {review.response.author}</span>
                          <span className="text-xs text-gray-500">
                            {new Date(review.response.createdAt).toLocaleDateString()}
                          </span>
                        </div>
                        <p className="text-sm text-gray-700">{review.response.text}</p>
                      </div>
                    )}
                    <div className="flex items-center space-x-2">
                      <button
                        onClick={() => updateReview(review._id, { isApproved: !review.isApproved })}
                        className={`px-3 py-1 rounded text-sm font-medium ${
                          review.isApproved
                            ? 'bg-red-100 text-red-700 hover:bg-red-200'
                            : 'bg-green-100 text-green-700 hover:bg-green-200'
                        }`}
                      >
                        {review.isApproved ? (
                          <>
                            <X className="w-4 h-4 inline mr-1" />
                            Unapprove
                          </>
                        ) : (
                          <>
                            <Check className="w-4 h-4 inline mr-1" />
                            Approve
                          </>
                        )}
                      </button>
                      <button
                        onClick={() => updateReview(review._id, { isFeatured: !review.isFeatured })}
                        className={`px-3 py-1 rounded text-sm font-medium ${
                          review.isFeatured
                            ? 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                            : 'bg-yellow-100 text-yellow-700 hover:bg-yellow-200'
                        }`}
                      >
                        <Award className="w-4 h-4 inline mr-1" />
                        {review.isFeatured ? 'Unfeature' : 'Feature'}
                      </button>
                      <button
                        onClick={() => {
                          setSelectedReview(review);
                          setShowResponseModal(true);
                        }}
                        className="px-3 py-1 bg-blue-100 text-blue-700 rounded text-sm font-medium hover:bg-blue-200"
                      >
                        <MessageSquare className="w-4 h-4 inline mr-1" />
                        Respond
                      </button>
                      <button
                        onClick={() => updateReview(review._id, { helpfulVotes: review.helpfulVotes + 1 })}
                        className="px-3 py-1 bg-purple-100 text-purple-700 rounded text-sm font-medium hover:bg-purple-200"
                      >
                        <ThumbsUp className="w-4 h-4 inline mr-1" />
                        Helpful ({review.helpfulVotes})
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      {/* Response Modal */}
      {showResponseModal && selectedReview && (
        <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50">
          <div className="relative top-20 mx-auto p-5 border w-96 shadow-lg rounded-md bg-white">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-semibold">Respond to Review</h3>
              <button
                onClick={() => {
                  setShowResponseModal(false);
                  setSelectedReview(null);
                  setResponseText('');
                }}
                className="text-gray-400 hover:text-gray-600"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="mb-4">
              <div className="flex items-center space-x-2 mb-2">
                <div className="flex">{renderStars(selectedReview.rating)}</div>
                <span className="font-medium">{selectedReview.title}</span>
              </div>
              <p className="text-gray-600 text-sm mb-2">{selectedReview.comment}</p>
              <p className="text-xs text-gray-500">- {selectedReview.clientName}</p>
            </div>
            <textarea
              value={responseText}
              onChange={(e) => setResponseText(e.target.value)}
              placeholder="Write your response..."
              rows={4}
              className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 mb-4"
            />
            <div className="flex justify-end space-x-3">
              <button
                onClick={() => {
                  setShowResponseModal(false);
                  setSelectedReview(null);
                  setResponseText('');
                }}
                className="px-4 py-2 text-gray-600 border border-gray-300 rounded-md hover:bg-gray-50"
              >
                Cancel
              </button>
              <button
                onClick={submitResponse}
                className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
              >
                Send Response
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}