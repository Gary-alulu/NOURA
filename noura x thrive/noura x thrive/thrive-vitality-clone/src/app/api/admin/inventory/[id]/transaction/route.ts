import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { connectToDatabase } from '@/lib/mongodb';
import Inventory from '@/models/Inventory';
import InventoryTransaction from '@/models/InventoryTransaction';
import mongoose from 'mongoose';

export async function POST(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const session = await getServerSession(authOptions);
    if (!session || session.user.role !== 'admin') {
      return NextResponse.json(
        { success: false, error: 'Unauthorized' },
        { status: 401 }
      );
    }

    await connectToDatabase();

    const { id } = params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return NextResponse.json(
        { success: false, error: 'Invalid inventory item ID' },
        { status: 400 }
      );
    }

    const body = await request.json();
    const { type, quantity, reason } = body;

    // Validation
    if (!type || quantity === undefined || !reason) {
      return NextResponse.json(
        { success: false, error: 'Missing required fields' },
        { status: 400 }
      );
    }

    if (quantity <= 0) {
      return NextResponse.json(
        { success: false, error: 'Quantity must be greater than 0' },
        { status: 400 }
      );
    }

    const inventoryItem = await Inventory.findById(id);

    if (!inventoryItem) {
      return NextResponse.json(
        { success: false, error: 'Inventory item not found' },
        { status: 404 }
      );
    }

    const previousQuantity = inventoryItem.quantity;
    let newQuantity = previousQuantity;

    // Calculate new quantity based on transaction type
    switch (type) {
      case 'in':
        newQuantity = previousQuantity + quantity;
        break;
      case 'out':
        if (previousQuantity < quantity) {
          return NextResponse.json(
            { success: false, error: 'Insufficient stock' },
            { status: 400 }
          );
        }
        newQuantity = previousQuantity - quantity;
        break;
      case 'adjustment':
        newQuantity = quantity; // Direct adjustment to specified quantity
        break;
      case 'damage':
      case 'expired':
        if (previousQuantity < quantity) {
          return NextResponse.json(
            { success: false, error: 'Insufficient stock' },
            { status: 400 }
          );
        }
        newQuantity = previousQuantity - quantity;
        break;
      default:
        return NextResponse.json(
          { success: false, error: 'Invalid transaction type' },
          { status: 400 }
        );
    }

    // Determine new status based on quantity
    let status = 'in_stock';
    if (newQuantity <= 0) {
      status = 'out_of_stock';
    } else if (newQuantity <= inventoryItem.minQuantity) {
      status = 'low_stock';
    }

    // Check expiry date
    if (inventoryItem.expiryDate && new Date(inventoryItem.expiryDate) < new Date()) {
      status = 'expired';
    }

    // Create transaction record
    const transaction = new InventoryTransaction({
      itemId: id,
      itemName: inventoryItem.name,
      type,
      quantity,
      previousQuantity,
      newQuantity,
      reason,
      performedBy: session.user.name || 'Admin'
    });

    await transaction.save();

    // Update inventory item
    inventoryItem.quantity = newQuantity;
    inventoryItem.status = status;
    inventoryItem.updatedAt = new Date();

    if (type === 'in') {
      inventoryItem.lastRestocked = new Date();
    }

    await inventoryItem.save();

    return NextResponse.json({
      success: true,
      data: inventoryItem
    });
  } catch (error) {
    console.error('Error performing inventory transaction:', error);
    return NextResponse.json(
      { success: false, error: 'Internal server error' },
      { status: 500 }
    );
  }
}