import mongoose from 'mongoose';
import slugify from 'slugify';

const caseStudySchema = new mongoose.Schema(
  {
    slug: { type: String, unique: true, index: true },
    title: { type: String, required: true, trim: true },
    client: { type: String, required: true },
    industry: { type: String, default: '' },
    challenge: { type: String, required: true },
    research: { type: String, default: '' },
    planning: { type: String, default: '' },
    solution: { type: String, required: true },
    execution: { type: String, default: '' },
    technology: [{ type: String }],
    marketing: { type: String, default: '' },
    results: [{
      metric: { type: String },
      before: { type: String },
      after: { type: String },
    }],
    roi: { type: String, default: '' },
    clientReview: {
      name: { type: String },
      role: { type: String },
      quote: { type: String },
      rating: { type: Number, min: 1, max: 5 },
    },
    thumbnail: { type: String, default: '' },
    gallery: [{ url: String, alt: String }],
    downloads: [{ label: String, url: String }],
    relatedServices: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Service' }],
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

caseStudySchema.index({ isPublished: 1, isFeatured: 1 });

caseStudySchema.pre('save', function (next) {
  if (this.isModified('title')) {
    this.slug = slugify(this.title, { lower: true, strict: true });
  }
  next();
});

export default mongoose.model('CaseStudy', caseStudySchema);
