import { Router } from 'express';
import { isAuth } from '../middleware/isAuth.js';
import { analyseResponse, jobMatcher } from '../controllers/ai.controller.js';

export const router = Router();

router.post('/analyse', isAuth, analyseResponse);
router.post('/job-matcher', isAuth, jobMatcher);
