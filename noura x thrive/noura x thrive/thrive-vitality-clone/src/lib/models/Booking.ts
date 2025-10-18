import mongoose, { Document, Schema } from 'mongoose';

export interface IBooking extends Document {
  clientName: string;
  email: string;
  phone: string;
  serviceName: string;
  date: Date;
  time: string;
  notes?: string;
  status: string;
  price?: number;
  createdAt: Date;
}

const BookingSchema: Schema = new Schema({
  clientName: { type: String, required: true },
  email: { type: String, required: true },
  phone: { type: String, required: true },
  serviceName: { type: String, required: true },
  date: { type: Date, required: true },
  time: { type: String, required: true },
  notes: { type: String },
  status: { type: String, default: 'Pending' },
  price: { type: Number },
  createdAt: { type: Date, default: Date.now },
});

export default mongoose.models.Booking || mongoose.model<IBooking>('Booking', BookingSchema);