import { ArrowRight, HeartHandshake, ShieldCheck } from 'lucide-react';
import './Hero.css';

export default function Hero({ hero, stats }) {
  const titleLines = (hero?.title || '').split('\n');

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <>
      <section id="hero" className="hero-section">
        <img
          src={hero?.imageUrl || '/images/hero-community.jpg'}
          alt="Community outreach and social welfare in India"
          className="hero-bg-image"
        />
        <div className="hero-overlay" />

        <div className="container hero-inner">
          <div className="hero-content fade-in">
            <span className="stitch-badge badge-glass">
              <ShieldCheck size={14} />
              <span>{hero?.badge || 'MCA Section 8 Licensed'}</span>
            </span>

            <h1 className="hero-title">
              {titleLines.map((line, i) => (
                <span key={i}>
                  {line}
                  {i < titleLines.length - 1 && <br />}
                </span>
              ))}
            </h1>

            <p className="hero-subtitle">{hero?.subtitle}</p>

            <div className="hero-ctas">
              <button
                type="button"
                className="btn-primary"
                onClick={() => scrollTo('office')}
              >
                <HeartHandshake size={18} />
                <span>{hero?.primaryCta || 'Support Our Mission'}</span>
              </button>
              <button
                type="button"
                className="btn-outline"
                onClick={() => scrollTo('purpose')}
              >
                <span>{hero?.secondaryCta || 'Our Purpose & Charter'}</span>
                <ArrowRight size={17} />
              </button>
            </div>

            <div className="hero-indicators" aria-hidden="true">
              <span className="hero-dash" />
              <span className="hero-dot" />
              <span className="hero-dot" />
            </div>
          </div>
        </div>
      </section>

      <div className="container metrics-wrap">
        <div className="stitch-card metrics-card">
          {(stats || []).slice(0, 4).map((stat) => (
            <div key={stat.id || stat.label} className="metric-item">
              <div className="metric-value">{stat.value}</div>
              <div className="metric-label">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
