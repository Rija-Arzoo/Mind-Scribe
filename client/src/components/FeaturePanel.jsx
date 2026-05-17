import { useState } from 'react';
import Spinner from './Spinner.jsx';
import { useAnalysis, validateText } from '../hooks/useAnalysis.js';
import SentimentResult from './results/SentimentResult.jsx';
import SummarizeResult from './results/SummarizeResult.jsx';
import ToxicityResult from './results/ToxicityResult.jsx';

const PLACEHOLDERS = {
  sentiment: 'Type or paste text to analyze its emotional tone…',
  summarize: 'Paste a longer article or paragraph (at least 50 characters) to get a concise summary…',
  toxicity: 'Enter text to check for harmful or toxic language…',
};

const LABELS = {
  sentiment: 'Analyze Sentiment',
  summarize: 'Summarize Text',
  toxicity: 'Check Toxicity',
};

const SPINNER_LABELS = {
  sentiment: 'Reading sentiment…',
  summarize: 'Generating summary…',
  toxicity: 'Scanning for toxicity…',
};

const RESULT_MAP = {
  sentiment: SentimentResult,
  summarize: SummarizeResult,
  toxicity: ToxicityResult,
};

export default function FeaturePanel({ feature, title, description, icon }) {
  const [text, setText] = useState('');
  const [clientError, setClientError] = useState(null);
  const { loading, error, result, analyze, reset } = useAnalysis(feature);
  const ResultComponent = RESULT_MAP[feature];
  const rules = feature === 'summarize' ? 50 : 3;

  const handleSubmit = (e) => {
    e.preventDefault();
    const err = validateText(text, feature);
    setClientError(err);
    if (!err) analyze(text);
  };

  const handleChange = (e) => {
    setText(e.target.value);
    if (clientError) setClientError(null);
    if (error) reset();
  };

  const displayError = clientError || error;
  const charCount = text.length;
  const maxChars = 5000;

  return (
    <section className="feature-panel" id={feature} aria-labelledby={`${feature}-title`}>
      <header className="feature-panel__header">
        <span className="feature-panel__icon" aria-hidden="true">
          {icon}
        </span>
        <div>
          <h2 id={`${feature}-title`}>{title}</h2>
          <p>{description}</p>
        </div>
      </header>

      <form className="feature-form" onSubmit={handleSubmit} noValidate>
        <label htmlFor={`${feature}-input`} className="sr-only">
          Text input for {title}
        </label>
        <textarea
          id={`${feature}-input`}
          value={text}
          onChange={handleChange}
          placeholder={PLACEHOLDERS[feature]}
          rows={6}
          maxLength={maxChars}
          disabled={loading}
          aria-invalid={displayError ? 'true' : 'false'}
          aria-describedby={displayError ? `${feature}-error` : `${feature}-hint`}
        />
        <div className="feature-form__meta">
          <span id={`${feature}-hint`} className="char-count" aria-live="polite">
            {charCount} / {maxChars}
            {feature === 'summarize' && charCount > 0 && charCount < 50 && (
              <span className="char-warn"> — need {50 - charCount} more</span>
            )}
          </span>
          <button type="submit" className="btn btn-primary" disabled={loading || charCount < rules}>
            {loading ? 'Working…' : LABELS[feature]}
          </button>
        </div>

        {displayError && (
          <div id={`${feature}-error`} className="alert alert-error" role="alert">
            {displayError}
          </div>
        )}
      </form>

      {loading && <Spinner label={SPINNER_LABELS[feature]} />}

      {!loading && result && (
        <div className="result-card">
          <ResultComponent data={result} />
        </div>
      )}
    </section>
  );
}


