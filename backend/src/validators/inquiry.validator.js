const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const createInquirySchema = {
  required: ['contactName', 'companyName', 'email', 'message'],
  fields: {
    email: {
      pattern: EMAIL_REGEX,
      message: 'Invalid email format',
    },
    requestType: {
      allowedValues: ['quote', 'sample', 'documents', 'sales'],
      message: 'Request type must be one of: quote, sample, documents, sales',
    },
  },
};

export const updateStatusSchema = {
  required: ['status'],
  fields: {
    status: {
      allowedValues: ['new', 'contacted', 'quoted', 'closed'],
      message: 'Status must be one of: new, contacted, quoted, closed',
    },
  },
};

export const updateNotesSchema = {
  required: ['notes'],
};
