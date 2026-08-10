import mongoose from 'mongoose';
import slugify from 'slugify';

const industrySchema = new mongoose.Schema(
  {
    slug: { type: String, unique: true, index: true },
    name: { type: String, required: true, trim: true },
    icon: { type: String, default: '' },
    overview: { type: String, default: '' },
    problems: [{ type: String }],
    solutions: [{ type: String }],
    thumbnail: { type: String, default: '' },
    heroImage: { type: String, default: '' },
    relatedServices: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Service' }],
    techStack: [{ type: String }],
    marketingStrategy: { type: String, default: '' },
    stats: [{
      label: { type: String },
      value: { type: String },
    }],
    faq: [{
      q: { type: String },
      a: { type: String },
    }],
    order: { type: Number, default: 0 },
    isPublished: { type: Boolean, default: true, index: true },
    seo: {
      title: { type: String, default: '' },
      description: { type: String, default: '' },
      keywords: [{ type: String }],
    },
  },
  { timestamps: true }
);

industrySchema.pre('save', function (next) {
  if (this.isModified('name')) {
    this.slug = slugify(this.name, { lower: true, strict: true });
  }
  next();
});

export default mongoose.model('Industry', industrySchema);
