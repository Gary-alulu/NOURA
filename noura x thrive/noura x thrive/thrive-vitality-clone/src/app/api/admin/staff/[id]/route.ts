import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import clientPromise from '@/lib/mongodb';
import { ObjectId } from 'mongodb';
import { requireRole } from '@/lib/auth-middleware';

// GET /api/admin/staff/[id] - Get specific staff member
export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    // Check permissions
    const permissionCheck = await requireRole('admin')(request);
    if (permissionCheck) return permissionCheck;

    const { id } = params;
    
    if (!ObjectId.isValid(id)) {
      return NextResponse.json(
        { success: false, error: 'Invalid staff ID' },
        { status: 400 }
      );
    }

    const client = await clientPromise;
    const db = client.db('thrive-vitality');

    const staff = await db.collection('staff').findOne({
      _id: new ObjectId(id)
    });

    if (!staff) {
      return NextResponse.json(
        { success: false, error: 'Staff member not found' },
        { status: 404 }
      );
    }

    return NextResponse.json({ 
      success: true, 
      data: {
        ...staff,
        _id: staff._id.toString()
      }
    });
  } catch (error) {
    console.error('Error fetching staff member:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to fetch staff member' },
      { status: 500 }
    );
  }
}

// PUT /api/admin/staff/[id] - Update staff member
export async function PUT(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    // Check permissions
    const permissionCheck = await requireRole('admin')(request);
    if (permissionCheck) return permissionCheck;

    const { id } = params;
    const updateData = await request.json();
    
    if (!ObjectId.isValid(id)) {
      return NextResponse.json(
        { success: false, error: 'Invalid staff ID' },
        { status: 400 }
      );
    }

    // Validate email format if provided
    if (updateData.email) {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(updateData.email)) {
        return NextResponse.json(
          { success: false, error: 'Invalid email format' },
          { status: 400 }
        );
      }
    }

    const client = await clientPromise;
    const db = client.db('thrive-vitality');

    // Check if email already exists (excluding current staff member)
    if (updateData.email) {
      const existingStaff = await db.collection('staff').findOne({
        email: updateData.email.toLowerCase(),
        _id: { $ne: new ObjectId(id) }
      });
      
      if (existingStaff) {
        return NextResponse.json(
          { success: false, error: 'Email already exists' },
          { status: 400 }
        );
      }
    }

    // Clean the update data
    const cleanUpdateData = {
      ...updateData,
      email: updateData.email?.toLowerCase(),
      updatedAt: new Date()
    };

    const result = await db.collection('staff').updateOne(
      { _id: new ObjectId(id) },
      { $set: cleanUpdateData }
    );

    if (result.matchedCount === 0) {
      return NextResponse.json(
        { success: false, error: 'Staff member not found' },
        { status: 404 }
      );
    }

    return NextResponse.json({ 
      success: true, 
      message: 'Staff member updated successfully'
    });
  } catch (error) {
    console.error('Error updating staff member:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to update staff member' },
      { status: 500 }
    );
  }
}

// DELETE /api/admin/staff/[id] - Delete staff member
export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    // Check permissions
    const permissionCheck = await requireRole('admin')(request);
    if (permissionCheck) return permissionCheck;

    const { id } = params;
    
    if (!ObjectId.isValid(id)) {
      return NextResponse.json(
        { success: false, error: 'Invalid staff ID' },
        { status: 400 }
      );
    }

    const client = await clientPromise;
    const db = client.db('thrive-vitality');

    // Check if staff member has any bookings
    const bookingsCount = await db.collection('bookings').countDocuments({
      staffId: id,
      status: { $in: ['confirmed', 'pending'] }
    });

    if (bookingsCount > 0) {
      return NextResponse.json(
        { success: false, error: 'Cannot delete staff member with active bookings' },
        { status: 400 }
      );
    }

    const result = await db.collection('staff').deleteOne({
      _id: new ObjectId(id)
    });

    if (result.deletedCount === 0) {
      return NextResponse.json(
        { success: false, error: 'Staff member not found' },
        { status: 404 }
      );
    }

    return NextResponse.json({ 
      success: true, 
      message: 'Staff member deleted successfully'
    });
  } catch (error) {
    console.error('Error deleting staff member:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to delete staff member' },
      { status: 500 }
    );
  }
}