export default function Spinner({ label = 'Analyzing…' }) {
  return (
    <div className="spinner-wrap" role="status" aria-live="polite">
      <div className="spinner" aria-hidden="true" />
      <p className="spinner-label">{label}</p>
    </div>
  );
}


