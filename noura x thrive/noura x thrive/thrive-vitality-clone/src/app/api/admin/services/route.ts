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
    
    const services = await db.collection('services')
      .find({})
      .sort({ name: 1 })
      .toArray();

    return NextResponse.json({ 
      success: true, 
      data: services.map(service => ({
        ...service,
        _id: service._id.toString()
      }))
    });
  } catch (error) {
    console.error('Services fetch error:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to fetch services' },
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
    const { name, description, duration, price, isActive, category } = body;

    // Validation
    if (!name || !description || !duration) {
      return NextResponse.json({ 
        success: false, 
        error: 'Name, description, and duration are required' 
      }, { status: 400 });
    }

    if (duration < 15 || duration > 480) {
      return NextResponse.json({ 
        success: false, 
        error: 'Duration must be between 15 and 480 minutes' 
      }, { status: 400 });
    }

    const client = await clientPromise;
    const db = client.db('thrive-vitality');
    
    // Check if service name already exists
    const existingService = await db.collection('services').findOne({ 
      name: { $regex: new RegExp(`^${name}$`, 'i') } 
    });
    
    if (existingService) {
      return NextResponse.json({ 
        success: false, 
        error: 'A service with this name already exists' 
      }, { status: 400 });
    }

    const newService = {
      name: name.trim(),
      description: description.trim(),
      duration: parseInt(duration.toString()),
      price: price ? parseFloat(price.toString()) : null,
      isActive: isActive !== undefined ? Boolean(isActive) : true,
      category: category?.trim() || null,
      createdAt: new Date(),
      updatedAt: new Date()
    };

    const result = await db.collection('services').insertOne(newService);

    return NextResponse.json({ 
      success: true, 
      data: { ...newService, _id: result.insertedId.toString() }
    }, { status: 201 });
  } catch (error) {
    console.error('Service creation error:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to create service' },
      { status: 500 }
    );
  }
}

export async function PUT(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    if (!session) {
      return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });
    }

    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');
    
    if (!id) {
      return NextResponse.json({ success: false, error: 'Service ID is required' }, { status: 400 });
    }

    const body = await request.json();
    const { name, description, duration, price, isActive, category } = body;

    // Validation
    if (duration && (duration < 15 || duration > 480)) {
      return NextResponse.json({ 
        success: false, 
        error: 'Duration must be between 15 and 480 minutes' 
      }, { status: 400 });
    }

    const client = await clientPromise;
    const db = client.db('thrive-vitality');
    
    // Check if service name already exists (excluding current service)
    if (name) {
      const existingService = await db.collection('services').findOne({ 
        _id: { $ne: new ObjectId(id) },
        name: { $regex: new RegExp(`^${name}$`, 'i') } 
      });
      
      if (existingService) {
        return NextResponse.json({ 
          success: false, 
          error: 'A service with this name already exists' 
        }, { status: 400 });
      }
    }

    const updateData: any = {
      updatedAt: new Date()
    };

    if (name !== undefined) updateData.name = name.trim();
    if (description !== undefined) updateData.description = description.trim();
    if (duration !== undefined) updateData.duration = parseInt(duration.toString());
    if (price !== undefined) updateData.price = price ? parseFloat(price.toString()) : null;
    if (isActive !== undefined) updateData.isActive = Boolean(isActive);
    if (category !== undefined) updateData.category = category?.trim() || null;

    const result = await db.collection('services').updateOne(
      { _id: new ObjectId(id) },
      { $set: updateData }
    );

    if (result.matchedCount === 0) {
      return NextResponse.json({ success: false, error: 'Service not found' }, { status: 404 });
    }

    return NextResponse.json({ 
      success: true, 
      message: 'Service updated successfully' 
    });
  } catch (error) {
    console.error('Service update error:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to update service' },
      { status: 500 }
    );
  }
}

export async function DELETE(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    if (!session) {
      return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });
    }

    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');
    
    if (!id) {
      return NextResponse.json({ success: false, error: 'Service ID is required' }, { status: 400 });
    }

    const client = await clientPromise;
    const db = client.db('thrive-vitality');
    
    const result = await db.collection('services').deleteOne({
      _id: new ObjectId(id)
    });

    if (result.deletedCount === 0) {
      return NextResponse.json({ success: false, error: 'Service not found' }, { status: 404 });
    }

    return NextResponse.json({ 
      success: true, 
      message: 'Service deleted successfully' 
    });
  } catch (error) {
    console.error('Service deletion error:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to delete service' },
      { status: 500 }
    );
  }
}