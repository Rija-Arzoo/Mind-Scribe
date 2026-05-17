import { useState, useCallback } from 'react';
import { apiPost } from '../api/client.js';

const ENDPOINTS = {
  sentiment: '/api/ml/sentiment',
  summarize: '/api/ml/summarize',
  toxicity: '/api/ml/toxicity',
};

const RULES = {
  sentiment: { min: 3, max: 5000, minLabel: '3 characters' },
  summarize: { min: 50, max: 5000, minLabel: '50 characters' },
  toxicity: { min: 3, max: 5000, minLabel: '3 characters' },
};

export function validateText(text, feature) {
  const trimmed = text.trim();
  const rules = RULES[feature];
  if (!trimmed) return 'Please enter some text.';
  if (trimmed.length < rules.min)
    return `Text must be at least ${rules.minLabel} for this feature.`;
  if (trimmed.length > rules.max) return `Text must not exceed ${rules.max} characters.`;
  return null;
}

export function useAnalysis(feature) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [result, setResult] = useState(null);

  const analyze = useCallback(
    async (text) => {
      const validationError = validateText(text, feature);
      if (validationError) {
        setError(validationError);
        setResult(null);
        return;
      }

      setLoading(true);
      setError(null);
      setResult(null);

      try {
        const res = await apiPost(ENDPOINTS[feature], { text: text.trim() });
        setResult(res.data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    },
    [feature]
  );

  const reset = useCallback(() => {
    setError(null);
    setResult(null);
  }, []);

  return { loading, error, result, analyze, reset };
}
