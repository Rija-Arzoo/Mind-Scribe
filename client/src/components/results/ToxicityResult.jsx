export default function ToxicityResult({ data }) {
  const risk = data.riskLevel || 'low';

  return (
    <div className={`result toxicity-result toxicity-result--${risk}`}>
      <p className="result-label">Toxicity scan</p>
      <p className="result-headline">
        <span className={`badge badge-${data.isToxic ? 'negative' : 'positive'}`}>
          {data.isToxic ? 'Potentially toxic' : 'Looks safe'}
        </span>
        <span className="confidence">Risk: {risk}</span>
      </p>
      {data.labels?.length > 0 ? (
        <ul className="toxicity-list">
          {data.labels.map((l) => (
            <li key={l.label}>
              <span>{l.label}</span>
              <span>{Math.round(l.score * 100)}%</span>
            </li>
          ))}
        </ul>
      ) : (
        <p className="muted">No significant toxicity signals detected.</p>
      )}
    </div>
  );
}


