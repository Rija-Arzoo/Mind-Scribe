import fetch from 'node-fetch';

// Legacy api-inference.huggingface.co was removed — use the router (2025+)
const HF_BASE = 'https://router.huggingface.co/hf-inference/models';

const MODELS = {
  sentiment: 'distilbert/distilbert-base-uncased-finetuned-sst-2-english',
  summarize: 'facebook/bart-large-cnn',
  toxicity: 'unitary/unbiased-toxic-roberta',
};

async function queryModel(modelId, inputs, options = {}) {
  const apiKey = process.env.HUGGINGFACE_API_KEY;
  if (!apiKey) {
    const err = new Error(
      'HUGGINGFACE_API_KEY is not configured. Add it to server/.env (see .env.example).'
    );
    err.status = 503;
    throw err;
  }

  const body = { inputs, ...options };
  const res = await fetch(`${HF_BASE}/${modelId}`, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(body),
  });

  const data = await res.json().catch(() => ({}));

  if (!res.ok) {
    const msg =
      data?.error ||
      data?.message ||
      (typeof data === 'string' ? data : `Hugging Face API error (${res.status})`);
    const err = new Error(msg);
    if (res.status === 401 || res.status === 403) {
      err.message +=
        ' — Create a fine-grained token with "Inference Providers" permission at huggingface.co/settings/tokens';
    }
    err.status = res.status === 503 ? 503 : 502;
    throw err;
  }

  if (data?.error) {
    const err = new Error(
      typeof data.error === 'string' ? data.error : data.error.message || 'Model error'
    );
    err.status = 503;
    throw err;
  }

  return data;
}

export async function analyzeSentiment(text) {
  const raw = await queryModel(MODELS.sentiment, text);
  const items = Array.isArray(raw) ? raw[0] : raw;
  const sorted = [...(items || [])].sort((a, b) => (b.score ?? 0) - (a.score ?? 0));
  const top = sorted[0] || { label: 'UNKNOWN', score: 0 };
  return {
    label: top.label,
    score: Math.round((top.score ?? 0) * 1000) / 1000,
    confidence: `${Math.round((top.score ?? 0) * 100)}%`,
    allScores: sorted.map((s) => ({
      label: s.label,
      score: Math.round((s.score ?? 0) * 1000) / 1000,
    })),
  };
}

export async function summarizeText(text) {
  const raw = await queryModel(MODELS.summarize, text, {
    parameters: { max_length: 130, min_length: 30 },
  });
  const summary = Array.isArray(raw)
    ? raw[0]?.summary_text ?? raw[0]
    : raw?.summary_text ?? (typeof raw === 'string' ? raw : null);
  if (!summary) {
    throw new Error('Could not generate summary. Try a longer passage.');
  }
  return { summary: String(summary).trim() };
}

export async function detectToxicity(text) {
  const raw = await queryModel(MODELS.toxicity, text);
  const items = Array.isArray(raw) ? raw[0] : raw;
  const list = Array.isArray(items) ? items : [];
  const flagged = list.filter((l) => l.score > 0.5);
  const maxScore = list.reduce((m, l) => Math.max(m, l.score ?? 0), 0);
  return {
    isToxic: flagged.length > 0,
    riskLevel: maxScore > 0.8 ? 'high' : maxScore > 0.5 ? 'medium' : 'low',
    labels: list
      .filter((l) => l.score > 0.1)
      .sort((a, b) => b.score - a.score)
      .map((l) => ({
        label: l.label,
        score: Math.round(l.score * 1000) / 1000,
      })),
  };
}
