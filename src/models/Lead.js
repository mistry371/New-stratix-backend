import mongoose from 'mongoose';

const followUpSchema = new mongoose.Schema({
  note: { type: String, required: true },
  type: { type: String, enum: ['call', 'email', 'whatsapp', 'meeting', 'note'], default: 'note' },
  by: { type: String, default: '' },
  date: { type: Date, default: Date.now },
}, { _id: true });

const leadSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, lowercase: true, trim: true },
    phone: { type: String, default: '' },
    company: { type: String, default: '' },
    industry: { type: String, default: '' },
    source: { type: String, enum: ['website', 'chatbot', 'whatsapp', 'referral', 'ads', 'organic', 'other'], default: 'website', index: true },
    score: { type: Number, default: 0, min: 0, max: 100 },
    status: { type: String, enum: ['new', 'contacted', 'qualified', 'proposal', 'negotiation', 'won', 'lost'], default: 'new', index: true },
    assignedTo: { type: mongoose.Schema.Types.ObjectId, ref: 'Admin' },
    budget: { type: String, default: '' },
    requirements: { type: String, default: '' },
    notes: { type: String, default: '' },
    followUps: [followUpSchema],
    tags: [{ type: String }],
    isArchived: { type: Boolean, default: false },
  },
  { timestamps: true }
);

leadSchema.index({ status: 1, source: 1 });
leadSchema.index({ email: 1 });
leadSchema.index({ createdAt: -1 });
leadSchema.index({ score: -1 });

export default mongoose.model('Lead', leadSchema);
