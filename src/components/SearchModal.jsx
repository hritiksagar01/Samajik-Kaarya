import { useEffect, useMemo, useState } from 'react';
import { ArrowRight, Search, X } from 'lucide-react';
import './SearchModal.css';

export default function SearchModal({ open, content, onClose, onNavigate }) {
  const [query, setQuery] = useState('');

  useEffect(() => {
    if (!open) return undefined;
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
  }, [open, onClose]);

  const index = useMemo(() => {
    const items = [
      { title: 'Vision & Mission', meta: 'Foundation Purpose', target: 'purpose' },
      { title: 'Who We Are / What We Do', meta: 'Action Pillars', target: 'work' },
      { title: 'Founders & Directors', meta: 'Leadership Team', target: 'leadership' },
      { title: 'Core Values & Welfare Framework', meta: 'Constitutional Charter', target: 'framework' },
      { title: 'Official Registrations & PDF Dossier', meta: 'Statutory Compliance', target: 'documents' },
      { title: 'Registered Office (Bhadohi, UP)', meta: 'Contact Details', target: 'contact' },
    ];
    (content?.documents?.items || []).forEach((doc) => {
      items.push({
        title: doc.title,
        meta: `${doc.reference} • Official PDF`,
        target: 'documents',
      });
    });
    (content?.pillars || []).forEach((p) => {
      items.push({
        title: p.title,
        meta: p.description,
        target: 'framework',
      });
    });
    return items;
  }, [content]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) {
      return [
        { title: 'Certificate of Incorporation', meta: 'CIN: U88900UP2026NPL252577', target: 'documents' },
        { title: 'Section 8 Licence & Form 106', meta: 'Statutory Approvals', target: 'documents' },
        { title: 'Welfare Core Framework', meta: 'Posters & 5 Core Values', target: 'framework' },
        { title: 'Founders & Directors', meta: 'Board Stewardship', target: 'leadership' },
      ];
    }
    return index
      .filter(
        (item) =>
          item.title.toLowerCase().includes(q) ||
          item.meta.toLowerCase().includes(q)
      )
      .slice(0, 6);
  }, [query, index]);

  if (!open) return null;

  const handleSelect = (target) => {
    onClose();
    onNavigate(target);
  };

  return (
    <div
      className="search-modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label="Knowledge Discovery Search"
      onClick={onClose}
    >
      <div className="search-modal-card" onClick={(e) => e.stopPropagation()}>
        <div className="search-modal-head">
          <span className="section-pill">KNOWLEDGE DISCOVERY</span>
          <button
            type="button"
            className="search-modal-close"
            aria-label="Close search"
            onClick={onClose}
          >
            <X size={18} />
          </button>
        </div>

        <h2>Find what you are looking for...</h2>

        <form
          className="search-form-box"
          onSubmit={(e) => {
            e.preventDefault();
            if (results[0]) handleSelect(results[0].target);
          }}
        >
          <div className="search-input-wrap">
            <Search size={18} className="search-input-icon" />
            <input
              id="foundation-search-input"
              name="search"
              type="search"
              autoFocus
              className="stitch-input"
              placeholder="Search CIN, Section 8, Udyam, docs..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>
          <button type="submit" className="btn-secondary" style={{ width: '100%' }}>
            SEARCH
          </button>
        </form>

        <div className="search-results-label">
          {query.trim() ? `SEARCH RESULTS (${results.length})` : 'POPULAR RESOURCES:'}
        </div>

        {results.length === 0 ? (
          <p style={{ fontSize: 14, color: 'var(--text-muted)' }}>
            No matching resources found for “{query}”.
          </p>
        ) : (
          <div className="search-popular-grid">
            {results.map((item) => (
              <button
                key={`${item.title}-${item.target}`}
                type="button"
                className="search-result-card"
                onClick={() => handleSelect(item.target)}
              >
                <div>
                  <strong>{item.title}</strong>
                  <span>{item.meta}</span>
                </div>
                <ArrowRight size={16} style={{ color: 'var(--color-terracotta)', flexShrink: 0 }} />
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
