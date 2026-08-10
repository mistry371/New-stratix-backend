import { validationResult, body, param, query } from 'express-validator';
import { ValidationError } from './errorHandler.js';

/**
 * Runs validation results and throws if errors exist.
 */
export const validate = (req, _res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    const formatted = errors.array().map((e) => ({
      field: e.path,
      message: e.msg,
      value: e.value,
    }));
    return next(new ValidationError(formatted));
  }
  next();
};

// ── Common Validation Chains ───────────────────────────────────────────

export const idParam = [
  param('id').isMongoId().withMessage('Invalid ID format'),
  validate,
];

export const slugParam = [
  param('slug').isString().trim().notEmpty().withMessage('Slug is required'),
  validate,
];

export const paginationQuery = [
  query('page').optional().isInt({ min: 1 }).toInt(),
  query('limit').optional().isInt({ min: 1, max: 100 }).toInt(),
  query('sort').optional().isString().trim(),
];

export const contactValidation = [
  body('name').trim().notEmpty().withMessage('Name is required').isLength({ max: 100 }),
  body('email').trim().isEmail().normalizeEmail().withMessage('Valid email required'),
  body('phone').optional().trim().isLength({ max: 20 }),
  body('message').trim().notEmpty().withMessage('Message is required').isLength({ max: 5000 }),
  body('department').optional().isIn(['sales', 'support', 'career', 'partnership', 'general']),
  validate,
];

export const bookingValidation = [
  body('name').trim().notEmpty().withMessage('Name is required'),
  body('email').trim().isEmail().normalizeEmail().withMessage('Valid email required'),
  body('phone').optional().trim(),
  body('company').optional().trim(),
  body('industry').optional().trim(),
  body('goals').optional().trim().isLength({ max: 2000 }),
  validate,
];

export const leadValidation = [
  body('name').trim().notEmpty().withMessage('Name is required'),
  body('email').trim().isEmail().normalizeEmail().withMessage('Valid email required'),
  body('phone').optional().trim(),
  body('source').optional().isIn(['website', 'chatbot', 'whatsapp', 'referral', 'ads', 'organic', 'other']),
  validate,
];

export const loginValidation = [
  body('email').trim().isEmail().normalizeEmail().withMessage('Valid email required'),
  body('password').notEmpty().withMessage('Password is required'),
  validate,
];

export const serviceValidation = [
  body('title').trim().notEmpty().withMessage('Title is required'),
  body('category').isIn(['Technology', 'Marketing', 'AI', 'Consulting', 'Automation', 'Branding']).withMessage('Valid category required'),
  body('desc').trim().notEmpty().withMessage('Description is required'),
  validate,
];

export const blogValidation = [
  body('title').trim().notEmpty().withMessage('Title is required'),
  body('body').trim().notEmpty().withMessage('Body is required'),
  validate,
];

export { body, param, query };
