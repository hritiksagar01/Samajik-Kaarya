import { useEffect, useRef, useState } from 'react';
import { ChevronDown, Mail, Menu, Search, X } from 'lucide-react';
import './Navbar.css';

export default function Navbar({
  branding,
  documents,
  onOpenContact,
  onOpenSearch,
}) {
  const [openMenu, setOpenMenu] = useState(null);
  const [drawerOpen, setDrawerOpen] = useState(false);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') {
        if (drawerOpen) closeDrawer();
        setOpenMenu(null);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  useEffect(() => {
    document.body.style.overflow = drawerOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [drawerOpen]);

  const hamburgerRef = useRef(null);

  const closeDrawer = () => {
    setDrawerOpen(false);
    window.setTimeout(() => hamburgerRef.current?.focus(), 20);
  };

  const scrollTo = (id) => {
    setOpenMenu(null);
    setDrawerOpen(false);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const navGroups = [
    {
      key: 'work',
      label: 'Our Work',
      items: [
        { label: 'What We Do', action: () => scrollTo('work') },
        { label: 'Vision & Mission', action: () => scrollTo('purpose') },
        { label: 'Citizen Grievance Desk', action: () => {
          setOpenMenu(null);
          setDrawerOpen(false);
          onOpenContact('Human Rights Violation / Grievance');
        } },
      ],
    },
    {
      key: 'about',
      label: 'About Us',
      items: [
        { label: 'Our Impact & Spotlight', action: () => scrollTo('purpose') },
        { label: 'Who We Are', action: () => scrollTo('work') },
        { label: 'Founders & Directors', action: () => scrollTo('leadership') },
        { label: 'Registered Office (Bhadohi)', action: () => scrollTo('contact') },
      ],
    },
    {
      key: 'involve',
      label: 'Get Involved',
      items: [
        {
          label: 'Join Our Team',
          action: () => {
            setOpenMenu(null);
            setDrawerOpen(false);
            onOpenContact('Volunteer / Join Foundation');
          },
        },
        {
          label: 'Community Partnerships',
          action: () => {
            setOpenMenu(null);
            setDrawerOpen(false);
            onOpenContact('Community Welfare & Outreach');
          },
        },
        { label: 'Come Join Us Banner', action: () => scrollTo('join-us') },
      ],
    },
    {
      key: 'resources',
      label: 'Resources',
      items: (documents?.items || [
        { title: 'Certificate of Incorporation', url: '/docs/certificate-of-incorporation.pdf' },
        { title: 'Section 8 Licence', url: '/docs/section-8-licence.pdf' },
        { title: 'Form 106 Order', url: '/docs/form-106-provisional-registration.pdf' },
        { title: 'Udyam MSME Certificate', url: '/docs/udyam-msme-certificate.pdf' },
        { title: 'e-MOA (INC-13)', url: '/docs/emoa-inc-13.pdf' },
      ]).map((doc) => ({
        label: doc.title,
        action: () => {
          setOpenMenu(null);
          setDrawerOpen(false);
          window.open(doc.url, '_blank', 'noopener,noreferrer');
        },
      })),
    },
  ];

  const brandName = branding?.orgName || 'Gaurishankar Jankalyan Foundation';
  const primaryTitle = brandName.replace(/\s+Foundation$/i, '') || 'Gaurishankar Jankalyan';

  return (
    <header className="site-header">
      <div className="header-container">
        <a
          href="#hero"
          className="header-brand"
          onClick={(e) => {
            e.preventDefault();
            scrollTo('hero');
          }}
        >
          <img
            src={branding?.logoUrl || '/images/logo.jpeg'}
            alt={`${brandName} logo`}
            className="header-logo"
          />
          <div className="header-brand-text">
            <span className="header-title">{primaryTitle}</span>
            <span className="header-subtitle">FOUNDATION</span>
          </div>
        </a>

        <nav className="header-nav" aria-label="Primary Navigation">
          {navGroups.map((group) => (
            <div
              key={group.key}
              className={`nav-dropdown ${openMenu === group.key ? 'open' : ''}`}
              onMouseEnter={() => setOpenMenu(group.key)}
              onMouseLeave={() => setOpenMenu(null)}
            >
              <button
                type="button"
                className="nav-trigger"
                aria-expanded={openMenu === group.key}
                onClick={() =>
                  setOpenMenu((prev) => (prev === group.key ? null : group.key))
                }
              >
                <span>{group.label}</span>
                <ChevronDown size={15} className="nav-chevron" />
              </button>

              {openMenu === group.key && (
                <div className="dropdown-panel">
                  <div className="dropdown-menu">
                    {group.items.map((item) => (
                      <button
                        key={item.label}
                        type="button"
                        className="dropdown-item"
                        onClick={item.action}
                      >
                        <span>{item.label}</span>
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ))}
        </nav>

        <div className="header-actions">
          <button
            type="button"
            className="header-contact-btn"
            aria-label="Contact Us"
            onClick={() => onOpenContact()}
          >
            <Mail size={16} />
            <span className="header-contact-label">Contact Us</span>
          </button>

          <button
            type="button"
            className="header-search-btn"
            aria-label="Search Foundation Portal"
            onClick={onOpenSearch}
          >
            <Search size={18} />
          </button>

          <button
            ref={hamburgerRef}
            type="button"
            className="header-hamburger"
            aria-label="Open navigation menu"
            aria-expanded={drawerOpen}
            onClick={() => setDrawerOpen(true)}
          >
            <Menu size={20} />
          </button>
        </div>
      </div>

      {/* Properly hidden Mobile Drawer */}
      <div
        className={`mobile-drawer-backdrop ${drawerOpen ? 'open' : ''}`}
        onClick={closeDrawer}
      />
      <aside
        className={`mobile-drawer ${drawerOpen ? 'open' : ''}`}
        aria-hidden={!drawerOpen}
      >
        <div className="mobile-drawer-head">
          <strong>Navigation</strong>
          <button
            type="button"
            className="mobile-drawer-close"
            aria-label="Close navigation menu"
            onClick={closeDrawer}
          >
            <X size={18} />
          </button>
        </div>

        <div className="mobile-drawer-body">
          {navGroups.map((group) => (
            <div key={group.key} className="mobile-nav-group">
              <h4>{group.label}</h4>
              {group.items.map((item) => (
                <button
                  key={item.label}
                  type="button"
                  className="mobile-nav-link"
                  onClick={item.action}
                >
                  {item.label}
                </button>
              ))}
            </div>
          ))}
        </div>

        <div className="mobile-drawer-foot">
          <button
            type="button"
            className="btn-primary"
            style={{ width: '100%' }}
            onClick={() => {
              setDrawerOpen(false);
              onOpenContact();
            }}
          >
            <Mail size={16} />
            <span>Contact & Inquiry Desk</span>
          </button>
        </div>
      </aside>
    </header>
  );
}
