import { useEffect, useState } from 'react';
import { fetchHistory } from '../api/client.js';
import Spinner from './Spinner.jsx';

const FEATURE_LABELS = {
  sentiment: 'Sentiment',
  summarize: 'Summary',
  toxicity: 'Toxicity',
};

export default function History() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchHistory()
      .then(setItems)
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <Spinner label="Loading history…" />;
  if (error) return <p className="muted history-empty">{error}</p>;
  if (!items.length) return <p className="muted history-empty">No saved analyses yet. Run a feature above.</p>;

  return (
    <ul className="history-list">
      {items.map((item) => (
        <li key={item._id} className="history-item">
          <span className="history-badge">{FEATURE_LABELS[item.feature] || item.feature}</span>
          <p className="history-preview">{item.inputPreview}</p>
          <time dateTime={item.createdAt}>
            {new Date(item.createdAt).toLocaleString()}
          </time>
        </li>
      ))}
    </ul>
  );
}


