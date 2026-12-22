import { useEffect, useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Clock,
  Loader2,
  Mail,
  MapPin,
  Phone,
  Send,
  ShieldCheck,
  X,
} from 'lucide-react';
import { submitInquiry } from '../lib/api';
import './ContactModal.css';

const CATEGORIES = [
  'Human Rights Violation / Grievance',
  'Legal Aid & Consultation',
  'Community Welfare & Outreach',
  'Volunteer / Join Foundation',
  'General Query / Partnership',
];

const STATES = [
  'Uttar Pradesh',
  'Delhi NCR',
  'Bihar',
  'Madhya Pradesh',
  'Maharashtra',
  'Rajasthan',
  'Uttarakhand',
  'Haryana',
  'West Bengal',
  'Other State / UT',
];

export default function ContactModal({
  open,
  defaultCategory,
  branding,
  office,
  onClose,
}) {
  const [form, setForm] = useState({
    name: '',
    phone: '',
    email: '',
    category: defaultCategory || CATEGORIES[2],
    state: 'Uttar Pradesh',
    message: '',
  });
  const [submitting, setSubmitting] = useState(false);
  const [successMsg, setSuccessMsg] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => {
    if (open && defaultCategory) {
      setForm((prev) => ({ ...prev, category: defaultCategory }));
    }
  }, [open, defaultCategory]);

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

  if (!open) return null;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSuccessMsg('');
    setErrorMsg('');

    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      setErrorMsg('Please fill in Full Name, Email Address, and Message.');
      return;
    }

    setSubmitting(true);
    try {
      const payload = {
        name: form.name.trim(),
        phone: form.phone.trim(),
        email: form.email.trim(),
        category: form.category,
        message: `[State: ${form.state}] ${form.message.trim()}`,
      };
      const res = await submitInquiry(payload);
      setSuccessMsg(
        res?.message ||
          'Thank you! Your inquiry has been logged with Gaurishankar Jankalyan Foundation.'
      );
      setForm({
        name: '',
        phone: '',
        email: '',
        category: defaultCategory || CATEGORIES[2],
        state: 'Uttar Pradesh',
        message: '',
      });
    } catch (err) {
      setErrorMsg(err.message || 'Could not send inquiry. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      className="contact-modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label="Contact and Inquiry Desk"
      onClick={onClose}
    >
      <div className="contact-modal-shell" onClick={(e) => e.stopPropagation()}>
        <div className="contact-modal-topbar">
          <div className="contact-modal-brand">
            <strong>{branding?.orgName || 'GAURISHANKAR JANKALYAN FOUNDATION'}</strong>
            <span>/ Contact & Inquiry Desk</span>
          </div>
          <button
            type="button"
            className="contact-close-pill"
            onClick={onClose}
            aria-label="Close contact dialog"
          >
            <X size={15} />
            <span>Close</span>
          </button>
        </div>

        <div className="contact-modal-grid">
          {/* Left Navy Direct Helpline Column */}
          <div className="contact-info-pane">
            <span className="section-pill section-pill-dark" style={{ alignSelf: 'flex-start' }}>
              DIRECT HELPLINE
            </span>
            <h2>Contact {branding?.shortName || 'Gaurishankar'} Foundation</h2>
            <p className="contact-info-desc">
              Reach out for welfare support, legal awareness referrals, volunteer
              enrollment, CSR partnerships, or citizen grievances.
            </p>

            <div className="contact-info-divider" />

            <div className="contact-info-list">
              <div className="contact-info-item">
                <MapPin size={17} className="contact-info-icon" />
                <div>
                  <span className="contact-info-label">Registered Office</span>
                  <div>{office?.address}</div>
                </div>
              </div>

              {(office?.phone || office?.altPhone) && (
                <div className="contact-info-item">
                  <Phone size={17} className="contact-info-icon" />
                  <div>
                    <span className="contact-info-label">Phone / Helpline</span>
                    <div>
                      {office?.phone}
                      {office?.altPhone ? ` / ${office.altPhone}` : ''}
                    </div>
                  </div>
                </div>
              )}

              <div className="contact-info-item">
                <Mail size={17} className="contact-info-icon" />
                <div>
                  <span className="contact-info-label">Official Email</span>
                  <a href={`mailto:${office?.email}`}>{office?.email}</a>
                </div>
              </div>

              <div className="contact-info-item">
                <Clock size={17} className="contact-info-icon" />
                <div>
                  <span className="contact-info-label">Office Hours</span>
                  <div>{office?.hours}</div>
                </div>
              </div>
            </div>

            <div className="contact-reg-box">
              <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 4, color: '#d3af45', fontWeight: 700 }}>
                <ShieldCheck size={15} />
                <span>Verified Statutory Registration</span>
              </div>
              <div>CIN: {branding?.cin || 'U88900UP2026NPL252577'}</div>
              <div>Section 8 Licence: {branding?.section8Licence || '191883'}</div>
              <div>Udyam: {branding?.udyam || 'UDYAM-UP-66-0048059'}</div>
            </div>
          </div>

          {/* Right White Inquiry Form */}
          <div className="contact-form-pane">
            <h3>Submit Your Inquiry</h3>
            <p className="contact-form-pane-sub">
              Every message is securely recorded and reviewed by our Foundation desk.
            </p>

            <form className="contact-form" onSubmit={handleSubmit} noValidate>
              <div className="contact-field">
                <label htmlFor="modal-name">Full Name *</label>
                <input
                  id="modal-name"
                  name="name"
                  type="text"
                  required
                  className="stitch-input"
                  autoComplete="name"
                  placeholder="Enter your full name"
                  value={form.name}
                  onChange={handleChange}
                />
              </div>

              <div className="contact-row-2">
                <div className="contact-field">
                  <label htmlFor="modal-phone">Phone Number</label>
                  <input
                    id="modal-phone"
                    name="phone"
                    type="tel"
                    className="stitch-input"
                    autoComplete="tel"
                    placeholder="+91 98XXX XXXXX"
                    value={form.phone}
                    onChange={handleChange}
                  />
                </div>
                <div className="contact-field">
                  <label htmlFor="modal-email">Email Address *</label>
                  <input
                    id="modal-email"
                    name="email"
                    type="email"
                    required
                    className="stitch-input"
                    autoComplete="email"
                    placeholder="you@example.com"
                    value={form.email}
                    onChange={handleChange}
                  />
                </div>
              </div>

              <div className="contact-row-2">
                <div className="contact-field">
                  <label htmlFor="modal-category">Inquiry Category *</label>
                  <select
                    id="modal-category"
                    name="category"
                    className="stitch-select"
                    value={form.category}
                    onChange={handleChange}
                  >
                    {CATEGORIES.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="contact-field">
                  <label htmlFor="modal-state">State / Region *</label>
                  <select
                    id="modal-state"
                    name="state"
                    className="stitch-select"
                    value={form.state}
                    onChange={handleChange}
                  >
                    {STATES.map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="contact-field">
                <label htmlFor="modal-message">Your Message / Details *</label>
                <textarea
                  id="modal-message"
                  name="message"
                  required
                  className="stitch-input"
                  placeholder="Describe your inquiry, welfare request, legal awareness need, or volunteer interest..."
                  value={form.message}
                  onChange={handleChange}
                />
              </div>

              {successMsg && (
                <div className="contact-alert contact-alert-success" role="status">
                  <CheckCircle2 size={16} style={{ flexShrink: 0, marginTop: 2 }} />
                  <span>{successMsg}</span>
                </div>
              )}

              {errorMsg && (
                <div className="contact-alert contact-alert-error" role="alert">
                  <AlertCircle size={16} style={{ flexShrink: 0, marginTop: 2 }} />
                  <span>{errorMsg}</span>
                </div>
              )}

              <div className="contact-form-actions">
                <button
                  type="button"
                  className="btn-outline-dark"
                  onClick={onClose}
                >
                  Cancel / Go Back
                </button>
                <button type="submit" className="btn-primary" disabled={submitting}>
                  {submitting ? (
                    <>
                      <Loader2 size={16} className="spin" />
                      <span>Sending...</span>
                    </>
                  ) : (
                    <>
                      <Send size={15} />
                      <span>Send Message</span>
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
