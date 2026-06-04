import { Router } from 'express';
import { getuser, loginUser } from '../controllers/user.controller.js';
import { isAuth } from '../middleware/isAuth.js';

export const router = Router();

router.post('/login', loginUser);
router.get('/me', isAuth, getuser);
