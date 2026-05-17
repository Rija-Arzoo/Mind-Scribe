import { Router } from 'express';
import mongoose from 'mongoose';
import Analysis from '../models/Analysis.js';

const router = Router();

router.get('/', async (_req, res, next) => {
  try {
    if (mongoose.connection.readyState !== 1) {
      return res.json({ success: true, data: [], message: 'Database not connected' });
    }
    const items = await Analysis.find()
      .sort({ createdAt: -1 })
      .limit(20)
      .lean();
    res.json({ success: true, data: items });
  } catch (err) {
    next(err);
  }
});

export default router;
