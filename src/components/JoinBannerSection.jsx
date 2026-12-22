import './JoinBannerSection.css';

export default function JoinBannerSection({ onOpenContact }) {
  return (
    <section id="join-us" className="join-banner-section">
      <div className="container">
        <div className="join-banner-inner">
          <span className="section-pill section-pill-dark">GET INVOLVED</span>
          <h2>Come Join Us</h2>
          <p>
            Be part of an accountable, Section 8 non-profit mission uplifting children,
            women, senior citizens, and vulnerable families across Uttar Pradesh and
            India. Volunteer your time, collaborate via CSR, or submit a citizen query.
          </p>
          <div className="join-banner-actions">
            <button
              type="button"
              className="btn-primary join-btn-primary"
              onClick={() => onOpenContact('Volunteer / Join Foundation')}
            >
              JOIN OUR TEAM
            </button>
            <button
              type="button"
              className="btn-outline join-btn-outline"
              onClick={() => onOpenContact('Human Rights Violation / Grievance')}
            >
              FILE AN INQUIRY
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
