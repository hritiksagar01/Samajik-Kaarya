import { Mail, MapPin, Phone } from 'lucide-react';
import './Footer.css';

export default function Footer({ branding, office, documents, onOpenContact }) {
  const year = new Date().getFullYear();

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const docLinks = (documents?.items || []).length
    ? documents.items
    : [
        { id: 'doc-coi', title: 'Incorporation Certificate', url: '/docs/certificate-of-incorporation.pdf' },
        { id: 'doc-sec8', title: 'Section 8 Licence', url: '/docs/section-8-licence.pdf' },
        { id: 'doc-form106', title: 'Form 106 Order', url: '/docs/form-106-provisional-registration.pdf' },
        { id: 'doc-udyam', title: 'Udyam MSME Certificate', url: '/docs/udyam-msme-certificate.pdf' },
        { id: 'doc-moa', title: 'e-MOA (INC-13)', url: '/docs/emoa-inc-13.pdf' },
        { id: 'doc-aoa', title: 'e-AOA (INC-31)', url: '/docs/eaoa-inc-31.pdf' },
      ];

  const legalParts = [
    `CIN ${branding?.cin || 'U88900UP2026NPL252577'}`,
    `Sec. 8 Licence ${branding?.section8Licence || '191883'}`,
    `PAN ${branding?.pan || 'AANCG4087B'}`,
    `TAN ${branding?.tan || 'ALDG24209D'}`,
    `Udyam ${branding?.udyam || 'UDYAM-UP-66-0048059'}`,
    `Form 106 URN ${branding?.urn || 'AANCG4087BE20261'}`,
  ];

  return (
    <footer id="contact" className="site-footer">
      <div className="container">
        <div className="footer-minimal-grid">
          {/* Col 1: Brand */}
          <div>
            <img
              src={branding?.logoUrl || '/images/logo.jpeg'}
              alt={`${branding?.orgName || 'Foundation'} logo`}
              className="footer-brand-logo"
            />
            <div className="footer-brand-title">
              {branding?.orgName || 'Gaurishankar Jankalyan Foundation'}
            </div>
            <div className="footer-brand-sub">Section 8 Non-Profit Company</div>
            <p className="footer-brand-desc">
              A not-for-profit Section 8 Company (Companies Act, 2013) working for
              inclusive social welfare, education, women’s empowerment, senior care,
              and citizen support across India.
            </p>
          </div>

          {/* Col 2: Quick Links */}
          <div className="footer-col">
            <h4>Quick Links</h4>
            <ul className="footer-links-list">
              <li>
                <button type="button" onClick={() => scrollTo('purpose')}>
                  About us
                </button>
              </li>
              <li>
                <button type="button" onClick={() => scrollTo('work')}>
                  Our work
                </button>
              </li>
              <li>
                <button type="button" onClick={() => scrollTo('leadership')}>
                  Leadership
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenContact('Volunteer / Join Foundation')}
                >
                  Get involved
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onOpenContact()}>
                  Contact
                </button>
              </li>
            </ul>
          </div>

          {/* Col 3: Certificates & Filings */}
          <div className="footer-col">
            <h4>Certificates</h4>
            <ul className="footer-links-list">
              {docLinks.map((doc) => (
                <li key={doc.id || doc.title}>
                  <a href={doc.url} target="_blank" rel="noreferrer">
                    {doc.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4: Contact */}
          <div className="footer-col">
            <h4>Contact</h4>
            <div className="footer-contact-row">
              <MapPin size={16} className="footer-contact-icon" />
              <span>{office?.address}</span>
            </div>
            {office?.phone && (
              <div className="footer-contact-row">
                <Phone size={15} className="footer-contact-icon" />
                <a href={`tel:${office.phone.replace(/\s+/g, '')}`}>{office.phone}</a>
              </div>
            )}
            <div className="footer-contact-row">
              <Mail size={15} className="footer-contact-icon" />
              <a href={`mailto:${office?.email}`}>{office?.email}</a>
            </div>
          </div>
        </div>

        <div id="compliance" className="footer-legal-section">
          <div className="footer-reg-line">{legalParts.join(' · ')}</div>
          <div className="footer-copy-line">
            © {year} {branding?.orgName || 'Gaurishankar Jankalyan Foundation'}. All
            rights reserved.
          </div>
        </div>
      </div>
    </footer>
  );
}
