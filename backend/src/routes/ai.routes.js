import { Router } from 'express';
import { analyseResponse } from '../controllers/ai.controller.js';

export const router = Router();

router.post('/analyse', isAuth, analyseResponse);
