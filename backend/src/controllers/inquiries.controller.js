import * as inquiryService from '../services/inquiries.service.js';
import { catchAsync } from '../utils/catchAsync.js';

// ─── Public ─────────────────────────────────────────────────

export const createInquiry = catchAsync(async (req, res) => {
  const inquiry = await inquiryService.createInquiry(req.body);
  res.status(201).json({
    success: true,
    data: {
      _id: inquiry._id,
      status: inquiry.status,
      createdAt: inquiry.createdAt,
    },
    message: 'Inquiry submitted successfully',
  });
});

// ─── Admin ───────────────────────────────────────────────────

export const getInquiries = catchAsync(async (req, res) => {
  const inquiries = await inquiryService.getInquiries();
  res.json({ success: true, data: inquiries });
});

export const getInquiryById = catchAsync(async (req, res) => {
  const inquiry = await inquiryService.getInquiryById(req.params.id);
  res.json({ success: true, data: inquiry });
});

export const updateInquiryStatus = catchAsync(async (req, res) => {
  const inquiry = await inquiryService.updateInquiryStatus(req.params.id, req.body.status);
  res.json({ success: true, data: inquiry, message: 'Status updated successfully' });
});

export const updateInquiryNotes = catchAsync(async (req, res) => {
  const inquiry = await inquiryService.updateInquiryNotes(req.params.id, req.body.notes);
  res.json({ success: true, data: inquiry, message: 'Notes updated successfully' });
});
