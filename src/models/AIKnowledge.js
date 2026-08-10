import mongoose from 'mongoose';

const aiKnowledgeSchema = new mongoose.Schema(
  {
    question: { type: String, required: true },
    answer: { type: String, required: true },
    context: { type: String, default: '' },
    category: { type: String, default: 'general', index: true },
    tags: [{ type: String }],
    priority: { type: Number, default: 0 },
    isActive: { type: Boolean, default: true, index: true },
  },
  { timestamps: true }
);

aiKnowledgeSchema.index({ category: 1, isActive: 1 });
aiKnowledgeSchema.index({ tags: 1 });
aiKnowledgeSchema.index({ question: 'text', answer: 'text', context: 'text' });

export default mongoose.model('AIKnowledge', aiKnowledgeSchema);
