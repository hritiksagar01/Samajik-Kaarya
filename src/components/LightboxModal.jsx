import { useEffect } from 'react';
import { Download, X } from 'lucide-react';
import './LightboxModal.css';

export default function LightboxModal({ item, onClose }) {
  useEffect(() => {
    if (!item) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = prev;
    };
  }, [item, onClose]);

  if (!item) return null;

  return (
    <div
      className="lightbox-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label={item.title}
      onClick={onClose}
    >
      <div className="lightbox-modal" onClick={(e) => e.stopPropagation()}>
        <div className="lightbox-header">
          <div className="lightbox-title-group">
            <h3>{item.title}</h3>
            <div className="lightbox-subtitle">
              {item.category || 'Official Charter Poster'}
            </div>
          </div>

          <div className="lightbox-actions">
            <a
              href={item.imageUrl}
              download
              target="_blank"
              rel="noreferrer"
              className="lightbox-download"
            >
              <Download size={14} />
              <span>Download</span>
            </a>
            <button
              type="button"
              className="lightbox-close"
              aria-label="Close lightbox"
              onClick={onClose}
            >
              <X size={18} />
            </button>
          </div>
        </div>

        <div className="lightbox-body">
          <img src={item.imageUrl} alt={item.title} />
        </div>

        {item.description && (
          <div className="lightbox-footer">{item.description}</div>
        )}
      </div>
    </div>
  );
}
