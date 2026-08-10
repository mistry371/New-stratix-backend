import mongoose from 'mongoose';
import slugify from 'slugify';

const careerSchema = new mongoose.Schema(
  {
    slug: { type: String, unique: true, index: true },
    title: { type: String, required: true, trim: true },
    department: { type: String, enum: ['Management', 'Technology', 'Marketing', 'Creative', 'Support', 'Sales'], required: true, index: true },
    location: { type: String, default: 'Surat, Gujarat' },
    type: { type: String, enum: ['full-time', 'part-time', 'contract', 'internship', 'remote'], default: 'full-time' },
    experience: { type: String, default: '' },
    salary: { type: String, default: '' },
    description: { type: String, required: true },
    requirements: [{ type: String }],
    responsibilities: [{ type: String }],
    benefits: [{ type: String }],
    skills: [{ type: String }],
    isActive: { type: Boolean, default: true, index: true },
    applications: { type: Number, default: 0 },
  },
  { timestamps: true }
);

careerSchema.pre('save', function (next) {
  if (this.isModified('title')) {
    this.slug = slugify(this.title, { lower: true, strict: true });
  }
  next();
});

export default mongoose.model('Career', careerSchema);
