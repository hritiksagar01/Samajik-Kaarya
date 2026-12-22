import { Mail, MapPin, Phone, ShieldCheck } from 'lucide-react';
import './Footer.css';

export default function Footer({ branding, office, onOpenContact }) {
  const year = new Date().getFullYear();

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <footer id="contact" className="site-footer">
      <div className="container">
        <div className="footer-5col">
          {/* Col 1: Brand + Contact + Reg No */}
          <div className="footer-brand-col">
            <div className="footer-brand-row">
              <img
                src={branding?.logoUrl || '/images/logo.jpeg'}
                alt={`${branding?.orgName || 'Foundation'} logo`}
                className="footer-logo-img"
              />
              <div>
                <div className="footer-brand-name">
                  {branding?.orgName || 'Gaurishankar Jankalyan Foundation'}
                </div>
                <div className="footer-brand-sub">Section 8 Non-Profit Company</div>
              </div>
            </div>

            <div className="footer-contact-line">
              <MapPin size={16} style={{ color: '#d3af45', flexShrink: 0, marginTop: 3 }} />
              <span>{office?.address}</span>
            </div>

            {office?.phone && (
              <div className="footer-contact-line">
                <Phone size={15} style={{ color: '#d3af45', flexShrink: 0, marginTop: 3 }} />
                <a href={`tel:${office.phone.replace(/\s+/g, '')}`} className="footer-gold-val">
                  {office.phone}
                </a>
              </div>
            )}

            <div className="footer-contact-line">
              <Mail size={15} style={{ color: '#d3af45', flexShrink: 0, marginTop: 3 }} />
              <a href={`mailto:${office?.email}`} className="footer-gold-val">
                {office?.email}
              </a>
            </div>

            <div className="footer-contact-line" style={{ marginTop: 12 }}>
              <ShieldCheck size={15} style={{ color: '#d3af45', flexShrink: 0, marginTop: 3 }} />
              <span>
                Reg. No. (CIN):{' '}
                <strong className="footer-gold-val">
                  {branding?.cin || 'U88900UP2026NPL252577'}
                </strong>
              </span>
            </div>
          </div>

          {/* Col 2: Our Work */}
          <div className="footer-col">
            <h4>Our Work</h4>
            <ul className="footer-links-list">
              <li>
                <button type="button" onClick={() => scrollTo('work')}>
                  What We Do
                </button>
              </li>
              <li>
                <button type="button" onClick={() => scrollTo('purpose')}>
                  Vision & Mission
                </button>
              </li>
              <li>
                <button type="button" onClick={() => scrollTo('framework')}>
                  Welfare Framework
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenContact('Human Rights Violation / Grievance')}
                >
                  Grievance Desk
                </button>
              </li>
            </ul>
          </div>

          {/* Col 3: About Us */}
          <div className="footer-col">
            <h4>About Us</h4>
            <ul className="footer-links-list">
              <li>
                <button type="button" onClick={() => scrollTo('purpose')}>
                  Our Impact
                </button>
              </li>
              <li>
                <button type="button" onClick={() => scrollTo('leadership')}>
                  Founders & Directors
                </button>
              </li>
              <li>
                <button type="button" onClick={() => scrollTo('documents')}>
                  Statutory Profile
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onOpenContact()}>
                  Office Hours
                </button>
              </li>
            </ul>
          </div>

          {/* Col 4: Resources */}
          <div className="footer-col">
            <h4>Resources</h4>
            <ul className="footer-links-list">
              <li>
                <a href="/docs/certificate-of-incorporation.pdf" target="_blank" rel="noreferrer">
                  Incorporation Certificate
                </a>
              </li>
              <li>
                <a href="/docs/section-8-licence.pdf" target="_blank" rel="noreferrer">
                  Section 8 Licence
                </a>
              </li>
              <li>
                <a href="/docs/form-106-provisional-registration.pdf" target="_blank" rel="noreferrer">
                  Form 106 Order
                </a>
              </li>
              <li>
                <a href="/docs/udyam-msme-certificate.pdf" target="_blank" rel="noreferrer">
                  Udyam MSME Cert.
                </a>
              </li>
              <li>
                <a href="/docs/emoa-inc-13.pdf" target="_blank" rel="noreferrer">
                  e-MOA (INC-13)
                </a>
              </li>
            </ul>
          </div>

          {/* Col 5: Get Involved */}
          <div className="footer-col">
            <h4>Get Involved</h4>
            <ul className="footer-links-list">
              <li>
                <button
                  type="button"
                  onClick={() => onOpenContact('Volunteer / Join Foundation')}
                >
                  Join Our Team
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenContact('Community Welfare & Outreach')}
                >
                  Partner With Us
                </button>
              </li>
              <li>
                <button type="button" onClick={() => scrollTo('join-us')}>
                  Support Our Cause
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onOpenContact()}>
                  Contact Desk
                </button>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-mid-strip">
          Section 8 Licence:{' '}
          <span className="footer-gold-val">
            #{branding?.section8Licence || '191883'}
          </span>{' '}
          • Udyam MSME:{' '}
          <span className="footer-gold-val" style={{ whiteSpace: 'nowrap' }}>
            {branding?.udyam || 'UDYAM-UP-66-0048059'}
          </span>{' '}
          • Form 106 URN:{' '}
          <span className="footer-gold-val" style={{ whiteSpace: 'nowrap' }}>
            {branding?.urn || 'AANCG4087BE20261'}
          </span>
        </div>

        <div className="footer-bottom-bar">
          <span>
            © {year} {branding?.orgName || 'Gaurishankar Jankalyan Foundation'}. All
            Rights Reserved.
          </span>
          <button
            type="button"
            className="footer-pill-btn"
            onClick={() => onOpenContact()}
          >
            <Mail size={14} />
            <span>Inquiry & Grievance Desk</span>
          </button>
        </div>
      </div>
    </footer>
  );
}
