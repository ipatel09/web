import logger from '../utils/logger.js';

if (!process.env.JWT_SECRET) {
  logger.error('✖ JWT_SECRET is not set. Authentication will fail.');
  logger.error('  Set JWT_SECRET in your .env file to enable admin access.');
}

export const jwtConfig = {
  secret: process.env.JWT_SECRET,
  expiresIn: process.env.JWT_EXPIRES_IN || '7d',
};
