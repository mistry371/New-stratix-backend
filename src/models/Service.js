import mongoose from 'mongoose';
import slugify from 'slugify';

const processStepSchema = new mongoose.Schema({
  step: { type: String, required: true },
  title: { type: String, required: true },
  desc: { type: String, required: true },
}, { _id: false });

const faqSchema = new mongoose.Schema({
  q: { type: String, required: true },
  a: { type: String, required: true },
}, { _id: false });

const technologySchema = new mongoose.Schema({
  category: { type: String, required: true },
  tools: [{ type: String, required: true }]
}, { _id: false });


const serviceSchema = new mongoose.Schema(
  {
    slug: { type: String, unique: true, index: true },
    title: { type: String, required: true, trim: true },
    subtitle: { type: String, default: '' },
    category: { type: String, required: true, enum: ['Technology', 'Marketing', 'AI', 'Consulting', 'Automation', 'Branding'], index: true },
    accentColor: { type: String, default: '#1F7A63' },
    heroDescription: { type: String, default: '' },
    icon: { type: String, default: '' },
    tagline: { type: String, default: '' },
    desc: { type: String, required: true },
    features: [{ type: String }],
    
    // Rich Data Fields
    overview: {
      intro: { type: String, default: '' },
      whoItsFor: { type: String, default: '' },
      businessValue: { type: String, default: '' }
    },
    challenges: [{
      title: { type: String },
      desc: { type: String }
    }],
    solution: {
      approach: { type: String, default: '' },
      howItWorks: { type: String, default: '' }
    },
    benefits: [{
      title: { type: String },
      desc: { type: String },
      icon: { type: String, default: 'CheckCircle2' }
    }],
    methodology: [{
      step: { type: String },
      title: { type: String },
      desc: { type: String }
    }],
    technologies: [{
      category: { type: String, required: true },
      tools: [{
        name: { type: String },
        icon: { type: String }
      }]
    }],
    portfolio: [{
      client: { type: String },
      result: { type: String }
    }],
    industries: [{ type: String }],
    whyUs: [{ type: String }],
    engagement: [{
      type: { type: String },
      desc: { type: String }
    }],
    testimonials: [{
      quote: { type: String },
      author: { type: String }
    }],
    faqs: [{
      q: { type: String },
      a: { type: String }
    }],
    related: [{
      name: { type: String },
      slug: { type: String }
    }],

    // Keep legacy fields just in case
    process: [processStepSchema],
    results: [{ type: String }],
    faq: [faqSchema],

    image: { type: String, default: '' },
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

serviceSchema.index({ category: 1, order: 1 });
serviceSchema.index({ isPublished: 1, isFeatured: 1 });

serviceSchema.pre('save', function (next) {
  if (this.isModified('title')) {
    this.slug = slugify(this.title, { lower: true, strict: true });
  }
  next();
});

export default mongoose.model('Service', serviceSchema);
