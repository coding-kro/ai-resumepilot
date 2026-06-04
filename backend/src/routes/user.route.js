import { Router } from 'express';
import {
  getuser,
  loginUser,
  logoutUser,
} from '../controllers/user.controller.js';
import { isAuth } from '../middleware/isAuth.js';

export const router = Router();

router.post('/login', loginUser);
router.get('/logout', logoutUser);
router.get('/me', isAuth, getuser);
