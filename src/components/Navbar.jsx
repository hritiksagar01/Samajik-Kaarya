import { useEffect, useState } from 'react';
import { Heart, Menu, X } from 'lucide-react';
import './Navbar.css';

const NAV_ITEMS = [
  { id: 'hero', label: 'Home' },
  { id: 'purpose', label: 'Our Purpose' },
  { id: 'gallery', label: 'Gallery & Infographics' },
  { id: 'documents', label: 'More Info & Docs' },
  { id: 'office', label: 'Verified Office' },
];

export default function Navbar({ branding }) {
  const [activeId, setActiveId] = useState('hero');
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrollPos = window.scrollY + 140;
      let current = 'hero';
      for (const item of NAV_ITEMS) {
        const el = document.getElementById(item.id);
        if (el && el.offsetTop <= scrollPos) {
          current = item.id;
        }
      }
      setActiveId(current);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (e, id) => {
    e.preventDefault();
    setMenuOpen(false);
    setActiveId(id);
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header className="navbar-wrap">
      <div className="container-wide">
        <nav className="navbar-pill" aria-label="Primary Navigation">
          <a
            href="#hero"
            className="navbar-brand"
            onClick={(e) => handleNavClick(e, 'hero')}
          >
            <img
              src={branding?.logoUrl || '/images/logo.jpeg'}
              alt={`${branding?.orgName || 'Foundation'} logo`}
              className="navbar-logo"
            />
            <div className="navbar-brand-text">
              <span className="navbar-org-name">
                {branding?.orgName || 'Gaurishankar Jankalyan Foundation'}
              </span>
              <span className="navbar-tagline">
                {branding?.tagline || 'Section 8 Non-Profit Foundation • India'}
              </span>
            </div>
          </a>

          <div className="navbar-links">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => handleNavClick(e, item.id)}
                className={`navbar-link ${activeId === item.id ? 'active' : ''}`}
              >
                {item.label}
              </a>
            ))}
          </div>

          <div className="navbar-actions">
            <a
              href="#office"
              onClick={(e) => handleNavClick(e, 'office')}
              className="btn-primary navbar-cta"
            >
              <Heart size={16} />
              <span>{branding?.ctaLabel || 'Support / Contact'}</span>
            </a>
            <button
              type="button"
              className="navbar-toggle"
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((prev) => !prev)}
            >
              {menuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </nav>

        {menuOpen && (
          <div className="stitch-card navbar-mobile-menu">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => handleNavClick(e, item.id)}
                className={`navbar-mobile-link ${activeId === item.id ? 'active' : ''}`}
              >
                {item.label}
              </a>
            ))}
            <a
              href="#office"
              onClick={(e) => handleNavClick(e, 'office')}
              className="btn-primary"
              style={{ marginTop: 8, width: '100%' }}
            >
              <Heart size={16} />
              <span>{branding?.ctaLabel || 'Support / Contact'}</span>
            </a>
          </div>
        )}
      </div>
    </header>
  );
}
