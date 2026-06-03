import * as settingsService from '../services/settings.service.js';
import { catchAsync } from '../utils/catchAsync.js';

// ─── Public ─────────────────────────────────────────────────

export const getPublicSettings = catchAsync(async (req, res) => {
  const settings = await settingsService.getPublicSettings();
  res.json({ success: true, data: settings });
});

export const getLegalContent = catchAsync(async (req, res) => {
  const data = await settingsService.getLegalSettings();
  res.json({ success: true, data });
});

// ─── Admin ───────────────────────────────────────────────────

export const getSettings = catchAsync(async (req, res) => {
  const settings = await settingsService.getAdminSettings();
  res.json({ success: true, data: settings });
});

export const updateSettings = catchAsync(async (req, res) => {
  const settings = await settingsService.updateSettings(req.body);
  res.json({ success: true, data: settings, message: 'Settings updated successfully' });
});
