const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const updateSettingsSchema = {
  required: ['companyName'],
  fields: {
    email: {
      pattern: EMAIL_REGEX,
      message: 'Invalid email format',
    },
  },
};
