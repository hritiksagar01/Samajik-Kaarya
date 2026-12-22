import { useEffect } from 'react';
import { Download, X } from 'lucide-react';
import './LightboxModal.css';

export default function LightboxModal({ item, onClose }) {
  useEffect(() => {
    if (!item) return undefined;
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKey);
      document.body.style.overflow = prevOverflow;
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
            <span className="stitch-badge badge-primary">
              {item.category || 'Official Visual'}
            </span>
            <h3>{item.title}</h3>
          </div>

          <div className="lightbox-actions">
            <a
              href={item.imageUrl}
              download
              target="_blank"
              rel="noreferrer"
              className="btn-outline-dark lightbox-download"
            >
              <Download size={15} />
              <span>Download</span>
            </a>
            <button
              type="button"
              className="lightbox-close"
              aria-label="Close preview"
              onClick={onClose}
            >
              <X size={20} />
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
