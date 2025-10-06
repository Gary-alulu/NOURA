import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import clientPromise from '@/lib/mongodb';
import { ObjectId } from 'mongodb';

export async function GET(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    if (!session) {
      return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });
    }

    const client = await clientPromise;
    const db = client.db('thrive-vitality');
    
    const categories = await db.collection('servicecategories')
      .find({})
      .sort({ name: 1 })
      .toArray();

    // Get service count for each category
    const categoriesWithCount = await Promise.all(
      categories.map(async (category) => {
        const serviceCount = await db.collection('services').countDocuments({
          category: category._id.toString()
        });
        
        return {
          ...category,
          _id: category._id.toString(),
          serviceCount
        };
      })
    );

    return NextResponse.json({ 
      success: true, 
      categories: categoriesWithCount
    });
  } catch (error) {
    console.error('Categories fetch error:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to fetch categories' },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    if (!session) {
      return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });
    }

    const body = await request.json();
    const { name, description, color, icon } = body;

    if (!name) {
      return NextResponse.json({ 
        success: false, 
        error: 'Category name is required' 
      }, { status: 400 });
    }

    const client = await clientPromise;
    const db = client.db('thrive-vitality');
    
    // Check if category name already exists
    const existingCategory = await db.collection('servicecategories').findOne({ 
      name: { $regex: new RegExp(`^${name}$`, 'i') } 
    });
    
    if (existingCategory) {
      return NextResponse.json({ 
        success: false, 
        error: 'A category with this name already exists' 
      }, { status: 400 });
    }

    const newCategory = {
      name: name.trim(),
      description: description?.trim() || '',
      color: color || '#3B82F6',
      icon: icon || 'Package',
      createdAt: new Date(),
      updatedAt: new Date()
    };

    const result = await db.collection('servicecategories').insertOne(newCategory);

    return NextResponse.json({ 
      success: true, 
      category: { ...newCategory, _id: result.insertedId.toString(), serviceCount: 0 }
    }, { status: 201 });
  } catch (error) {
    console.error('Category creation error:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to create category' },
      { status: 500 }
    );
  }
}