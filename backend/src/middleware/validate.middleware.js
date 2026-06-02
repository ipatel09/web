import AppError from '../utils/AppError.js';

export const validate = (schema) => {
  return (req, res, next) => {
    // Basic validation — will be extended per-route
    const errors = [];
    if (schema.required) {
      for (const field of schema.required) {
        if (req.body[field] === undefined || req.body[field] === '') {
          errors.push({ field, message: `${field} is required` });
        }
      }
    }
    if (errors.length > 0) {
      return next(new AppError('Validation failed', 400, errors));
    }
    next();
  };
};
