import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import Admin from '../models/Admin.js';
import AppError from '../utils/AppError.js';
import { jwtConfig } from '../config/jwt.js';

/**
 * Authenticate admin by username and password.
 * Returns admin data (without passwordHash) and JWT token.
 */
export const login = async (username, password) => {
  if (!jwtConfig.secret) {
    throw new AppError(
      'JWT_SECRET is not configured. Set JWT_SECRET in .env to enable authentication.',
      500
    );
  }

  // Find admin by username
  const admin = await Admin.findOne({ username: username.toLowerCase().trim() });
  if (!admin) {
    throw new AppError('Invalid username or password', 401);
  }

  // Compare password
  const isMatch = await bcrypt.compare(password, admin.passwordHash);
  if (!isMatch) {
    throw new AppError('Invalid username or password', 401);
  }

  // Generate JWT
  const payload = { id: admin._id, username: admin.username, role: admin.role };
  const token = jwt.sign(payload, jwtConfig.secret, { expiresIn: jwtConfig.expiresIn });

  return {
    admin: {
      id: admin._id,
      username: admin.username,
      role: admin.role,
    },
    token,
  };
};
