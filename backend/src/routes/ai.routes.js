import { Router } from 'express';
import { isAuth } from '../middleware/isAuth.js';
import { analyseResponse } from '../controllers/ai.controller.js';

export const router = Router();

router.post('/analyse', isAuth, analyseResponse);
