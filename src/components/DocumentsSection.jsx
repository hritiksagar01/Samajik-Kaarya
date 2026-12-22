import { useEffect, useState } from 'react';
import {
  Download,
  ExternalLink,
  Eye,
  FileText,
  ShieldCheck,
  X,
} from 'lucide-react';
import './DocumentsSection.css';

function getInitials(name = '') {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0].toUpperCase())
    .join('');
}

export default function DocumentsSection({ branding, documents, leadership }) {
  const [activeDoc, setActiveDoc] = useState(null);

  useEffect(() => {
    if (!activeDoc) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') setActiveDoc(null);
    };
    window.addEventListener('keydown', onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = prev;
    };
  }, [activeDoc]);

  const credentials = [
    { label: 'CIN (MCA Section 8)', value: branding?.cin || 'U88900UP2026NPL252577' },
    { label: 'Section 8 Licence No.', value: branding?.section8Licence || '191883' },
    { label: 'PAN / TAN (Govt. of India)', value: `${branding?.pan || 'AANCG4087B'} • ${branding?.tan || 'ALDG24209D'}` },
    { label: 'Udyam MSME / Form 106 URN', value: `${branding?.udyam || 'UDYAM-UP-66-0048059'} • ${branding?.urn || 'AANCG4087BE20261'}` },
  ];

  return (
    <section id="documents" className="section-spacer" style={{ paddingTop: 28 }}>
      <div className="container">
        <div className="section-header-center">
          <span className="stitch-badge badge-secondary">
            <ShieldCheck size={14} />
            <span>{documents?.badge || 'STATUTORY COMPLIANCE & TRANSPARENCY'}</span>
          </span>
          <h2>{documents?.title || 'Official Registrations & Public Dossier'}</h2>
          <p>{documents?.subtitle}</p>
        </div>

        {/* High-Trust Statutory Credentials Banner */}
        <div className="stitch-card credentials-banner">
          <div className="credentials-grid">
            {credentials.map((cred) => (
              <div key={cred.label} className="credential-item">
                <span className="credential-label">{cred.label}</span>
                <span className="credential-value">{cred.value}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Official PDF Dossier Cards */}
        <div className="docs-grid">
          {(documents?.items || []).map((doc) => (
            <article key={doc.id || doc.title} className="stitch-card stitch-card-hover doc-card">
              <div className="doc-card-top">
                <div className="doc-icon-box">
                  <FileText size={22} />
                </div>
                <span className="doc-ref-date">{doc.date}</span>
              </div>
              <h3>{doc.title}</h3>
              <span className="doc-authority">{doc.authority}</span>
              <div className="doc-reference">{doc.reference}</div>
              <p className="doc-summary">{doc.summary}</p>
              <div className="doc-actions">
                <button
                  type="button"
                  className="btn-secondary doc-btn"
                  onClick={() => setActiveDoc(doc)}
                >
                  <Eye size={15} />
                  <span>Preview PDF</span>
                </button>
                <a
                  href={doc.url}
                  download
                  target="_blank"
                  rel="noreferrer"
                  className="btn-outline-dark doc-btn"
                >
                  <Download size={15} />
                  <span>Download</span>
                </a>
              </div>
            </article>
          ))}
        </div>

        {/* Founding Stewardship / Leadership */}
        {leadership?.members?.length > 0 && (
          <div className="stitch-card leadership-wrap">
            <div className="leadership-head">
              <span className="stitch-badge badge-primary">
                {leadership.badge || 'FOUNDING STEWARDSHIP'}
              </span>
              <h3>{leadership.title || 'Board of Directors & Founding Subscribers'}</h3>
              <p>{leadership.subtitle}</p>
            </div>

            <div className="leadership-grid">
              {leadership.members.map((member) => (
                <div key={member.id || member.name} className="leader-card">
                  {member.imageUrl ? (
                    <img
                      src={member.imageUrl}
                      alt={member.name}
                      className="leader-avatar"
                      loading="lazy"
                    />
                  ) : (
                    <div className="leader-avatar-placeholder">
                      {getInitials(member.name)}
                    </div>
                  )}
                  <h4>{member.name}</h4>
                  <div className="leader-role">{member.role}</div>
                  <div className="leader-meta">
                    {member.din} • {member.location}
                  </div>
                  <p className="leader-bio">{member.bio}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Inline PDF Viewer Modal */}
      {activeDoc && (
        <div
          className="pdf-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={activeDoc.title}
          onClick={() => setActiveDoc(null)}
        >
          <div className="pdf-modal" onClick={(e) => e.stopPropagation()}>
            <div className="pdf-modal-header">
              <div>
                <h3>{activeDoc.title}</h3>
                <p>
                  {activeDoc.authority} • {activeDoc.reference}
                </p>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <a
                  href={activeDoc.url}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-outline-dark"
                  style={{ padding: '9px 14px', fontSize: '0.82rem' }}
                >
                  <ExternalLink size={14} />
                  <span>Open Tab</span>
                </a>
                <a
                  href={activeDoc.url}
                  download
                  className="btn-primary"
                  style={{ padding: '9px 14px', fontSize: '0.82rem' }}
                >
                  <Download size={14} />
                  <span>Download</span>
                </a>
                <button
                  type="button"
                  className="lightbox-close"
                  aria-label="Close document preview"
                  onClick={() => setActiveDoc(null)}
                >
                  <X size={20} />
                </button>
              </div>
            </div>
            <iframe
              src={activeDoc.url}
              title={activeDoc.title}
              className="pdf-modal-frame"
            />
          </div>
        </div>
      )}
    </section>
  );
}
