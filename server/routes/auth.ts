import { Router } from 'express';
import {
  onboardUser,
  registerUser,
  requireAuth,
} from '../controllers/authController';

export const authRouter = Router();

authRouter.post('/register', registerUser);
authRouter.put('/onboard', requireAuth, onboardUser);
