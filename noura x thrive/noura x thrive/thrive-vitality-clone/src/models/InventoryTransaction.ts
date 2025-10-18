import mongoose, { Document, Schema } from 'mongoose';

export interface IInventoryTransaction extends Document {
  itemId: mongoose.Types.ObjectId;
  itemName: string;
  type: 'in' | 'out' | 'adjustment' | 'damage' | 'expired';
  quantity: number;
  previousQuantity: number;
  newQuantity: number;
  reason: string;
  performedBy: string;
  createdAt: Date;
}

const InventoryTransactionSchema: Schema = new Schema({
  itemId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Inventory',
    required: true,
    index: true
  },
  itemName: {
    type: String,
    required: true,
    trim: true
  },
  type: {
    type: String,
    enum: ['in', 'out', 'adjustment', 'damage', 'expired'],
    required: true
  },
  quantity: {
    type: Number,
    required: true,
    min: 1
  },
  previousQuantity: {
    type: Number,
    required: true,
    min: 0
  },
  newQuantity: {
    type: Number,
    required: true,
    min: 0
  },
  reason: {
    type: String,
    required: true,
    trim: true
  },
  performedBy: {
    type: String,
    required: true,
    trim: true
  },
  createdAt: {
    type: Date,
    default: Date.now,
    index: true
  }
});

// Index for efficient querying
InventoryTransactionSchema.index({ itemId: 1, createdAt: -1 });
InventoryTransactionSchema.index({ type: 1 });
InventoryTransactionSchema.index({ performedBy: 1 });

export default mongoose.models.InventoryTransaction || mongoose.model<IInventoryTransaction>('InventoryTransaction', InventoryTransactionSchema);