import { Compass, Eye, FileText } from 'lucide-react';
import './ImpactSection.css';

export default function ImpactSection({ branding, purpose, onOpenDossier }) {
  return (
    <section id="purpose" className="impact-section">
      <div className="container">
        <div className="impact-top-grid">
          <div className="impact-text">
            <span className="section-pill">OUR IMPACT</span>
            <h2>Strengthening Communities, Serving Humanity With Integrity</h2>
            <p>
              {purpose?.description ||
                'Incorporated under Section 8 of the Companies Act, 2013 on 14 September 2026, Gaurishankar Jankalyan Foundation applies 100% of its income and property strictly towards charitable and public welfare objectives—with zero dividend distribution to members.'}
            </p>
          </div>

          <button
            type="button"
            className="spotlight-card"
            onClick={onOpenDossier}
            aria-label="Preview official registration dossier"
          >
            <img
              src={purpose?.imageUrl || '/images/purpose-photo.jpg'}
              alt="Gaurishankar Jankalyan Foundation community outreach"
              loading="lazy"
            />
            <div className="spotlight-center-btn">
              <FileText size={26} />
            </div>
            <div className="spotlight-overlay" style={{ textAlign: 'left' }}>
              <span className="spotlight-caption-tag">OFFICIAL STATUTORY DOSSIER</span>
              <div className="spotlight-caption-title">
                {branding?.orgName || 'Gaurishankar Jankalyan Foundation'} — Licence #
                {branding?.section8Licence || '191883'}
              </div>
            </div>
          </button>
        </div>

        <div className="vm-grid">
          <article className="vm-card vm-card-vision">
            <div className="vm-icon-box">
              <Eye size={24} />
            </div>
            <h3>OUR VISION</h3>
            <p>
              An inclusive, compassionate, and self-reliant India where every child,
              woman, senior citizen, person with disability, and underserved family
              lives with dignity, security, and equal opportunity—without discrimination
              of caste, creed, gender, religion, region, or economic status.
            </p>
          </article>

          <article className="vm-card vm-card-mission">
            <div className="vm-icon-box">
              <Compass size={24} />
            </div>
            <h3>OUR MISSION</h3>
            <p>
              To operate community help centres, social counselling, education drives,
              women’s skill & livelihood programmes, health & nutrition camps, and
              emergency relief across India—governed transparently under our registered
              e-MOA (INC-13) and audited annually.
            </p>
          </article>
        </div>
      </div>
    </section>
  );
}
