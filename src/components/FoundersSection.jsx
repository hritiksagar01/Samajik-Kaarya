import { ExternalLink } from 'lucide-react';
import './FoundersSection.css';

function getInitials(name = '') {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0].toUpperCase())
    .join('');
}

export default function FoundersSection({ leadership }) {
  const members = leadership?.members || [];

  return (
    <section id="leadership" className="founders-section">
      <div className="container">
        <div className="founders-head">
          <span className="section-pill">LEADERSHIP</span>
          <h2>{leadership?.title || 'Our Founders & Directors'}</h2>
          <p>
            {leadership?.subtitle ||
              'Committed stewards overseeing ethical governance, statutory compliance, and grassroots execution under the Companies Act, 2013.'}
          </p>
        </div>

        <div className={`founders-grid ${members.length === 2 ? 'founders-grid-2' : ''}`}>
          {members.map((member, idx) => (
            <article key={member.id || member.name} className="founder-card">
              {member.imageUrl ? (
                <img
                  src={member.imageUrl}
                  alt={member.name}
                  className="founder-avatar-img"
                  loading="lazy"
                />
              ) : (
                <div className={`founder-avatar-monogram founder-bg-${idx % 3}`}>
                  {getInitials(member.name)}
                </div>
              )}
              <h3>{member.name}</h3>
              <span className="founder-role-pill">{member.role}</span>
              <div className="founder-location">
                {member.din} • {member.location}
              </div>
              <p className="founder-bio">{member.bio}</p>
            </article>
          ))}
        </div>

        <div className="founders-cta-wrap">
          <button
            type="button"
            className="btn-primary"
            onClick={() =>
              document.getElementById('documents')?.scrollIntoView({ behavior: 'smooth' })
            }
          >
            <span>View Official Registration Dossier</span>
            <ExternalLink size={16} />
          </button>
        </div>
      </div>
    </section>
  );
}
