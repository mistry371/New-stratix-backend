import { Router } from 'express';
import { ChatHistory, Lead } from '../models/index.js';
import { authenticate } from '../middleware/auth.js';
import { catchAsync } from '../middleware/errorHandler.js';
import { createCrudController } from '../controllers/crudFactory.js';
import aiService from '../services/ai.service.js';
import { body } from '../middleware/validate.js';
import { validationResult } from 'express-validator';
import { idParam, paginationQuery } from '../middleware/validate.js';

const ctrl = createCrudController(ChatHistory, {
  resourceName: 'Chat History',
  searchFields: ['userInfo.name', 'userInfo.email', 'summary'],
});

const router = Router();

// Public: send a chat message
router.post('/message', [
  body('sessionId').trim().notEmpty().withMessage('Session ID required'),
  body('message').trim().notEmpty().withMessage('Message required'),
], catchAsync(async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ success: false, errors: errors.array() });
  }

  const { sessionId, message, userInfo = {}, pageContext = '' } = req.body;

  // Find or create chat history
  let chat = await ChatHistory.findOne({ sessionId });
  if (!chat) {
    chat = await ChatHistory.create({
      sessionId,
      messages: [],
      userInfo,
      metadata: {
        source: 'website',
        page: pageContext || req.headers.referer || '',
        device: req.headers['user-agent']?.includes('Mobile') ? 'mobile' : 'desktop',
      },
    });
  } else if (userInfo.email && !chat.userInfo?.email) {
    chat.userInfo = { ...chat.userInfo, ...userInfo };
  }

  // Get AI response with page context
  const aiResponse = await aiService.chat(chat.messages, message, pageContext);

  // Save messages
  const userMsg = { role: 'user', content: message };
  const assistantMsg = { role: 'assistant', content: aiResponse };
  chat.messages.push(userMsg, assistantMsg);
  await chat.save();

  // Background: update summary + lead score if we have user contact info
  if (chat.userInfo?.email && chat.messages.length > 4) {
    Promise.all([
      aiService.summarizeChat(chat.messages).then(async (summary) => {
        chat.summary = summary;
        await chat.save();
      }),
      (async () => {
        const convo = chat.messages.map((m) => `${m.role}: ${m.content}`).join('\n');
        const score = await aiService.scoreLead(convo);
        await Lead.findOneAndUpdate(
          { email: chat.userInfo.email },
          { score, source: 'chatbot' },
          { upsert: true }
        );
      })(),
    ]).catch(console.error);
  }

  res.json({
    success: true,
    data: {
      message: aiResponse,
      sessionId,
      messageCount: chat.messages.length,
    },
  });
}));

// Public: update user info in chat session
router.patch('/session/:sessionId', catchAsync(async (req, res) => {
  const chat = await ChatHistory.findOneAndUpdate(
    { sessionId: req.params.sessionId },
    { $set: { userInfo: req.body } },
    { new: true }
  );
  res.json({ success: true, data: chat });
}));

// Public: get conversation summary for handoff
router.post('/handoff', [
  body('sessionId').trim().notEmpty().withMessage('Session ID required'),
], catchAsync(async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ success: false, errors: errors.array() });
  }

  const { sessionId } = req.body;
  const chat = await ChatHistory.findOne({ sessionId });
  if (!chat) {
    return res.status(404).json({ success: false, message: 'Session not found' });
  }

  // Generate summary if not already available
  let summary = chat.summary;
  if (!summary && chat.messages.length > 0) {
    summary = await aiService.summarizeChat(chat.messages);
    chat.summary = summary;
    await chat.save();
  }

  res.json({
    success: true,
    data: {
      summary: summary || 'No conversation summary available.',
      userInfo: chat.userInfo,
      messageCount: chat.messages.length,
      metadata: chat.metadata,
    },
  });
}));

// Admin: view all chats
router.get('/', authenticate, paginationQuery, ctrl.getAll);
router.get('/:id', authenticate, idParam, ctrl.getOne);
router.delete('/:id', authenticate, idParam, ctrl.remove);

export default router;
