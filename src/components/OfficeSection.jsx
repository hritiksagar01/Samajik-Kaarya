import { useState } from 'react';
import {
  AlertCircle,
  CheckCircle,
  CheckCircle2,
  Clock,
  ExternalLink,
  Loader2,
  Mail,
  MapPin,
  Phone,
  Send,
  ShieldCheck,
} from 'lucide-react';
import { submitInquiry } from '../lib/api';
import './OfficeSection.css';

const CATEGORIES = [
  'Human Rights Violation / Grievance',
  'Legal Aid & Consultation',
  'Community Welfare & Outreach',
  'Volunteer / Join Foundation',
  'General Query / Partnership',
];

export default function OfficeSection({ office }) {
  const [form, setForm] = useState({
    name: '',
    phone: '',
    email: '',
    category: CATEGORIES[2],
    message: '',
  });
  const [submitting, setSubmitting] = useState(false);
  const [successMsg, setSuccessMsg] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSuccessMsg('');
    setErrorMsg('');

    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      setErrorMsg('Please fill in all required fields marked with *.');
      return;
    }

    setSubmitting(true);
    try {
      const res = await submitInquiry(form);
      setSuccessMsg(
        res?.message ||
          'Thank you! Your inquiry has been received by Gaurishankar Jankalyan Foundation.'
      );
      setForm({
        name: '',
        phone: '',
        email: '',
        category: CATEGORIES[2],
        message: '',
      });
    } catch (err) {
      setErrorMsg(err.message || 'Could not submit your inquiry. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="office" className="section-spacer">
      <div className="container">
        <div className="section-header-center">
          <span className="stitch-badge badge-secondary">
            <ShieldCheck size={14} />
            <span>{office?.badge || 'VERIFIED HEADQUARTERS'}</span>
          </span>
          <h2>{office?.title || 'Registered Office & Grievance Desk'}</h2>
          <p>{office?.subtitle}</p>
        </div>

        <div className="office-grid">
          {/* Left Card: Registered Office Info */}
          <div className="stitch-card office-info-card">
            <div className="office-photo-box">
              <img
                src={office?.imageUrl || '/images/office-plaque.jpeg'}
                alt="Registered office headquarters"
                loading="lazy"
              />
              <span className="office-verified-pill">
                <CheckCircle2 size={14} />
                <span>{office?.verifiedLabel || 'OFFICIALLY VERIFIED PREMISES'}</span>
              </span>
            </div>

            <div className="office-heading-row">
              <h3>{office?.officeName || 'Registered Office (Bhadohi, UP)'}</h3>
              {office?.mapUrl && (
                <a
                  href={office.mapUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="office-map-link"
                >
                  <span>Get Directions</span>
                  <ExternalLink size={14} />
                </a>
              )}
            </div>

            <div className="office-detail-list">
              <div className="office-detail-row">
                <div className="office-icon-circle">
                  <MapPin size={19} />
                </div>
                <div>
                  <span className="office-detail-label">Physical Headquarters</span>
                  <div className="office-detail-value">{office?.address}</div>
                </div>
              </div>

              <div className="office-detail-row">
                <div className="office-icon-circle">
                  <Clock size={19} />
                </div>
                <div>
                  <span className="office-detail-label">Working Hours</span>
                  <div className="office-detail-value">{office?.hours}</div>
                </div>
              </div>

              <div className="office-detail-row">
                <div className="office-icon-circle">
                  <Mail size={19} />
                </div>
                <div>
                  <span className="office-detail-label">Official Email</span>
                  <div className="office-detail-value">
                    <a href={`mailto:${office?.email}`}>{office?.email}</a>
                  </div>
                </div>
              </div>

              {(office?.phone || office?.altPhone) && (
                <div className="office-detail-row">
                  <div className="office-icon-circle">
                    <Phone size={19} />
                  </div>
                  <div>
                    <span className="office-detail-label">Phone / Helpline</span>
                    <div className="office-detail-value">
                      {office?.phone && (
                        <a href={`tel:${office.phone.replace(/\s+/g, '')}`}>
                          {office.phone}
                        </a>
                      )}
                      {office?.phone && office?.altPhone && ' / '}
                      {office?.altPhone && (
                        <a href={`tel:${office.altPhone.replace(/\s+/g, '')}`}>
                          {office.altPhone}
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              )}
            </div>

            <div className="office-trust-bar">
              <span className="trust-item">
                <CheckCircle size={15} />
                <span>MCA Registered</span>
              </span>
              <span className="trust-item">
                <CheckCircle size={15} />
                <span>Section 8 Non-Profit</span>
              </span>
              <span className="trust-item">
                <CheckCircle size={15} />
                <span>Direct Grievance Logging</span>
              </span>
            </div>
          </div>

          {/* Right Card: Grievance / Inquiry Form */}
          <div className="stitch-card office-form-card">
            <h3>{office?.formTitle || 'Citizen Grievance & Inquiry Desk'}</h3>
            <p className="office-form-subtitle">{office?.formSubtitle}</p>

            <form className="grievance-form" onSubmit={handleSubmit} noValidate>
              <div className="form-row-2">
                <div className="form-field">
                  <label htmlFor="inq-name">Full Name *</label>
                  <input
                    id="inq-name"
                    name="name"
                    type="text"
                    required
                    className="stitch-input"
                    placeholder="e.g., Ramesh Sharma"
                    value={form.name}
                    onChange={handleChange}
                  />
                </div>
                <div className="form-field">
                  <label htmlFor="inq-phone">Phone Number</label>
                  <input
                    id="inq-phone"
                    name="phone"
                    type="tel"
                    className="stitch-input"
                    placeholder="+91 98XXX XXXXX"
                    value={form.phone}
                    onChange={handleChange}
                  />
                </div>
              </div>

              <div className="form-field">
                <label htmlFor="inq-email">Email Address *</label>
                <input
                  id="inq-email"
                  name="email"
                  type="email"
                  required
                  className="stitch-input"
                  placeholder="yourname@example.com"
                  value={form.email}
                  onChange={handleChange}
                />
              </div>

              <div className="form-field">
                <label htmlFor="inq-category">Subject / Department</label>
                <select
                  id="inq-category"
                  name="category"
                  className="stitch-select"
                  value={form.category}
                  onChange={handleChange}
                >
                  {CATEGORIES.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
              </div>

              <div className="form-field">
                <label htmlFor="inq-message">Message *</label>
                <textarea
                  id="inq-message"
                  name="message"
                  required
                  className="stitch-input"
                  placeholder="Describe your grievance, welfare request, legal awareness query, or volunteer interest..."
                  value={form.message}
                  onChange={handleChange}
                />
              </div>

              {successMsg && (
                <div className="form-alert form-alert-success" role="status">
                  <CheckCircle2 size={18} style={{ flexShrink: 0, marginTop: 2 }} />
                  <span>{successMsg}</span>
                </div>
              )}

              {errorMsg && (
                <div className="form-alert form-alert-error" role="alert">
                  <AlertCircle size={18} style={{ flexShrink: 0, marginTop: 2 }} />
                  <span>{errorMsg}</span>
                </div>
              )}

              <button
                type="submit"
                className="btn-primary grievance-submit-btn"
                disabled={submitting}
              >
                {submitting ? (
                  <>
                    <Loader2 size={18} className="spin" />
                    <span>Submitting to Desk...</span>
                  </>
                ) : (
                  <>
                    <Send size={17} />
                    <span>Submit Inquiry / Grievance</span>
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
