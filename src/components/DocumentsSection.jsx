import { useEffect, useState } from 'react';
import { Download, ExternalLink, Eye, FileText, X } from 'lucide-react';
import './DocumentsSection.css';

export default function DocumentsSection({ branding, documents }) {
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
    {
      label: 'PAN / TAN (Govt. of India)',
      value: `${branding?.pan || 'AANCG4087B'} • ${branding?.tan || 'ALDG24209D'}`,
    },
    {
      label: 'Udyam MSME / Form 106 URN',
      value: `${branding?.udyam || 'UDYAM-UP-66-0048059'} • ${branding?.urn || 'AANCG4087BE20261'}`,
    },
  ];

  return (
    <section id="documents" className="documents-section">
      <div className="container">
        <div className="documents-head">
          <span className="section-pill section-pill-navy">MORE INFO & OFFICIAL DOCS</span>
          <h2>{documents?.title || 'Official Registrations & Public Dossier'}</h2>
          <p>{documents?.subtitle}</p>
        </div>

        <div className="credentials-strip">
          <div className="credentials-strip-grid">
            {credentials.map((cred) => (
              <div key={cred.label} className="cred-box">
                <span className="cred-label">{cred.label}</span>
                <span className="cred-value">{cred.value}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="docs-grid">
          {(documents?.items || []).map((doc) => (
            <article key={doc.id || doc.title} className="doc-card">
              <div className="doc-card-top">
                <div className="doc-icon-box">
                  <FileText size={20} />
                </div>
                <span className="doc-date-pill">{doc.date}</span>
              </div>
              <h3>{doc.title}</h3>
              <span className="doc-authority">{doc.authority}</span>
              <div className="doc-ref">{doc.reference}</div>
              <p className="doc-summary">{doc.summary}</p>
              <div className="doc-actions">
                <button
                  type="button"
                  className="btn-secondary doc-action-btn"
                  onClick={() => setActiveDoc(doc)}
                >
                  <Eye size={14} />
                  <span>Preview PDF</span>
                </button>
                <a
                  href={doc.url}
                  download
                  target="_blank"
                  rel="noreferrer"
                  className="btn-outline-dark doc-action-btn"
                >
                  <Download size={14} />
                  <span>Download</span>
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>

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
                  className="btn-outline"
                  style={{ padding: '8px 14px', fontSize: 12.5, borderWidth: 1 }}
                >
                  <ExternalLink size={14} />
                  <span>Open Tab</span>
                </a>
                <a
                  href={activeDoc.url}
                  download
                  className="btn-gold"
                  style={{ padding: '8px 14px', fontSize: 12.5 }}
                >
                  <Download size={14} />
                  <span>Download</span>
                </a>
                <button
                  type="button"
                  className="contact-close-pill"
                  onClick={() => setActiveDoc(null)}
                  aria-label="Close PDF preview"
                >
                  <X size={15} />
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
