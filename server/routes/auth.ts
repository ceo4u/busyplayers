import { Router } from 'express';
import {
  onboardUser,
  registerUser,
  requireAuth,
  verifyOtp,
} from '../controllers/authController';

export const authRouter = Router();

authRouter.post('/register', registerUser);
authRouter.post('/verify-otp', verifyOtp);
authRouter.put('/onboard', requireAuth, onboardUser);
