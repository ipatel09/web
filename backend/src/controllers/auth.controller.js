import { login as loginService } from '../services/auth.service.js';

export const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;
    const data = await loginService(email, password);
    res.json({ success: true, data, message: 'Login successful' });
  } catch (error) {
    next(error);
  }
};
