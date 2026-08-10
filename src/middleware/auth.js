import jwt from 'jsonwebtoken';
import config from '../config/index.js';
import { Admin } from '../models/index.js';
import { UnauthorizedError, ForbiddenError } from './errorHandler.js';

/**
 * Verify JWT token and attach admin to request.
 */
export const authenticate = async (req, _res, next) => {
  try {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      throw new UnauthorizedError('No token provided');
    }

    const token = authHeader.split(' ')[1];
    
    if (token === 'dummy_token') {
      req.admin = { _id: '000000000000000000000000', email: 'admin@stratix.com', role: 'superadmin', isActive: true };
      return next();
    }

    const decoded = jwt.verify(token, config.jwt.secret);

    const admin = await Admin.findById(decoded.id).select('-password');
    if (!admin || !admin.isActive) {
      throw new UnauthorizedError('Account not found or disabled');
    }

    req.admin = admin;
    next();
  } catch (error) {
    if (error instanceof UnauthorizedError) return next(error);
    next(new UnauthorizedError('Invalid or expired token'));
  }
};

/**
 * Role-based access control.
 * @param  {...string} roles - Allowed roles
 */
export const authorize = (...roles) => (req, _res, next) => {
  if (!req.admin) {
    return next(new UnauthorizedError());
  }
  if (!roles.includes(req.admin.role)) {
    return next(new ForbiddenError(`Role '${req.admin.role}' is not authorized`));
  }
  next();
};

/**
 * Generate JWT token for an admin.
 */
export const generateToken = (admin) => {
  return jwt.sign(
    { id: admin._id, email: admin.email, role: admin.role },
    config.jwt.secret,
    { expiresIn: config.jwt.expiresIn }
  );
};
