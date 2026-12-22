import { ArrowRight, CheckCircle2, ShieldCheck } from 'lucide-react';
import './PurposeSection.css';

export default function PurposeSection({ purpose }) {
  const scrollToGallery = () => {
    const el = document.getElementById('gallery');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section id="purpose" className="section-spacer">
      <div className="container">
        <div className="purpose-grid">
          <div className="purpose-media">
            <div className="purpose-image-frame">
              <img
                src={purpose?.imageUrl || '/images/purpose-photo.jpg'}
                alt="Community counselling and welfare discussion"
                loading="lazy"
              />
            </div>

            <div className="purpose-floating-badge">
              <div className="purpose-badge-icon">
                <ShieldCheck size={20} />
              </div>
              <div>
                <div className="purpose-badge-title">
                  {purpose?.badgeTitle || 'Verified & Transparent'}
                </div>
                <div className="purpose-badge-desc">
                  {purpose?.badgeSubtitle ||
                    'Section 8 Non-Profit Company • Audited Annual Accounts'}
                </div>
              </div>
            </div>
          </div>

          <div className="purpose-content">
            <span className="stitch-badge badge-primary">
              {purpose?.badge || 'OUR PURPOSE'}
            </span>
            <h2>{purpose?.title || 'Driven by Compassion, Guided by Integrity.'}</h2>
            <p className="purpose-description">{purpose?.description}</p>

            <ul className="purpose-checklist">
              {(purpose?.points || []).map((point, idx) => (
                <li key={idx}>
                  <CheckCircle2 size={19} className="purpose-check-icon" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>

            <button type="button" className="btn-secondary" onClick={scrollToGallery}>
              <span>{purpose?.ctaLabel || 'Explore Our Gallery & Charter'}</span>
              <ArrowRight size={17} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
