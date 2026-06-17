import mongoose from 'mongoose';

const inquirySchema = new mongoose.Schema(
  {
    contactName: {
      type: String,
      required: [true, 'Contact name is required'],
      trim: true,
    },
    companyName: {
      type: String,
      required: [true, 'Company name is required'],
      trim: true,
    },
    country: {
      type: String,
      trim: true,
    },
    email: {
      type: String,
      required: [true, 'Email is required'],
      trim: true,
      lowercase: true,
    },
    phone: {
      type: String,
      trim: true,
    },
    product: {
      type: String,
      trim: true,
    },
    quantity: {
      type: String,
      trim: true,
    },
    requestType: {
      type: String,
      enum: {
        values: ['quote', 'sample', 'documents', 'sales'],
        message: '{VALUE} is not a valid request type',
      },
      default: 'quote',
    },
    message: {
      type: String,
      required: [true, 'Message is required'],
      trim: true,
    },
    status: {
      type: String,
      enum: {
        values: ['new', 'contacted', 'quoted', 'closed'],
        message: '{VALUE} is not a valid inquiry status',
      },
      default: 'new',
    },
    notes: {
      type: String,
      trim: true,
    },
  },
  {
    timestamps: true,
  }
);

// Index for admin sorting by status and date
inquirySchema.index({ status: 1, createdAt: -1 });

export default mongoose.model('Inquiry', inquirySchema);
