import { body, validationResult } from 'express-validator';

export const textValidation = [
  body('text')
    .trim()
    .notEmpty()
    .withMessage('Text is required')
    .isLength({ min: 3, max: 5000 })
    .withMessage('Text must be between 3 and 5000 characters'),
];

export const summarizeValidation = [
  body('text')
    .trim()
    .notEmpty()
    .withMessage('Text is required')
    .isLength({ min: 50, max: 5000 })
    .withMessage('Summarization requires at least 50 characters (max 5000)'),
];

export function handleValidation(req, res, next) {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({
      success: false,
      error: errors.array()[0].msg,
      errors: errors.array().map((e) => ({ field: e.path, message: e.msg })),
    });
  }
  next();
}
