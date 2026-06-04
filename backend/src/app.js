import express from 'express';
import { router as userRoutes } from './routes/user.route.js';

export const app = express();

app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

app.get('/', (req, res) => {
  res.send('API is running');
});

app.use('/api/user', userRoutes);
