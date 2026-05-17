import { Router } from 'express';
import * as ml from '../controllers/mlController.js';
import {
  textValidation,
  summarizeValidation,
  handleValidation,
} from '../middleware/validate.js';

const router = Router();

router.post('/sentiment', textValidation, handleValidation, ml.sentiment);
router.post('/summarize', summarizeValidation, handleValidation, ml.summarize);
router.post('/toxicity', textValidation, handleValidation, ml.toxicity);

export default router;
