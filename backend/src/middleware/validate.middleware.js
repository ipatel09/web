import AppError from '../utils/AppError.js';

export const validate = (schema) => {
  return (req, res, next) => {
    const errors = [];

    // Required field check
    if (schema.required) {
      for (const field of schema.required) {
        if (req.body[field] === undefined || req.body[field] === '') {
          errors.push({ field, message: `${field} is required` });
        }
      }
    }

    // Field-level validations (pattern, allowedValues)
    if (schema.fields) {
      for (const [field, rules] of Object.entries(schema.fields)) {
        const value = req.body[field];
        // Skip validation if the field is absent (required check above handles that)
        if (value === undefined || value === '') continue;

        if (rules.pattern && !rules.pattern.test(value)) {
          errors.push({ field, message: rules.message || `${field} is invalid` });
        }

        if (rules.allowedValues && !rules.allowedValues.includes(value)) {
          errors.push({ field, message: rules.message || `${field} has an invalid value` });
        }
      }
    }

    if (errors.length > 0) {
      return next(new AppError('Validation failed', 400, errors));
    }
    next();
  };
};
