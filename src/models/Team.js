import mongoose from 'mongoose';

const teamSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    role: { type: String, required: true },
    department: { type: String, enum: ['Management', 'Technology', 'Marketing', 'Creative', 'Support', 'Sales'], required: true, index: true },
    bio: { type: String, default: '' },
    image: { type: String, default: '' },
    avatar: { type: String, default: '' },
    socialLinks: {
      linkedin: { type: String, default: '' },
      twitter: { type: String, default: '' },
      github: { type: String, default: '' },
    },
    order: { type: Number, default: 0 },
    isPublished: { type: Boolean, default: true, index: true },
  },
  { timestamps: true }
);

teamSchema.index({ department: 1, order: 1 });

export default mongoose.model('Team', teamSchema);
