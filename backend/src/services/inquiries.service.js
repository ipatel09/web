import Inquiry from '../models/Inquiry.js';
import AppError from '../utils/AppError.js';
import { sendInquiryNotification } from './email.service.js';

/**
 * Create a new inquiry.
 *
 * The inquiry is always saved to the database. If sending the
 * admin email notification fails, the error is logged but the
 * inquiry creation still succeeds.
 */
export const createInquiry = async (data) => {
  const inquiry = await Inquiry.create({
    ...data,
    status: 'new',
    notes: '',
  });

  // Fire-and-forget email notification — must not block the response
  // Errors are handled internally by sendInquiryNotification
  sendInquiryNotification(inquiry);

  return inquiry;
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
