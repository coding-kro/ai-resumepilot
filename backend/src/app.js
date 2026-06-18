import express from 'express';
import cors from 'cors';
import cookieParser from 'cookie-parser';
import { router as userRoutes } from './routes/user.route.js';
import { router as aiRoutes } from './routes/ai.routes.js';
import { router as paymentRoutes } from './routes/payment.routes.js';

export const app = express();

app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));
app.use(cookieParser());
app.use(
  cors({
origin: process.env.NODE_ENV === 'production'
      ? ['https://ai-resumepilot.vercel.app']
      : ['http://localhost:5173'],
    credentials: true,
  }),
);

app.get('/', (req, res) => {
  res.send('API is running');
});

app.use('/api/user', userRoutes);

app.use('/api/ai', aiRoutes);

app.use('/api/payment', paymentRoutes);
