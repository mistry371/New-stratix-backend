import mongoose from 'mongoose';

const messageSchema = new mongoose.Schema({
  role: { type: String, enum: ['user', 'assistant', 'system'], required: true },
  content: { type: String, required: true },
  timestamp: { type: Date, default: Date.now },
}, { _id: false });

const chatHistorySchema = new mongoose.Schema(
  {
    sessionId: { type: String, required: true, index: true },
    messages: [messageSchema],
    leadId: { type: mongoose.Schema.Types.ObjectId, ref: 'Lead' },
    summary: { type: String, default: '' },
    userInfo: {
      name: { type: String, default: '' },
      email: { type: String, default: '' },
      phone: { type: String, default: '' },
    },
    metadata: {
      source: { type: String, default: 'website' },
      page: { type: String, default: '' },
      device: { type: String, default: '' },
    },
    isResolved: { type: Boolean, default: false },
  },
  { timestamps: true }
);

chatHistorySchema.index({ sessionId: 1 });
chatHistorySchema.index({ createdAt: -1 });
chatHistorySchema.index({ isResolved: 1 });

export default mongoose.model('ChatHistory', chatHistorySchema);
