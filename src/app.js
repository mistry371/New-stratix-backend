import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import rateLimit from 'express-rate-limit';
import config from './config/index.js';
import { errorHandler } from './middleware/errorHandler.js';

// Route imports
import authRoutes from './routes/auth.js';
import serviceRoutes from './routes/services.js';
import portfolioRoutes from './routes/portfolio.js';
import caseStudyRoutes from './routes/caseStudies.js';
import industryRoutes from './routes/industries.js';
import blogRoutes from './routes/blogs.js';
import categoryRoutes from './routes/categories.js';
import testimonialRoutes from './routes/testimonials.js';
import teamRoutes from './routes/team.js';
import careerRoutes from './routes/careers.js';
import jobApplicationRoutes from './routes/jobApplications.js';
import faqRoutes from './routes/faqs.js';
import leadRoutes from './routes/leads.js';
import contactRoutes from './routes/contacts.js';
import bookingRoutes from './routes/bookings.js';
import settingsRoutes from './routes/settings.js';
import seoRoutes from './routes/seo.js';
import aiKnowledgeRoutes from './routes/aiKnowledge.js';
import aiRoutes from './routes/ai.js';
import uploadRoutes from './routes/uploads.js';
import socialRoutes from './routes/social.js';

const app = express();

// ── Security Headers ───────────────────────────────────────────
app.use(helmet({
  crossOriginResourcePolicy: { policy: 'cross-origin' },
}));

// ── CORS ────────────────────────────────────────────────────────
app.use(cors({
  origin: [config.clientUrl, config.adminUrl],
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization'],
}));

// ── Rate Limiting ──────────────────────────────────────────────
const limiter = rateLimit({
  windowMs: config.rateLimit.windowMs,
  max: config.rateLimit.max,
  standardHeaders: true,
  legacyHeaders: false,
  message: { success: false, message: 'Too many requests. Please try again later.' },
});

const strictLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 20,
  message: { success: false, message: 'Too many attempts. Please wait 15 minutes.' },
});

app.use('/api/', limiter);
app.use('/api/auth/login', strictLimiter);
app.use('/api/ai/message', strictLimiter);

// ── Body Parsing ───────────────────────────────────────────────
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// ── Logging ────────────────────────────────────────────────────
if (config.env === 'development') {
  app.use(morgan('dev'));
} else {
  app.use(morgan('combined'));
}

// ── Health Check ───────────────────────────────────────────────
app.get('/health', (_req, res) => {
  res.json({
    success: true,
    message: 'Stratix Alliance API is running',
    env: config.env,
    timestamp: new Date().toISOString(),
  });
});

// ── API Routes ─────────────────────────────────────────────────
const API = '/api';
app.use(`${API}/auth`, authRoutes);
app.use(`${API}/services`, serviceRoutes);
app.use(`${API}/portfolio`, portfolioRoutes);
app.use(`${API}/case-studies`, caseStudyRoutes);
app.use(`${API}/industries`, industryRoutes);
app.use(`${API}/blogs`, blogRoutes);
app.use(`${API}/categories`, categoryRoutes);
app.use(`${API}/testimonials`, testimonialRoutes);
app.use(`${API}/team`, teamRoutes);
app.use(`${API}/careers`, careerRoutes);
app.use(`${API}/faqs`, faqRoutes);
app.use(`${API}/job-applications`, jobApplicationRoutes);
app.use(`${API}/leads`, leadRoutes);
app.use(`${API}/contacts`, contactRoutes);
app.use(`${API}/bookings`, bookingRoutes);
app.use(`${API}/settings`, settingsRoutes);
app.use(`${API}/seo`, seoRoutes);
app.use(`${API}/ai-knowledge`, aiKnowledgeRoutes);
app.use(`${API}/ai`, aiRoutes);
app.use(`${API}/uploads`, uploadRoutes);
app.use(`${API}/social`, socialRoutes);

// ── 404 Handler ────────────────────────────────────────────────
app.use((_req, res) => {
  res.status(404).json({ success: false, message: 'Route not found' });
});

// ── Global Error Handler ───────────────────────────────────────
app.use(errorHandler);

export default app;
