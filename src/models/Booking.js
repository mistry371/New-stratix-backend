import mongoose from 'mongoose';

const bookingSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, lowercase: true, trim: true },
    phone: { type: String, default: '' },
    company: { type: String, default: '' },
    industry: { type: String, default: '' },
    revenue: { type: String, default: '' },
    employees: { type: String, default: '' },
    currentProblems: [{ type: String }],
    budget: { type: String, default: '' },
    goals: { type: String, default: '' },
    preferredDate: { type: Date },
    preferredTime: { type: String, default: '' },
    timezone: { type: String, default: 'Asia/Kolkata' },
    status: { type: String, enum: ['pending', 'confirmed', 'completed', 'cancelled', 'rescheduled'], default: 'pending', index: true },
    meetingLink: { type: String, default: '' },
    adminNotes: { type: String, default: '' },
    source: { type: String, default: 'website' },
  },
  { timestamps: true }
);

bookingSchema.index({ status: 1, preferredDate: 1 });
bookingSchema.index({ email: 1 });

export default mongoose.model('Booking', bookingSchema);
