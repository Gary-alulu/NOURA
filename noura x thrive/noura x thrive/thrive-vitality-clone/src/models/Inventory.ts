import mongoose, { Document, Schema } from 'mongoose';

export interface IInventory extends Document {
  name: string;
  sku: string;
  category: string;
  brand: string;
  description: string;
  quantity: number;
  minQuantity: number;
  maxQuantity: number;
  unit: string;
  costPrice: number;
  sellingPrice: number;
  supplier: string;
  location: string;
  expiryDate?: Date;
  batchNumber?: string;
  status: 'in_stock' | 'low_stock' | 'out_of_stock' | 'expired';
  lastRestocked: Date;
  createdAt: Date;
  updatedAt: Date;
}

const InventorySchema: Schema = new Schema({
  name: {
    type: String,
    required: true,
    trim: true
  },
  sku: {
    type: String,
    required: true,
    unique: true,
    uppercase: true,
    trim: true
  },
  category: {
    type: String,
    required: true,
    enum: [
      'Aromatherapy',
      'Massage Supplies',
      'Hot Stone Therapy',
      'Skincare Products',
      'Towels & Linens',
      'Cleaning Supplies',
      'Equipment',
      'Other'
    ]
  },
  brand: {
    type: String,
    required: true,
    trim: true
  },
  description: {
    type: String,
    required: true,
    trim: true
  },
  quantity: {
    type: Number,
    required: true,
    min: 0,
    default: 0
  },
  minQuantity: {
    type: Number,
    required: true,
    min: 0,
    default: 0
  },
  maxQuantity: {
    type: Number,
    required: true,
    min: 1,
    default: 100
  },
  unit: {
    type: String,
    required: true,
    enum: ['piece', 'set', 'bottle', 'jar', 'box', 'roll', 'kg', 'lb', 'liter', 'ml', 'other']
  },
  costPrice: {
    type: Number,
    required: true,
    min: 0,
    default: 0
  },
  sellingPrice: {
    type: Number,
    required: true,
    min: 0,
    default: 0
  },
  supplier: {
    type: String,
    required: true,
    trim: true
  },
  location: {
    type: String,
    required: true,
    trim: true
  },
  expiryDate: {
    type: Date,
    default: null
  },
  batchNumber: {
    type: String,
    default: null,
    trim: true
  },
  status: {
    type: String,
    enum: ['in_stock', 'low_stock', 'out_of_stock', 'expired'],
    default: 'in_stock'
  },
  lastRestocked: {
    type: Date,
    default: Date.now
  },
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
});

// Index for efficient querying
InventorySchema.index({ sku: 1 });
InventorySchema.index({ category: 1 });
InventorySchema.index({ status: 1 });
InventorySchema.index({ name: 'text', description: 'text' });

// Pre-save middleware to update the updatedAt field
InventorySchema.pre('save', function(next) {
  this.updatedAt = new Date();
  next();
});

// Method to check and update status based on quantity
InventorySchema.methods.updateStatus = function() {
  if (this.quantity <= 0) {
    this.status = 'out_of_stock';
  } else if (this.quantity <= this.minQuantity) {
    this.status = 'low_stock';
  } else {
    this.status = 'in_stock';
  }

  // Check expiry date
  if (this.expiryDate && this.expiryDate < new Date()) {
    this.status = 'expired';
  }
};

export default mongoose.models.Inventory || mongoose.model<IInventory>('Inventory', InventorySchema);