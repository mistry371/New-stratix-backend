import mongoose from 'mongoose';

const jobApplicationSchema = new mongoose.Schema(
  {
    jobId: { type: mongoose.Schema.Types.ObjectId, ref: 'Career' },
    jobTitle: { type: String, required: true },
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, trim: true, lowercase: true },
    phone: { type: String, required: true, trim: true },
    coverLetter: { type: String, trim: true, default: '' },
    resume: {
      url: { type: String, required: true },
      publicId: { type: String, required: true },
    },
    status: {
      type: String,
      enum: ['new', 'reviewed', 'shortlisted', 'rejected'],
      default: 'new'
    },
  },
  { timestamps: true }
);

export default mongoose.model('JobApplication', jobApplicationSchema);
