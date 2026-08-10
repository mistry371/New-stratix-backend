import mongoose from 'mongoose';

const settingSchema = new mongoose.Schema(
  {
    key: { type: String, required: true, unique: true, index: true },
    value: { type: mongoose.Schema.Types.Mixed, required: true },
    type: { type: String, enum: ['string', 'number', 'boolean', 'json', 'image'], default: 'string' },
    label: { type: String, default: '' },
    group: { type: String, default: 'general', index: true },
  },
  { timestamps: true }
);

export default mongoose.model('Setting', settingSchema);
