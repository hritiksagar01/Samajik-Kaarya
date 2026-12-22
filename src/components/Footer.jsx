import { ArrowUp, Mail, MapPin, Phone, ShieldCheck } from 'lucide-react';
import './Footer.css';

export default function Footer({ branding, office, footer }) {
  const year = new Date().getFullYear();

  const handleScroll = (e, id) => {
    e.preventDefault();
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          {/* Column 1: Brand */}
          <div>
            <div className="footer-brand">
              <img
                src={branding?.logoUrl || '/images/logo.jpeg'}
                alt={`${branding?.orgName || 'Foundation'} logo`}
                className="footer-logo"
              />
              <div>
                <div className="footer-org-name">
                  {branding?.orgName || 'Gaurishankar Jankalyan Foundation'}
                </div>
                <div style={{ fontSize: '0.76rem', color: 'rgba(255,255,255,0.58)' }}>
                  CIN: {branding?.cin || 'U88900UP2026NPL252577'}
                </div>
              </div>
            </div>
            <p className="footer-motto">
              {branding?.motto ||
                'Serving Humanity with Dignity, Compassion & Transparency.'}
            </p>
            <span className="footer-verified-badge">
              <ShieldCheck size={14} />
              <span>Section 8 Licence #{branding?.section8Licence || '191883'}</span>
            </span>
          </div>

          {/* Column 2: Navigation */}
          <div className="footer-col">
            <h4>Navigation</h4>
            <ul className="footer-list">
              <li>
                <a href="#hero" onClick={(e) => handleScroll(e, 'hero')}>
                  Home
                </a>
              </li>
              <li>
                <a href="#purpose" onClick={(e) => handleScroll(e, 'purpose')}>
                  Our Purpose
                </a>
              </li>
              <li>
                <a href="#gallery" onClick={(e) => handleScroll(e, 'gallery')}>
                  Gallery & Infographics
                </a>
              </li>
              <li>
                <a href="#documents" onClick={(e) => handleScroll(e, 'documents')}>
                  More Info & Docs
                </a>
              </li>
              <li>
                <a href="#office" onClick={(e) => handleScroll(e, 'office')}>
                  Verified Office
                </a>
              </li>
            </ul>
          </div>

          {/* Column 3: Core Focus Areas */}
          <div className="footer-col">
            <h4>Core Focus Areas</h4>
            <ul className="footer-list">
              {(footer?.focusAreas || []).map((area) => (
                <li key={area}>{area}</li>
              ))}
            </ul>
          </div>

          {/* Column 4: Registered Office */}
          <div className="footer-col">
            <h4>Registered Office</h4>
            <div className="footer-contact-item">
              <MapPin size={17} className="footer-contact-icon" />
              <span>{office?.address}</span>
            </div>
            <div className="footer-contact-item">
              <Mail size={17} className="footer-contact-icon" />
              <a href={`mailto:${office?.email}`}>{office?.email}</a>
            </div>
            {office?.phone && (
              <div className="footer-contact-item">
                <Phone size={17} className="footer-contact-icon" />
                <a href={`tel:${office.phone.replace(/\s+/g, '')}`}>{office.phone}</a>
              </div>
            )}
          </div>
        </div>

        <div className="footer-bottom">
          <span>
            © {year} {branding?.orgName || 'Gaurishankar Jankalyan Foundation'}. All
            rights reserved.
          </span>
          <span>
            {footer?.tagline ||
              'Registered Section 8 Non-Profit Company • Whole of India Mandate'}
          </span>
          <button
            type="button"
            className="scroll-top-btn"
            aria-label="Scroll to top"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          >
            <ArrowUp size={18} />
          </button>
        </div>
      </div>
    </footer>
  );
}
