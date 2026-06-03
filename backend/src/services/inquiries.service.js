import Inquiry from '../models/Inquiry.js';
import AppError from '../utils/AppError.js';

/**
 * Create a new inquiry.
 */
export const createInquiry = async (data) => {
  return Inquiry.create({
    ...data,
    status: 'new',
    notes: '',
  });
};

/**
 * Get all inquiries, sorted newest first.
 */
export const getInquiries = async () => {
  return Inquiry.find().sort({ createdAt: -1 });
};

/**
 * Get a single inquiry by ID.
 */
export const getInquiryById = async (id) => {
  const inquiry = await Inquiry.findById(id);
  if (!inquiry) {
    throw new AppError('Inquiry not found', 404);
  }
  return inquiry;
};

/**
 * Update inquiry status.
 */
export const updateInquiryStatus = async (id, status) => {
  const inquiry = await Inquiry.findByIdAndUpdate(
    id,
    { status },
    { new: true, runValidators: true }
  );
  if (!inquiry) {
    throw new AppError('Inquiry not found', 404);
  }
  return inquiry;
};

/**
 * Update inquiry notes.
 */
export const updateInquiryNotes = async (id, notes) => {
  const inquiry = await Inquiry.findByIdAndUpdate(
    id,
    { notes },
    { new: true, runValidators: true }
  );
  if (!inquiry) {
    throw new AppError('Inquiry not found', 404);
  }
  return inquiry;
};
