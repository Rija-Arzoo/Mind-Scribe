export default function SentimentResult({ data }) {
  const isPositive = data.label?.toUpperCase() === 'POSITIVE';
  const mood = isPositive ? 'positive' : 'negative';

  return (
    <div className={`result sentiment-result sentiment-result--${mood}`}>
      <p className="result-label">Detected sentiment</p>
      <p className="result-headline">
        <span className={`badge badge-${mood}`}>{data.label}</span>
        <span className="confidence">{data.confidence} confidence</span>
      </p>
      {data.allScores?.length > 0 && (
        <ul className="score-bars">
          {data.allScores.map((s) => (
            <li key={s.label}>
              <span className="score-label">{s.label}</span>
              <div className="score-track">
                <div
                  className="score-fill"
                  style={{ width: `${Math.round(s.score * 100)}%` }}
                />
              </div>
              <span className="score-value">{Math.round(s.score * 100)}%</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}


