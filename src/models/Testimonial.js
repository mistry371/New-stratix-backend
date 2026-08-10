import mongoose from 'mongoose';

const testimonialSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    role: { type: String, default: '' },
    company: { type: String, default: '' },
    industry: { type: String, default: '' },
    quote: { type: String, required: true },
    rating: { type: Number, min: 1, max: 5, default: 5 },
    avatar: { type: String, default: '' },
    videoUrl: { type: String, default: '' },
    result: { type: String, default: '' },
    order: { type: Number, default: 0 },
    isApproved: { type: Boolean, default: false, index: true },
    isFeatured: { type: Boolean, default: false },
  },
  { timestamps: true }
);

testimonialSchema.index({ isApproved: 1, isFeatured: 1, order: 1 });

export default mongoose.model('Testimonial', testimonialSchema);
