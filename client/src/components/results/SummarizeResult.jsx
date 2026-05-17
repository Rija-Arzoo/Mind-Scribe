export default function SummarizeResult({ data }) {
  return (
    <div className="result summarize-result">
      <p className="result-label">Summary</p>
      <blockquote className="summary-text">{data.summary}</blockquote>
    </div>
  );
}


