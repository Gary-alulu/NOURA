import { NextRequest, NextResponse } from 'next/server';
import { connectDB } from '@/lib/mongodb';
import Staff from '@/models/Staff';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';

// GET - Fetch all staff members
export async function GET(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    if (!session) {
      return NextResponse.json(
        { success: false, message: 'Unauthorized' },
        { status: 401 }
      );
    }

    // Check if user has admin or manager role
    if (session.user.role !== 'admin' && session.user.role !== 'manager') {
      return NextResponse.json(
        { success: false, message: 'Insufficient permissions' },
        { status: 403 }
      );
    }

    await connectDB();

    const { searchParams } = new URL(request.url);
    const role = searchParams.get('role');
    const status = searchParams.get('status');
    const search = searchParams.get('search');

    let query: any = {};

    if (role && role !== 'all') {
      query.role = role;
    }

    if (status && status !== 'all') {
      query.status = status;
    }

    if (search) {
      query.$or = [
        { firstName: { $regex: search, $options: 'i' } },
        { lastName: { $regex: search, $options: 'i' } },
        { email: { $regex: search, $options: 'i' } }
      ];
    }

    const staff = await Staff.find(query)
      .sort({ createdAt: -1 })
      .lean();

    return NextResponse.json({
      success: true,
      data: staff,
      count: staff.length
    });
  } catch (error) {
    console.error('Error fetching staff:', error);
    return NextResponse.json(
      { success: false, message: 'Internal server error' },
      { status: 500 }
    );
  }
}

// POST - Create new staff member
export async function POST(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    if (!session) {
      return NextResponse.json(
        { success: false, message: 'Unauthorized' },
        { status: 401 }
      );
    }

    // Only admin can create staff members
    if (session.user.role !== 'admin') {
      return NextResponse.json(
        { success: false, message: 'Insufficient permissions' },
        { status: 403 }
      );
    }

    await connectDB();

    const staffData = await request.json();

    // Validate required fields
    const requiredFields = ['firstName', 'lastName', 'email', 'role', 'hireDate'];
    for (const field of requiredFields) {
      if (!staffData[field]) {
        return NextResponse.json(
          { success: false, message: `${field} is required` },
          { status: 400 }
        );
      }
    }

    // Check if email already exists
    const existingStaff = await Staff.findOne({ email: staffData.email });
    if (existingStaff) {
      return NextResponse.json(
        { success: false, message: 'Email already exists' },
        { status: 400 }
      );
    }

    // Set default values
    const newStaffData = {
      ...staffData,
      hourlyRate: staffData.hourlyRate || 0,
      commissionRate: staffData.commissionRate || 0,
      status: staffData.status || 'active',
      specialization: staffData.specialization || [],
      certifications: staffData.certifications || [],
      workingHours: staffData.workingHours || {
        monday: { start: '09:00', end: '17:00', off: false },
        tuesday: { start: '09:00', end: '17:00', off: false },
        wednesday: { start: '09:00', end: '17:00', off: false },
        thursday: { start: '09:00', end: '17:00', off: false },
        friday: { start: '09:00', end: '17:00', off: false },
        saturday: { start: '', end: '', off: true },
        sunday: { start: '', end: '', off: true }
      }
    };

    const staff = await Staff.create(newStaffData);

    return NextResponse.json({
      success: true,
      data: staff,
      message: 'Staff member created successfully'
    }, { status: 201 });
  } catch (error) {
    console.error('Error creating staff:', error);
    return NextResponse.json(
      { success: false, message: 'Internal server error' },
      { status: 500 }
    );
  }
}