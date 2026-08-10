import mongoose from 'mongoose';
import slugify from 'slugify';

const portfolioSchema = new mongoose.Schema(
  {
    slug: { type: String, unique: true, index: true },
    title: { type: String, required: true, trim: true },
    client: { type: String, required: true },
    industry: { type: mongoose.Schema.Types.ObjectId, ref: 'Industry' },
    industryName: { type: String, default: '' },
    category: { type: String, index: true },
    overview: { type: String, default: '' },
    challenge: { type: String, default: '' },
    solution: { type: String, default: '' },
    techStack: [{ type: String }],
    gallery: [{ url: String, alt: String }],
    thumbnail: { type: String, default: '' },
    results: [{
      metric: { type: String },
      value: { type: String },
      description: { type: String },
    }],
    testimonial: {
      name: { type: String },
      role: { type: String },
      quote: { type: String },
      rating: { type: Number, min: 1, max: 5 },
    },
    liveUrl: { type: String, default: '' },
    timeline: { type: String, default: '' },
    order: { type: Number, default: 0 },
    isPublished: { type: Boolean, default: true, index: true },
    isFeatured: { type: Boolean, default: false },
    seo: {
      title: { type: String, default: '' },
      description: { type: String, default: '' },
      keywords: [{ type: String }],
    },
  },
  { timestamps: true }
);

portfolioSchema.index({ category: 1, isPublished: 1 });
portfolioSchema.index({ isFeatured: 1, order: 1 });

portfolioSchema.pre('save', function (next) {
  if (this.isModified('title') && !this.slug) {
    this.slug = slugify(this.title, { lower: true, strict: true });
  } else if (!this.slug) {
    this.slug = slugify(this.title || '', { lower: true, strict: true });
  }
  next();
});

export default mongoose.model('Portfolio', portfolioSchema);
