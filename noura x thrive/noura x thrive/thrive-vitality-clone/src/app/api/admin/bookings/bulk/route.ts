import { NextRequest, NextResponse } from 'next/server';
import { connectToDatabase } from '@/lib/mongodb';
import { ObjectId } from 'mongodb';

export async function POST(request: NextRequest) {
  try {
    const { db } = await connectToDatabase();
    const { action, bookingIds } = await request.json();

    if (!Array.isArray(bookingIds) || bookingIds.length === 0) {
      return NextResponse.json({
        success: false,
        message: 'No booking IDs provided'
      }, { status: 400 });
    }

    const objectIds = bookingIds.map(id => new ObjectId(id));
    let updateResult;
    let message = '';

    switch (action) {
      case 'confirm':
        updateResult = await db.collection('bookings').updateMany(
          { _id: { $in: objectIds } },
          { $set: { status: 'confirmed', updatedAt: new Date() } }
        );
        message = `${updateResult.modifiedCount} bookings confirmed successfully`;
        break;

      case 'cancel':
        updateResult = await db.collection('bookings').updateMany(
          { _id: { $in: objectIds } },
          { $set: { status: 'cancelled', updatedAt: new Date() } }
        );
        message = `${updateResult.modifiedCount} bookings cancelled successfully`;
        break;

      case 'complete':
        updateResult = await db.collection('bookings').updateMany(
          { _id: { $in: objectIds } },
          { $set: { status: 'completed', updatedAt: new Date() } }
        );
        message = `${updateResult.modifiedCount} bookings completed successfully`;
        break;

      case 'delete':
        updateResult = await db.collection('bookings').deleteMany(
          { _id: { $in: objectIds } }
        );
        message = `${updateResult.deletedCount} bookings deleted successfully`;
        break;

      default:
        return NextResponse.json({
          success: false,
          message: 'Invalid bulk action'
        }, { status: 400 });
    }

    return NextResponse.json({
      success: true,
      message,
      modifiedCount: updateResult?.modifiedCount || 0,
      deletedCount: updateResult?.deletedCount || 0
    });

  } catch (error) {
    console.error('Error performing bulk action:', error);
    
    return NextResponse.json({
      success: false,
      message: 'Failed to perform bulk action'
    }, { status: 500 });
  }
}