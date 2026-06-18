import { Router } from 'express';
import { isAuth } from '../middleware/isAuth.js';
import {
  checkout,
  paymentVerification,
} from '../controllers/payment.controller.js';

export const router = Router();

router.post('/checkout', isAuth, checkout);
router.post('/verify', isAuth, paymentVerification);
