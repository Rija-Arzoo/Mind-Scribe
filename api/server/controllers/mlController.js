import mongoose from 'mongoose';
import Analysis from '../models/Analysis.js';
import * as hf from '../services/huggingface.js';

async function saveHistory(feature, text, result) {
  if (mongoose.connection?.readyState !== 1) return;
  try {
    await Analysis.create({
      feature,
      inputPreview: text.slice(0, 120),
      result,
    });
  } catch {
    /* non-blocking */
  }
}

export async function sentiment(req, res, next) {
  try {
    const { text } = req.body;
    const result = await hf.analyzeSentiment(text);
    await saveHistory('sentiment', text, result);
    res.json({ success: true, data: result });
  } catch (err) {
    next(err);
  }
}

export async function summarize(req, res, next) {
  try {
    const { text } = req.body;
    const result = await hf.summarizeText(text);
    await saveHistory('summarize', text, result);
    res.json({ success: true, data: result });
  } catch (err) {
    next(err);
  }
}

export async function toxicity(req, res, next) {
  try {
    const { text } = req.body;
    const result = await hf.detectToxicity(text);
    await saveHistory('toxicity', text, result);
    res.json({ success: true, data: result });
  } catch (err) {
    next(err);
  }
}
