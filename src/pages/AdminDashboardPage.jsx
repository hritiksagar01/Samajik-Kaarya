import { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  CheckCircle2,
  ExternalLink,
  FileText,
  Image as ImageIcon,
  Inbox,
  Loader2,
  LogOut,
  Mail,
  Phone,
  Plus,
  Save,
  Search,
  Trash2,
  Upload,
} from 'lucide-react';
import {
  deleteInquiry,
  fetchContent,
  fetchInquiries,
  getStoredToken,
  saveContent,
  setStoredToken,
  updateInquiryStatus,
  uploadImage,
  verifyAdminToken,
} from '../lib/api';
import './AdminDashboardPage.css';

export default function AdminDashboardPage() {
  const navigate = useNavigate();
  const [authReady, setAuthReady] = useState(false);
  const [activeTab, setActiveTab] = useState('assets');
  const [draft, setDraft] = useState(null);
  const [inquiries, setInquiries] = useState([]);
  const [saving, setSaving] = useState(false);
  const [uploadingKey, setUploadingKey] = useState('');
  const [toast, setToast] = useState(null);

  // Inbox filters
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [statusFilter, setStatusFilter] = useState('All');

  const showToast = (message, type = 'success') => {
    setToast({ message, type });
    window.clearTimeout(window.__gjfToastTimer);
    window.__gjfToastTimer = window.setTimeout(() => setToast(null), 3600);
  };

  useEffect(() => {
    let active = true;
    const init = async () => {
      const token = getStoredToken();
      if (!token) {
        navigate('/admin/login', { replace: true });
        return;
      }
      try {
        await verifyAdminToken();
        const [siteData, inquiryList] = await Promise.all([
          fetchContent(),
          fetchInquiries(),
        ]);
        if (!active) return;
        setDraft(siteData);
        setInquiries(Array.isArray(inquiryList) ? inquiryList : []);
        setAuthReady(true);
      } catch {
        setStoredToken('');
        navigate('/admin/login', { replace: true });
      }
    };
    init();
    return () => {
      active = false;
    };
  }, [navigate]);

  const unreadCount = useMemo(
    () => inquiries.filter((i) => i.status === 'New').length,
    [inquiries]
  );

  const uniqueCategories = useMemo(() => {
    const cats = new Set(inquiries.map((i) => i.category).filter(Boolean));
    return ['All', ...Array.from(cats)];
  }, [inquiries]);

  const filteredInquiries = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return inquiries.filter((item) => {
      const matchCat = categoryFilter === 'All' || item.category === categoryFilter;
      const matchStatus = statusFilter === 'All' || item.status === statusFilter;
      const matchQuery =
        !q ||
        (item.name || '').toLowerCase().includes(q) ||
        (item.email || '').toLowerCase().includes(q) ||
        (item.message || '').toLowerCase().includes(q) ||
        (item.phone || '').toLowerCase().includes(q);
      return matchCat && matchStatus && matchQuery;
    });
  }, [inquiries, searchQuery, categoryFilter, statusFilter]);

  const handleSignOut = () => {
    setStoredToken('');
    navigate('/admin/login', { replace: true });
  };

  const handleSave = async () => {
    if (!draft) return;
    setSaving(true);
    try {
      await saveContent(draft);
      showToast('All website changes saved and published live!');
    } catch (err) {
      showToast(err.message || 'Failed to save changes.', 'error');
    } finally {
      setSaving(false);
    }
  };

  const updateSectionField = (section, field, value) => {
    setDraft((prev) => ({
      ...prev,
      [section]: {
        ...(prev[section] || {}),
        [field]: value,
      },
    }));
  };

  const handleFileUpload = async (key, file, onSuccess) => {
    if (!file) return;
    setUploadingKey(key);
    try {
      const res = await uploadImage(file);
      if (res?.url) {
        onSuccess(res.url);
        showToast('Image uploaded! Click "Save Changes" to publish.');
      }
    } catch (err) {
      showToast(err.message || 'Image upload failed.', 'error');
    } finally {
      setUploadingKey('');
    }
  };

  const handleGalleryChange = (idx, field, value) => {
    setDraft((prev) => {
      const next = [...(prev.gallery || [])];
      next[idx] = { ...next[idx], [field]: value };
      return { ...prev, gallery: next };
    });
  };

  const handleAddGalleryItem = () => {
    setDraft((prev) => ({
      ...prev,
      gallery: [
        ...(prev.gallery || []),
        {
          id: `gal-${Date.now()}`,
          title: 'New Outreach Activity',
          category: 'Community Welfare',
          date: '2026',
          imageUrl: '/images/gallery-1.jpg',
          description: 'Brief summary of this community initiative.',
        },
      ],
    }));
  };

  const handleRemoveGalleryItem = (idx) => {
    setDraft((prev) => ({
      ...prev,
      gallery: (prev.gallery || []).filter((_, i) => i !== idx),
    }));
  };

  const handleInfographicChange = (idx, field, value) => {
    setDraft((prev) => {
      const next = [...(prev.infographics || [])];
      next[idx] = { ...next[idx], [field]: value };
      return { ...prev, infographics: next };
    });
  };

  const handleAddInfographic = () => {
    setDraft((prev) => ({
      ...prev,
      infographics: [
        ...(prev.infographics || []),
        {
          id: `info-${Date.now()}`,
          title: 'New Official Poster',
          category: 'Official Poster',
          date: '2026',
          imageUrl: '/images/info-graphic-1.svg',
          description: 'Official awareness poster.',
        },
      ],
    }));
  };

  const handleRemoveInfographic = (idx) => {
    setDraft((prev) => ({
      ...prev,
      infographics: (prev.infographics || []).filter((_, i) => i !== idx),
    }));
  };

  const handleStatusChange = async (id, nextStatus) => {
    try {
      await updateInquiryStatus(id, nextStatus);
      setInquiries((prev) =>
        prev.map((item) => (item.id === id ? { ...item, status: nextStatus } : item))
      );
      showToast(`Inquiry marked as "${nextStatus}".`);
    } catch (err) {
      showToast(err.message || 'Could not update inquiry status.', 'error');
    }
  };

  const handleDeleteInquiry = async (id) => {
    if (!window.confirm('Delete this inquiry record permanently?')) return;
    try {
      await deleteInquiry(id);
      setInquiries((prev) => prev.filter((item) => item.id !== id));
      showToast('Inquiry deleted.');
    } catch (err) {
      showToast(err.message || 'Could not delete inquiry.', 'error');
    }
  };

  if (!authReady || !draft) {
    return (
      <div
        style={{
          minHeight: '100vh',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 12,
          fontFamily: 'Outfit, sans-serif',
          color: 'var(--text-muted)',
        }}
      >
        <Loader2 size={28} className="spin" style={{ color: 'var(--terra-primary)' }} />
        <span>Loading Admin Console...</span>
      </div>
    );
  }

  return (
    <div className="admin-shell">
      {/* Sticky Top Bar */}
      <header className="admin-topbar">
        <div className="admin-topbar-inner">
          <div className="admin-topbar-brand">
            <img
              src={draft.branding?.logoUrl || '/images/logo.jpeg'}
              alt="Logo"
              className="admin-topbar-logo"
            />
            <div>
              <h1>{draft.branding?.orgName || 'Foundation'} CMS</h1>
              <span>Administrator Console • Section 8 Portal</span>
            </div>
          </div>

          <div className="admin-topbar-actions">
            <a
              href="/"
              target="_blank"
              rel="noreferrer"
              className="btn-outline-dark admin-topbar-btn"
            >
              <ExternalLink size={15} />
              <span>Live Website</span>
            </a>

            <button
              type="button"
              className="btn-primary admin-topbar-btn"
              onClick={handleSave}
              disabled={saving}
            >
              {saving ? (
                <>
                  <Loader2 size={15} className="spin" />
                  <span>Saving...</span>
                </>
              ) : (
                <>
                  <Save size={15} />
                  <span>Save Changes</span>
                </>
              )}
            </button>

            <button
              type="button"
              className="btn-admin admin-topbar-btn"
              onClick={handleSignOut}
            >
              <LogOut size={15} />
              <span>Sign Out</span>
            </button>
          </div>
        </div>
      </header>

      <div className="admin-layout">
        {/* Sticky Left Sidebar */}
        <aside className="stitch-card admin-sidebar">
          <div className="admin-sidebar-label">CMS Modules</div>

          <button
            type="button"
            className={`admin-tab-btn ${activeTab === 'assets' ? 'active' : ''}`}
            onClick={() => setActiveTab('assets')}
          >
            <span className="admin-tab-btn-left">
              <ImageIcon size={18} />
              <span>Asset & Image Manager</span>
            </span>
          </button>

          <button
            type="button"
            className={`admin-tab-btn ${activeTab === 'content' ? 'active' : ''}`}
            onClick={() => setActiveTab('content')}
          >
            <span className="admin-tab-btn-left">
              <FileText size={18} />
              <span>Text & Address Content</span>
            </span>
          </button>

          <button
            type="button"
            className={`admin-tab-btn ${activeTab === 'inbox' ? 'active' : ''}`}
            onClick={() => setActiveTab('inbox')}
          >
            <span className="admin-tab-btn-left">
              <Inbox size={18} />
              <span>Citizen Grievances</span>
            </span>
            {unreadCount > 0 && (
              <span className="admin-unread-badge">{unreadCount}</span>
            )}
          </button>

          <div className="admin-sidebar-summary">
            <strong>Tip:</strong> After editing text or uploading new photos, click{' '}
            <strong>Save Changes</strong> in the top bar to persist updates to{' '}
            <code>data/content.json</code>. Grievance status changes save instantly.
          </div>
        </aside>

        {/* Main Panel Area */}
        <main className="admin-main">
          {/* TAB 1: ASSET & IMAGE MANAGER */}
          {activeTab === 'assets' && (
            <>
              <section className="stitch-card admin-panel">
                <div className="admin-panel-head">
                  <div>
                    <h2>Primary Brand & Section Images</h2>
                    <p>Upload replacements (up to 25MB) or paste image URLs directly.</p>
                  </div>
                </div>

                <div className="asset-grid">
                  {[
                    {
                      key: 'hero-bg',
                      label: 'Hero Background Photo',
                      url: draft.hero?.imageUrl,
                      contain: false,
                      onChange: (val) => updateSectionField('hero', 'imageUrl', val),
                    },
                    {
                      key: 'org-logo',
                      label: 'Official Organization Logo',
                      url: draft.branding?.logoUrl,
                      contain: true,
                      onChange: (val) => updateSectionField('branding', 'logoUrl', val),
                    },
                    {
                      key: 'purpose-photo',
                      label: 'Purpose Section Photo',
                      url: draft.purpose?.imageUrl,
                      contain: false,
                      onChange: (val) => updateSectionField('purpose', 'imageUrl', val),
                    },
                    {
                      key: 'office-plaque',
                      label: 'Registered Office / Plaque Photo',
                      url: draft.office?.imageUrl,
                      contain: false,
                      onChange: (val) => updateSectionField('office', 'imageUrl', val),
                    },
                  ].map((asset) => (
                    <div key={asset.key} className="asset-card">
                      <div className="asset-card-head">
                        <h4>{asset.label}</h4>
                      </div>
                      <div className={`asset-preview ${asset.contain ? 'contain' : ''}`}>
                        <img src={asset.url} alt={asset.label} />
                      </div>
                      <input
                        type="text"
                        className="stitch-input"
                        value={asset.url || ''}
                        onChange={(e) => asset.onChange(e.target.value)}
                        placeholder="/images/..."
                      />
                      <div className="asset-upload-row">
                        <label className="upload-label-btn">
                          {uploadingKey === asset.key ? (
                            <>
                              <Loader2 size={14} className="spin" />
                              <span>Uploading...</span>
                            </>
                          ) : (
                            <>
                              <Upload size={14} />
                              <span>Upload Image</span>
                            </>
                          )}
                          <input
                            type="file"
                            accept="image/*"
                            hidden
                            onChange={(e) =>
                              handleFileUpload(asset.key, e.target.files?.[0], asset.onChange)
                            }
                          />
                        </label>
                      </div>
                    </div>
                  ))}
                </div>
              </section>

              {/* Gallery Manager */}
              <section className="stitch-card admin-panel">
                <div className="admin-panel-head">
                  <div>
                    <h2>Field Activity Gallery ({(draft.gallery || []).length})</h2>
                    <p>Manage activity cards displayed in the public gallery grid.</p>
                  </div>
                  <button
                    type="button"
                    className="btn-secondary admin-topbar-btn"
                    onClick={handleAddGalleryItem}
                  >
                    <Plus size={15} />
                    <span>Add Gallery Item</span>
                  </button>
                </div>

                <div className="asset-grid">
                  {(draft.gallery || []).map((item, idx) => {
                    const key = `gal-${idx}`;
                    return (
                      <div key={item.id || key} className="asset-card">
                        <div className="asset-card-head">
                          <h4>{item.title || `Gallery Item #${idx + 1}`}</h4>
                          <button
                            type="button"
                            className="icon-danger-btn"
                            title="Remove item"
                            onClick={() => handleRemoveGalleryItem(idx)}
                          >
                            <Trash2 size={15} />
                          </button>
                        </div>
                        <div className="asset-preview">
                          <img src={item.imageUrl} alt={item.title} />
                        </div>
                        <input
                          type="text"
                          className="stitch-input"
                          placeholder="Title"
                          value={item.title || ''}
                          onChange={(e) => handleGalleryChange(idx, 'title', e.target.value)}
                        />
                        <div className="form-row-2">
                          <input
                            type="text"
                            className="stitch-input"
                            placeholder="Category"
                            value={item.category || ''}
                            onChange={(e) =>
                              handleGalleryChange(idx, 'category', e.target.value)
                            }
                          />
                          <input
                            type="text"
                            className="stitch-input"
                            placeholder="Date / Label"
                            value={item.date || ''}
                            onChange={(e) => handleGalleryChange(idx, 'date', e.target.value)}
                          />
                        </div>
                        <input
                          type="text"
                          className="stitch-input"
                          placeholder="Image URL"
                          value={item.imageUrl || ''}
                          onChange={(e) =>
                            handleGalleryChange(idx, 'imageUrl', e.target.value)
                          }
                        />
                        <textarea
                          className="stitch-input"
                          style={{ minHeight: 72 }}
                          placeholder="Caption / description"
                          value={item.description || ''}
                          onChange={(e) =>
                            handleGalleryChange(idx, 'description', e.target.value)
                          }
                        />
                        <label className="upload-label-btn" style={{ alignSelf: 'flex-start' }}>
                          {uploadingKey === key ? (
                            <>
                              <Loader2 size={14} className="spin" />
                              <span>Uploading...</span>
                            </>
                          ) : (
                            <>
                              <Upload size={14} />
                              <span>Replace Photo</span>
                            </>
                          )}
                          <input
                            type="file"
                            accept="image/*"
                            hidden
                            onChange={(e) =>
                              handleFileUpload(key, e.target.files?.[0], (url) =>
                                handleGalleryChange(idx, 'imageUrl', url)
                              )
                            }
                          />
                        </label>
                      </div>
                    );
                  })}
                </div>
              </section>

              {/* Official Infographics Manager */}
              <section className="stitch-card admin-panel">
                <div className="admin-panel-head">
                  <div>
                    <h2>Official Infographics & Posters</h2>
                    <p>Manage posters shown inside the expandable publications drawer.</p>
                  </div>
                  <button
                    type="button"
                    className="btn-secondary admin-topbar-btn"
                    onClick={handleAddInfographic}
                  >
                    <Plus size={15} />
                    <span>Add Poster</span>
                  </button>
                </div>

                <div className="asset-grid">
                  {(draft.infographics || []).map((poster, idx) => {
                    const key = `info-${idx}`;
                    return (
                      <div key={poster.id || key} className="asset-card">
                        <div className="asset-card-head">
                          <h4>{poster.title || `Poster #${idx + 1}`}</h4>
                          <button
                            type="button"
                            className="icon-danger-btn"
                            title="Remove poster"
                            onClick={() => handleRemoveInfographic(idx)}
                          >
                            <Trash2 size={15} />
                          </button>
                        </div>
                        <div className="asset-preview contain">
                          <img src={poster.imageUrl} alt={poster.title} />
                        </div>
                        <input
                          type="text"
                          className="stitch-input"
                          placeholder="Poster title"
                          value={poster.title || ''}
                          onChange={(e) =>
                            handleInfographicChange(idx, 'title', e.target.value)
                          }
                        />
                        <input
                          type="text"
                          className="stitch-input"
                          placeholder="Image URL"
                          value={poster.imageUrl || ''}
                          onChange={(e) =>
                            handleInfographicChange(idx, 'imageUrl', e.target.value)
                          }
                        />
                        <label className="upload-label-btn" style={{ alignSelf: 'flex-start' }}>
                          {uploadingKey === key ? (
                            <>
                              <Loader2 size={14} className="spin" />
                              <span>Uploading...</span>
                            </>
                          ) : (
                            <>
                              <Upload size={14} />
                              <span>Upload Poster</span>
                            </>
                          )}
                          <input
                            type="file"
                            accept="image/*"
                            hidden
                            onChange={(e) =>
                              handleFileUpload(key, e.target.files?.[0], (url) =>
                                handleInfographicChange(idx, 'imageUrl', url)
                              )
                            }
                          />
                        </label>
                      </div>
                    );
                  })}
                </div>
              </section>
            </>
          )}

          {/* TAB 2: TEXT & ADDRESS CONTENT */}
          {activeTab === 'content' && (
            <>
              {/* Branding */}
              <section className="stitch-card admin-panel">
                <div className="admin-panel-head">
                  <div>
                    <h2>Branding & Statutory Identifiers</h2>
                    <p>Appears across navbar, footer, hero, and statutory dossier.</p>
                  </div>
                </div>
                <div className="cms-field-grid">
                  <div className="cms-field">
                    <label>Organization Name</label>
                    <input
                      type="text"
                      className="stitch-input"
                      value={draft.branding?.orgName || ''}
                      onChange={(e) =>
                        updateSectionField('branding', 'orgName', e.target.value)
                      }
                    />
                  </div>
                  <div className="cms-field">
                    <label>Tagline / Subtitle</label>
                    <input
                      type="text"
                      className="stitch-input"
                      value={draft.branding?.tagline || ''}
                      onChange={(e) =>
                        updateSectionField('branding', 'tagline', e.target.value)
                      }
                    />
                  </div>
                  <div className="cms-field cms-field-full">
                    <label>Motto</label>
                    <input
                      type="text"
                      className="stitch-input"
                      value={draft.branding?.motto || ''}
                      onChange={(e) =>
                        updateSectionField('branding', 'motto', e.target.value)
                      }
                    />
                  </div>
                  <div className="cms-field">
                    <label>CIN</label>
                    <input
                      type="text"
                      className="stitch-input"
                      value={draft.branding?.cin || ''}
                      onChange={(e) => updateSectionField('branding', 'cin', e.target.value)}
                    />
                  </div>
                  <div className="cms-field">
                    <label>Section 8 Licence No.</label>
                    <input
                      type="text"
                      className="stitch-input"
                      value={draft.branding?.section8Licence || ''}
                      onChange={(e) =>
                        updateSectionField('branding', 'section8Licence', e.target.value)
                      }
                    />
                  </div>
                  <div className="cms-field">
                    <label>PAN / TAN</label>
                    <div className="form-row-2">
                      <input
                        type="text"
                        className="stitch-input"
                        placeholder="PAN"
                        value={draft.branding?.pan || ''}
                        onChange={(e) =>
                          updateSectionField('branding', 'pan', e.target.value)
                        }
                      />
                      <input
                        type="text"
                        className="stitch-input"
                        placeholder="TAN"
                        value={draft.branding?.tan || ''}
                        onChange={(e) =>
                          updateSectionField('branding', 'tan', e.target.value)
                        }
                      />
                    </div>
                  </div>
                  <div className="cms-field">
                    <label>Udyam MSME / Form 106 URN</label>
                    <div className="form-row-2">
                      <input
                        type="text"
                        className="stitch-input"
                        placeholder="Udyam"
                        value={draft.branding?.udyam || ''}
                        onChange={(e) =>
                          updateSectionField('branding', 'udyam', e.target.value)
                        }
                      />
                      <input
                        type="text"
                        className="stitch-input"
                        placeholder="URN"
                        value={draft.branding?.urn || ''}
                        onChange={(e) =>
                          updateSectionField('branding', 'urn', e.target.value)
                        }
                      />
                    </div>
                  </div>
                </div>
              </section>

              {/* Hero */}
              <section className="stitch-card admin-panel">
                <div className="admin-panel-head">
                  <div>
                    <h2>Hero Banner</h2>
                    <p>Use line breaks in Headline to control multi-line typography.</p>
                  </div>
                </div>
                <div className="cms-field-grid">
                  <div className="cms-field cms-field-full">
                    <label>Glass Badge Text</label>
                    <input
                      type="text"
                      className="stitch-input"
                      value={draft.hero?.badge || ''}
                      onChange={(e) => updateSectionField('hero', 'badge', e.target.value)}
                    />
                  </div>
                  <div className="cms-field cms-field-full">
                    <label>Headline (supports Enter / line breaks)</label>
                    <textarea
                      className="stitch-input"
                      style={{ minHeight: 96 }}
                      value={draft.hero?.title || ''}
                      onChange={(e) => updateSectionField('hero', 'title', e.target.value)}
                    />
                  </div>
                  <div className="cms-field cms-field-full">
                    <label>Subtitle Paragraph</label>
                    <textarea
                      className="stitch-input"
                      value={draft.hero?.subtitle || ''}
                      onChange={(e) =>
                        updateSectionField('hero', 'subtitle', e.target.value)
                      }
                    />
                  </div>
                </div>
              </section>

              {/* Metrics */}
              <section className="stitch-card admin-panel">
                <div className="admin-panel-head">
                  <div>
                    <h2>Hero Floating Metrics (4 Cards)</h2>
                    <p>Edit values and labels overlapping the bottom of the hero banner.</p>
                  </div>
                </div>
                <div className="cms-field-grid">
                  {(draft.stats || []).map((stat, idx) => (
                    <div key={stat.id || idx} className="cms-subcard">
                      <div className="cms-field">
                        <label>Metric #{idx + 1} Value</label>
                        <input
                          type="text"
                          className="stitch-input"
                          value={stat.value || ''}
                          onChange={(e) => {
                            const next = [...draft.stats];
                            next[idx] = { ...next[idx], value: e.target.value };
                            setDraft((p) => ({ ...p, stats: next }));
                          }}
                        />
                      </div>
                      <div className="cms-field">
                        <label>Label</label>
                        <input
                          type="text"
                          className="stitch-input"
                          value={stat.label || ''}
                          onChange={(e) => {
                            const next = [...draft.stats];
                            next[idx] = { ...next[idx], label: e.target.value };
                            setDraft((p) => ({ ...p, stats: next }));
                          }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </section>

              {/* Purpose Section */}
              <section className="stitch-card admin-panel">
                <div className="admin-panel-head">
                  <div>
                    <h2>Our Purpose Section</h2>
                    <p>Manage narrative text and dynamic checklist commitments.</p>
                  </div>
                </div>
                <div className="cms-field-grid">
                  <div className="cms-field">
                    <label>Badge</label>
                    <input
                      type="text"
                      className="stitch-input"
                      value={draft.purpose?.badge || ''}
                      onChange={(e) =>
                        updateSectionField('purpose', 'badge', e.target.value)
                      }
                    />
                  </div>
                  <div className="cms-field">
                    <label>Heading</label>
                    <input
                      type="text"
                      className="stitch-input"
                      value={draft.purpose?.title || ''}
                      onChange={(e) =>
                        updateSectionField('purpose', 'title', e.target.value)
                      }
                    />
                  </div>
                  <div className="cms-field cms-field-full">
                    <label>Description</label>
                    <textarea
                      className="stitch-input"
                      value={draft.purpose?.description || ''}
                      onChange={(e) =>
                        updateSectionField('purpose', 'description', e.target.value)
                      }
                    />
                  </div>
                  <div className="cms-field cms-field-full">
                    <label>Checklist Points</label>
                    <div className="cms-repeat-list">
                      {(draft.purpose?.points || []).map((pt, idx) => (
                        <div key={idx} className="cms-repeat-row">
                          <input
                            type="text"
                            className="stitch-input"
                            value={pt}
                            onChange={(e) => {
                              const next = [...draft.purpose.points];
                              next[idx] = e.target.value;
                              updateSectionField('purpose', 'points', next);
                            }}
                          />
                          <button
                            type="button"
                            className="icon-danger-btn"
                            onClick={() => {
                              const next = draft.purpose.points.filter((_, i) => i !== idx);
                              updateSectionField('purpose', 'points', next);
                            }}
                          >
                            <Trash2 size={15} />
                          </button>
                        </div>
                      ))}
                      <button
                        type="button"
                        className="btn-outline-dark"
                        style={{ alignSelf: 'flex-start', padding: '9px 14px', fontSize: '0.84rem' }}
                        onClick={() =>
                          updateSectionField('purpose', 'points', [
                            ...(draft.purpose?.points || []),
                            'New commitment point',
                          ])
                        }
                      >
                        <Plus size={15} />
                        <span>Add Checklist Point</span>
                      </button>
                    </div>
                  </div>
                </div>
              </section>

              {/* Six Core Pillars */}
              <section className="stitch-card admin-panel">
                <div className="admin-panel-head">
                  <div>
                    <h2>Six Core Pillars</h2>
                    <p>Displayed in the numbered 3×2 strip beneath the gallery.</p>
                  </div>
                </div>
                <div className="cms-field-grid">
                  {(draft.pillars || []).map((pillar, idx) => (
                    <div key={pillar.id || idx} className="cms-subcard">
                      <div className="cms-field">
                        <label>Number</label>
                        <input
                          type="text"
                          className="stitch-input"
                          value={pillar.number || ''}
                          onChange={(e) => {
                            const next = [...draft.pillars];
                            next[idx] = { ...next[idx], number: e.target.value };
                            setDraft((p) => ({ ...p, pillars: next }));
                          }}
                        />
                      </div>
                      <div className="cms-field">
                        <label>Title</label>
                        <input
                          type="text"
                          className="stitch-input"
                          value={pillar.title || ''}
                          onChange={(e) => {
                            const next = [...draft.pillars];
                            next[idx] = { ...next[idx], title: e.target.value };
                            setDraft((p) => ({ ...p, pillars: next }));
                          }}
                        />
                      </div>
                      <div className="cms-field cms-field-full">
                        <label>Description</label>
                        <input
                          type="text"
                          className="stitch-input"
                          value={pillar.description || ''}
                          onChange={(e) => {
                            const next = [...draft.pillars];
                            next[idx] = { ...next[idx], description: e.target.value };
                            setDraft((p) => ({ ...p, pillars: next }));
                          }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </section>

              {/* Registered Office */}
              <section className="stitch-card admin-panel">
                <div className="admin-panel-head">
                  <div>
                    <h2>Registered Office & Contact Details</h2>
                    <p>Updates both the Verified Office section and dark footer.</p>
                  </div>
                </div>
                <div className="cms-field-grid">
                  <div className="cms-field cms-field-full">
                    <label>Registered Address</label>
                    <textarea
                      className="stitch-input"
                      style={{ minHeight: 80 }}
                      value={draft.office?.address || ''}
                      onChange={(e) =>
                        updateSectionField('office', 'address', e.target.value)
                      }
                    />
                  </div>
                  <div className="cms-field">
                    <label>Working Hours</label>
                    <input
                      type="text"
                      className="stitch-input"
                      value={draft.office?.hours || ''}
                      onChange={(e) =>
                        updateSectionField('office', 'hours', e.target.value)
                      }
                    />
                  </div>
                  <div className="cms-field">
                    <label>Official Email</label>
                    <input
                      type="email"
                      className="stitch-input"
                      value={draft.office?.email || ''}
                      onChange={(e) =>
                        updateSectionField('office', 'email', e.target.value)
                      }
                    />
                  </div>
                  <div className="cms-field">
                    <label>Primary Phone</label>
                    <input
                      type="text"
                      className="stitch-input"
                      value={draft.office?.phone || ''}
                      onChange={(e) =>
                        updateSectionField('office', 'phone', e.target.value)
                      }
                    />
                  </div>
                  <div className="cms-field">
                    <label>Google Maps URL</label>
                    <input
                      type="text"
                      className="stitch-input"
                      value={draft.office?.mapUrl || ''}
                      onChange={(e) =>
                        updateSectionField('office', 'mapUrl', e.target.value)
                      }
                    />
                  </div>
                </div>
              </section>
            </>
          )}

          {/* TAB 3: CITIZEN GRIEVANCES INBOX */}
          {activeTab === 'inbox' && (
            <section className="stitch-card admin-panel">
              <div className="admin-panel-head">
                <div>
                  <h2>Citizen Grievances & Inquiry Inbox</h2>
                  <p>
                    {inquiries.length} total submissions • {unreadCount} new awaiting review
                  </p>
                </div>
              </div>

              <div className="inbox-toolbar">
                <div className="inbox-search-wrap">
                  <Search size={17} className="inbox-search-icon" />
                  <input
                    type="text"
                    className="stitch-input"
                    placeholder="Search by citizen name, email, phone, or message..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
                </div>

                <select
                  className="stitch-select"
                  value={categoryFilter}
                  onChange={(e) => setCategoryFilter(e.target.value)}
                >
                  {uniqueCategories.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat === 'All' ? 'All Categories' : cat}
                    </option>
                  ))}
                </select>

                <select
                  className="stitch-select"
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                >
                  <option value="All">All Statuses</option>
                  <option value="New">New</option>
                  <option value="In Review">In Review</option>
                  <option value="Resolved">Resolved</option>
                </select>
              </div>

              {filteredInquiries.length === 0 ? (
                <div className="inbox-empty">
                  <Inbox size={36} style={{ margin: '0 auto 10px', opacity: 0.4 }} />
                  <p>No inquiries match your current filters.</p>
                </div>
              ) : (
                <div className="inbox-list">
                  {filteredInquiries.map((item) => {
                    const statusClass = `status-${(item.status || 'New').replace(/\s+/g, '')}`;
                    return (
                      <article key={item.id} className="inquiry-card">
                        <div className="inquiry-card-top">
                          <div>
                            <div className="inquiry-name-row">
                              <h4>{item.name}</h4>
                              <span className="stitch-badge badge-primary">
                                {item.category}
                              </span>
                            </div>
                            <span className="inquiry-date">Submitted: {item.date}</span>
                          </div>

                          <div className="inquiry-controls">
                            <select
                              className={`status-select ${statusClass}`}
                              aria-label={`Status for ${item.name}`}
                              value={item.status || 'New'}
                              onChange={(e) => handleStatusChange(item.id, e.target.value)}
                            >
                              <option value="New">New</option>
                              <option value="In Review">In Review</option>
                              <option value="Resolved">Resolved</option>
                            </select>
                            <button
                              type="button"
                              className="icon-danger-btn"
                              title="Delete inquiry"
                              onClick={() => handleDeleteInquiry(item.id)}
                            >
                              <Trash2 size={15} />
                            </button>
                          </div>
                        </div>

                        <div className="inquiry-meta-links">
                          <a href={`mailto:${item.email}`}>
                            <Mail size={14} />
                            <span>{item.email}</span>
                          </a>
                          {item.phone && (
                            <a href={`tel:${item.phone.replace(/\s+/g, '')}`}>
                              <Phone size={14} />
                              <span>{item.phone}</span>
                            </a>
                          )}
                        </div>

                        <div className="inquiry-message-box">{item.message}</div>

                        <div className="inquiry-card-footer">
                          <span style={{ fontSize: '0.78rem', color: 'var(--text-light)' }}>
                            Ref ID: {item.id}
                          </span>
                          <a
                            href={`mailto:${item.email}?subject=${encodeURIComponent(
                              `Re: ${item.category} — Gaurishankar Jankalyan Foundation`
                            )}`}
                            className="btn-secondary"
                            style={{ padding: '9px 16px', fontSize: '0.84rem' }}
                          >
                            <Mail size={14} />
                            <span>Reply via Email</span>
                          </a>
                        </div>
                      </article>
                    );
                  })}
                </div>
              )}
            </section>
          )}
        </main>
      </div>

      {toast && (
        <div
          className={`admin-toast ${
            toast.type === 'error' ? 'admin-toast-error' : 'admin-toast-success'
          }`}
          role="status"
        >
          <CheckCircle2 size={18} />
          <span>{toast.message}</span>
        </div>
      )}
    </div>
  );
}
