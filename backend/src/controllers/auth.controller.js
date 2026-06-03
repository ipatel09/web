import { login as loginService } from '../services/auth.service.js';
import { catchAsync } from '../utils/catchAsync.js';

export const login = catchAsync(async (req, res) => {
  const { username, password } = req.body;
  const data = await loginService(username, password);
  res.json({ success: true, ...data, message: 'Login successful' });
});
