import jwt from 'jsonwebtoken';
import { jwtConfig } from '../config/jwt.js';
import AppError from '../utils/AppError.js';

export const auth = (req, res, next) => {
  const header = req.headers.authorization;
  if (!header || !header.startsWith('Bearer ')) {
    return next(new AppError('Authentication required', 401));
  }

  const token = header.split(' ')[1];

  try {
    const decoded = jwt.verify(token, jwtConfig.secret);
    req.admin = { id: decoded.id, email: decoded.email };
    next();
  } catch (error) {
    return next(new AppError('Invalid or expired token', 401));
  }
};
