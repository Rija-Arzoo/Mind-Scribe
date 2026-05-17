import { useEffect, useState } from 'react';
import FeaturePanel from './components/FeaturePanel.jsx';
import History from './components/History.jsx';
import { checkHealth } from './api/client.js';

const FEATURES = [
  {
    feature: 'sentiment',
    title: 'Sentiment Analysis',
    description: 'Detect whether text reads positive or negative using a fine-tuned transformer model.',
    icon: '◐',
  },
  {
    feature: 'summarize',
    title: 'Text Summarization',
    description: 'Condense long passages into clear, readable summaries powered by BART.',
    icon: '≡',
  },
  {
    feature: 'toxicity',
    title: 'Toxicity Detection',
    description: 'Flag harmful language and review risk scores before you publish or moderate content.',
    icon: '⚑',
  },
];

export default function App() {
  const [activeTab, setActiveTab] = useState('sentiment');
  const [apiOk, setApiOk] = useState(null);

  useEffect(() => {
    checkHealth()
      .then((h) => setApiOk(h.mlConfigured))
      .catch(() => setApiOk(false));
  }, []);

  const active = FEATURES.find((f) => f.feature === activeTab);

  return (
    <div className="app">
      <div className="bg-gradient" aria-hidden="true" />

      <header className="header">
        <div className="header-inner">
          <a href="#" className="logo" onClick={(e) => e.preventDefault()}>
            <span className="logo-mark">M</span>
            <span>
              MindScribe
              <small>AI Text Studio</small>
            </span>
          </a>
          <nav className="nav" aria-label="Features">
            {FEATURES.map((f) => (
              <button
                key={f.feature}
                type="button"
                className={`nav-link ${activeTab === f.feature ? 'active' : ''}`}
                onClick={() => setActiveTab(f.feature)}
              >
                {f.title.split(' ')[0]}
              </button>
            ))}
          </nav>
          {apiOk === false && (
            <span className="api-warn" title="Add HUGGINGFACE_API_KEY to server/.env">
              API key missing
            </span>
          )}
          {apiOk === true && <span className="api-ok">API ready</span>}
        </div>
      </header>

      <main className="main">
        <section className="hero">
          <h1>Understand your text with machine learning</h1>
          <p>
            A MERN single-page app that calls Hugging Face models through a secure Express backend.
            Keys stay on the server — never in the browser.
          </p>
        </section>

        <div className="workspace">
          <FeaturePanel
            key={active.feature}
            feature={active.feature}
            title={active.title}
            description={active.description}
            icon={active.icon}
          />

          <aside className="sidebar">
            <h3>Recent analyses</h3>
            <History />
          </aside>
        </div>

        <section className="features-grid" aria-label="All features">
          {FEATURES.filter((f) => f.feature !== activeTab).map((f) => (
            <button
              key={f.feature}
              type="button"
              className="feature-card"
              onClick={() => setActiveTab(f.feature)}
            >
              <span className="feature-card__icon">{f.icon}</span>
              <strong>{f.title}</strong>
              <span>{f.description}</span>
            </button>
          ))}
        </section>
      </main>

      <footer className="footer">
        <p>MERN · React · Express · MongoDB · Hugging Face Inference API</p>
      </footer>
    </div>
  );
}


