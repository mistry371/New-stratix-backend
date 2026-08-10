import mongoose from 'mongoose';

const faqSchema = new mongoose.Schema(
  {
    question: { type: String, required: true, trim: true },
    answer: { type: String, required: true },
    category: { type: String, default: 'General', index: true },
    page: { type: String, default: '', index: true },
    order: { type: Number, default: 0 },
    isPublished: { type: Boolean, default: true, index: true },
  },
  { timestamps: true }
);

faqSchema.index({ category: 1, order: 1 });
faqSchema.index({ page: 1, isPublished: 1 });

export default mongoose.model('FAQ', faqSchema);
