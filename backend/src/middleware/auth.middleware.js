import jwt from 'jsonwebtoken';
import Admin from '../models/Admin.js';
import { jwtConfig } from '../config/jwt.js';
import AppError from '../utils/AppError.js';
import { catchAsync } from '../utils/catchAsync.js';

/**
 * Protects routes by verifying JWT and loading admin from the database.
 * Attaches admin document to req.admin on success.
 */
export const auth = catchAsync(async (req, res, next) => {
  if (!jwtConfig.secret) {
    throw new AppError(
      'JWT_SECRET is not configured. Set JWT_SECRET in .env to enable authentication.',
      500
    );
  }

  const header = req.headers.authorization;
  if (!header || !header.startsWith('Bearer ')) {
    throw new AppError('Authentication required', 401);
  }

  const token = header.split(' ')[1];

  // Verify token
  let decoded;
  try {
    decoded = jwt.verify(token, jwtConfig.secret);
  } catch {
    throw new AppError('Invalid or expired token', 401);
  }

  // Load admin from database
  const admin = await Admin.findById(decoded.id).select('-passwordHash');
  if (!admin) {
    throw new AppError('Admin account no longer exists', 401);
  }

  req.admin = admin;
  next();
});
