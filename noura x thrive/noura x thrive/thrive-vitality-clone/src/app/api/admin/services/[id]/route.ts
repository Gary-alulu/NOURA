import { NextRequest, NextResponse } from 'next/server';

import Service from '@/lib/models/Service';
import Log from '@/lib/models/Log';
import { connectToDatabase } from '@/lib/mongodb';

export async function PUT(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    await connectToDatabase();
    const { id } = params;
    const body = await request.json();

    const oldService = await Service.findById(id);
    if (!oldService) {
      return NextResponse.json(
        { success: false, error: 'Service not found' },
        { status: 404 }
      );
    }

    const updatedService = await Service.findByIdAndUpdate(
      id,
      { ...body, updatedAt: new Date() },
      { new: true }
    );

    // Log the update
    await Log.create({
      action: 'service_updated',
      adminName: 'Admin', // This should come from session/auth
      details: {
        serviceId: id,
        serviceName: updatedService.name,
        changes: Object.keys(body).reduce((acc, key) => {
          if (oldService[key] !== body[key]) {
            acc[key] = { old: oldService[key], new: body[key] };
          }
          return acc;
        }, {} as Record<string, any>)
      }
    });

    return NextResponse.json({
      success: true,
      data: updatedService
    });
  } catch (error) {
    console.error('Service update error:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to update service' },
      { status: 500 }
    );
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    await connectToDatabase();
    const { id } = params;

    const service = await Service.findByIdAndDelete(id);

    if (!service) {
      return NextResponse.json(
        { success: false, error: 'Service not found' },
        { status: 404 }
      );
    }

    // Log the deletion
    await Log.create({
      action: 'service_deleted',
      adminName: 'Admin', // This should come from session/auth
      details: {
        serviceId: id,
        serviceName: service.name
      }
    });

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