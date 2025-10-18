import { NextRequest, NextResponse } from 'next/server';
import { connectToDatabase } from '@/lib/mongodb';
import bcrypt from 'bcryptjs';

export async function POST(request: NextRequest) {
  try {
    const { name, email, password } = await request.json();

    if (!name || !email || !password) {
      return NextResponse.json(
        { success: false, message: 'Name, email, and password are required' },
        { status: 400 }
      );
    }

    const { db } = await connectToDatabase();

    // Check if any admin users exist
    const existingAdmin = await db.collection('admin_users').findOne({});
    if (existingAdmin) {
      return NextResponse.json(
        { success: false, message: 'Admin user already exists' },
        { status: 409 }
      );
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 12);

    // Create first admin user
    const result = await db.collection('admin_users').insertOne({
      name: name.trim(),
      email: email.toLowerCase(),
      password: hashedPassword,
      role: 'admin',
      createdAt: new Date(),
      updatedAt: new Date()
    });

    return NextResponse.json({
      success: true,
      message: 'First admin user created successfully',
      userId: result.insertedId
    });

  } catch (error) {
    console.error('Error creating admin user:', error);
    return NextResponse.json(
      { success: false, message: 'Internal server error' },
      { status: 500 }
    );
  }
}