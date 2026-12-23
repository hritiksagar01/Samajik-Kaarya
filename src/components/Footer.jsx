import { FileText, Mail, MapPin, Phone, ShieldCheck } from 'lucide-react';
import './Footer.css';

export default function Footer({ branding, office, documents, onOpenContact }) {
  const year = new Date().getFullYear();

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const regItems = [
    { label: 'CIN (Section 8)', value: branding?.cin || 'U88900UP2026NPL252577' },
    { label: 'Sec. 8 Licence', value: branding?.section8Licence || '191883' },
    { label: 'PAN', value: branding?.pan || 'AANCG4087B' },
    { label: 'TAN', value: branding?.tan || 'ALDG24209D' },
    { label: 'Udyam (MSME)', value: branding?.udyam || 'UDYAM-UP-66-0048059' },
    { label: 'Form 106 URN', value: branding?.urn || 'AANCG4087BE20261' },
  ];

  const docLinks = (documents?.items || []).length
    ? documents.items
    : [
        { id: 'doc-coi', title: 'Incorporation Cert.', url: '/docs/certificate-of-incorporation.pdf' },
        { id: 'doc-sec8', title: 'Section 8 Licence', url: '/docs/section-8-licence.pdf' },
        { id: 'doc-form106', title: 'Form 106 Order', url: '/docs/form-106-provisional-registration.pdf' },
        { id: 'doc-udyam', title: 'Udyam MSME', url: '/docs/udyam-msme-certificate.pdf' },
        { id: 'doc-moa', title: 'e-MOA (INC-13)', url: '/docs/emoa-inc-13.pdf' },
        { id: 'doc-aoa', title: 'e-AOA (INC-31)', url: '/docs/eaoa-inc-31.pdf' },
      ];

  return (
    <footer id="contact" className="site-footer">
      <div className="container">
        <div className="footer-5col">
          {/* Col 1: Brand + Contact */}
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
                <button
                  type="button"
                  onClick={() => onOpenContact('Community Welfare & Outreach')}
                >
                  Welfare Programmes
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
                <button type="button" onClick={() => scrollTo('compliance')}>
                  Legal & Compliance
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onOpenContact()}>
                  Office Hours
                </button>
              </li>
            </ul>
          </div>

          {/* Col 4: Official Filings */}
          <div className="footer-col">
            <h4>Official Filings</h4>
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

        {/* Sleek Statutory & Legal Disclosures Bar (Major-NGO Footer Style) */}
        <div id="compliance" className="footer-compliance-bar">
          <div className="footer-compliance-head">
            <span className="footer-compliance-title">
              <ShieldCheck size={15} />
              <span>Statutory Registrations & Public Disclosures</span>
            </span>
            <span className="footer-compliance-note">
              Registered under Companies Act, 2013 • Inc. {branding?.incorporationDate || '14 September 2026'}
            </span>
          </div>

          <div className="footer-reg-grid">
            {regItems.map((item) => (
              <div key={item.label} className="footer-reg-item">
                <span className="footer-reg-label">{item.label}</span>
                <span className="footer-reg-val" title={item.value}>
                  {item.value}
                </span>
              </div>
            ))}
          </div>

          <div className="footer-docs-row">
            <span className="footer-docs-label">Public PDFs:</span>
            {docLinks.map((doc) => (
              <a
                key={doc.id || doc.title}
                href={doc.url}
                target="_blank"
                rel="noreferrer"
                className="footer-doc-chip"
              >
                <FileText size={12} />
                <span>{doc.title}</span>
              </a>
            ))}
          </div>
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
