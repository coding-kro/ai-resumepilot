import { Router } from 'express';
import { loginUser } from '../controllers/user.controller.js';

export const router = Router();

router.post('/login', loginUser);
  