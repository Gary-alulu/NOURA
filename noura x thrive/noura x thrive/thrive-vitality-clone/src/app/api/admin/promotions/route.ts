import { NextRequest, NextResponse } from 'next/server';
import { getToken } from 'next-auth/jwt';
import { connectDB } from '@/lib/mongodb';
import { requirePermission } from '@/lib/auth-middleware';

export async function GET(request: NextRequest) {
  try {
    const token = await getToken({ req: request });
    if (!token) {
      return NextResponse.json({ success: false, message: 'Unauthorized' }, { status: 401 });
    }

    // Check permission
    const permissionCheck = await requirePermission(token, 'view_promotions');
    if (!permissionCheck.success) {
      return NextResponse.json({ success: false, message: permissionCheck.message }, { status: 403 });
    }

    await connectDB();
    
    // Get query parameters
    const { searchParams } = new URL(request.url);
    const status = searchParams.get('status');
    const type = searchParams.get('type');
    const search = searchParams.get('search');

    // Build query
    let query: any = {};
    
    if (status && status !== 'All') {
      query.status = status;
    }
    
    if (type && type !== 'All') {
      query.type = type;
    }
    
    if (search) {
      query.$or = [
        { title: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } },
        { code: { $regex: search, $options: 'i' } }
      ];
    }

    const promotions = await Promotion.find(query).sort({ createdAt: -1 });

    return NextResponse.json({ 
      success: true, 
      data: promotions,
      count: promotions.length
    });
  } catch (error) {
    console.error('Error fetching promotions:', error);
    return NextResponse.json(
      { success: false, message: 'Error fetching promotions' },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const token = await getToken({ req: request });
    if (!token) {
      return NextResponse.json({ success: false, message: 'Unauthorized' }, { status: 401 });
    }

    // Check permission
    const permissionCheck = await requirePermission(token, 'manage_promotions');
    if (!permissionCheck.success) {
      return NextResponse.json({ success: false, message: permissionCheck.message }, { status: 403 });
    }

    await connectDB();
    
    const body = await request.json();
    const {
      title,
      description,
      type,
      discountType,
      discountValue,
      code,
      startDate,
      endDate,
      usageLimit,
      minPurchase,
      applicableServices,
      applicableCategories,
      targetAudience,
      status,
      featured,
      terms
    } = body;

    // Validation
    if (!title || !description || !code || !startDate || !endDate) {
      return NextResponse.json(
        { success: false, message: 'Missing required fields' },
        { status: 400 }
      );
    }

    // Validate dates
    const start = new Date(startDate);
    const end = new Date(endDate);
    if (start >= end) {
      return NextResponse.json(
        { success: false, message: 'End date must be after start date' },
        { status: 400 }
      );
    }

    // Check if code already exists
    const existingPromotion = await Promotion.findOne({ code: code.toUpperCase() });
    if (existingPromotion) {
      return NextResponse.json(
        { success: false, message: 'Promotion code already exists' },
        { status: 400 }
      );
    }

    const promotion = new Promotion({
      title,
      description,
      type,
      discountType,
      discountValue,
      code: code.toUpperCase(),
      startDate,
      endDate,
      usageLimit,
      usedCount: 0,
      minPurchase,
      applicableServices,
      applicableCategories,
      targetAudience,
      status,
      featured,
      terms,
      createdBy: token.sub,
      createdAt: new Date(),
      updatedAt: new Date()
    });

    await promotion.save();

    return NextResponse.json({ 
      success: true, 
      data: promotion,
      message: 'Promotion created successfully'
    });
  } catch (error) {
    console.error('Error creating promotion:', error);
    return NextResponse.json(
      { success: false, message: 'Error creating promotion' },
      { status: 500 }
    );
  }
}

// Promotion model
import { Schema, model, models } from 'mongoose';

const promotionSchema = new Schema({
  title: { type: String, required: true },
  description: { type: String, required: true },
  type: { 
    type: String, 
    required: true,
    enum: ['discount', 'free_service', 'package_deal', 'loyalty', 'referral']
  },
  discountType: { 
    type: String,
    enum: ['percentage', 'fixed_amount']
  },
  discountValue: { type: Number, default: 0 },
  code: { type: String, required: true, unique: true },
  startDate: { type: Date, required: true },
  endDate: { type: Date, required: true },
  usageLimit: { type: Number, default: 100 },
  usedCount: { type: Number, default: 0 },
  minPurchase: { type: Number, default: 0 },
  applicableServices: [{ type: String }],
  applicableCategories: [{ type: String }],
  targetAudience: { 
    type: String,
    default: 'all',
    enum: ['all', 'new_customers', 'existing_customers', 'vip', 'birthday']
  },
  status: { 
    type: String, 
    default: 'active',
    enum: ['active', 'scheduled', 'expired', 'paused']
  },
  featured: { type: Boolean, default: false },
  terms: { type: String },
  createdBy: { type: String, required: true },
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
});

const Promotion = models.Promotion || model('Promotion', promotionSchema);