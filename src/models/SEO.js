import mongoose from 'mongoose';

const seoSchema = new mongoose.Schema(
  {
    page: { type: String, required: true, unique: true, index: true },
    title: { type: String, default: '' },
    description: { type: String, default: '' },
    keywords: [{ type: String }],
    ogImage: { type: String, default: '' },
    canonical: { type: String, default: '' },
    schema: { type: mongoose.Schema.Types.Mixed, default: null },
    noIndex: { type: Boolean, default: false },
  },
  { timestamps: true }
);

export default mongoose.model('SEO', seoSchema);
