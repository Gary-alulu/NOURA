import mongoose, { Document, Schema } from 'mongoose';

export interface ILog extends Document {
  action: string;
  adminName: string;
  details?: any;
  timestamp: Date;
}

const LogSchema: Schema = new Schema({
  action: { type: String, required: true },
  adminName: { type: String, required: true },
  details: { type: Schema.Types.Mixed },
  timestamp: { type: Date, default: Date.now },
});

export default mongoose.models.Log || mongoose.model<ILog>('Log', LogSchema);