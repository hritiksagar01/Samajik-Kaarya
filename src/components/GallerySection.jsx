import { useState } from 'react';
import {
  ArrowRight,
  ChevronDown,
  ChevronUp,
  FileImage,
  Maximize2,
} from 'lucide-react';
import './GallerySection.css';

export default function GallerySection({
  gallerySection,
  gallery,
  infographicsSection,
  infographics,
  pillars,
  onSelectImage,
}) {
  const [showPosters, setShowPosters] = useState(false);

  const scrollToDocuments = () => {
    const el = document.getElementById('documents');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section id="gallery" className="section-spacer">
      <div className="container">
        <div className="section-header-center">
          <span className="stitch-badge badge-primary">
            {gallerySection?.badge || 'GRASSROOTS ACTION'}
          </span>
          <h2>{gallerySection?.title || 'Field Activity Gallery'}</h2>
          <p>{gallerySection?.subtitle}</p>
        </div>

        {/* 4-Card Horizontal Gallery Grid */}
        <div className="gallery-grid">
          {(gallery || []).map((item) => (
            <button
              key={item.id || item.title}
              type="button"
              className="stitch-card stitch-card-hover gallery-card"
              onClick={() => onSelectImage(item)}
            >
              <div className="gallery-image-box">
                <img src={item.imageUrl} alt={item.title} loading="lazy" />
                <div className="gallery-hover-overlay">
                  <Maximize2 size={24} />
                  <span>Click to Enlarge</span>
                </div>
              </div>
              <div className="gallery-card-body">
                <h3 className="gallery-card-title">{item.title}</h3>
                <div className="gallery-card-meta">
                  <span className="gallery-cat-pill">{item.category}</span>
                  <span>{item.date}</span>
                </div>
              </div>
            </button>
          ))}
        </div>

        {/* Collapsible Official Infographics Strip */}
        <div className="stitch-card infographics-strip">
          <div className="infographics-header">
            <div className="infographics-header-text">
              <span className="stitch-badge badge-secondary">
                <FileImage size={13} />
                <span>{infographicsSection?.badge || 'OFFICIAL PUBLICATIONS'}</span>
              </span>
              <h3>
                {infographicsSection?.title || 'Visual Charters & Welfare Frameworks'}
              </h3>
              <p>{infographicsSection?.description}</p>
            </div>

            <button
              type="button"
              className={showPosters ? 'btn-outline-dark' : 'btn-primary'}
              onClick={() => setShowPosters((prev) => !prev)}
            >
              <span>
                {showPosters
                  ? infographicsSection?.hideLabel || 'Hide Infographics'
                  : infographicsSection?.showLabel || 'View Official Posters'}
              </span>
              {showPosters ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
            </button>
          </div>

          {showPosters && (
            <div className="infographics-grid">
              {(infographics || []).map((poster) => (
                <button
                  key={poster.id || poster.title}
                  type="button"
                  className="infographic-card"
                  onClick={() => onSelectImage(poster)}
                >
                  <div className="infographic-image-wrap">
                    <img src={poster.imageUrl} alt={poster.title} />
                  </div>
                  <div className="infographic-card-footer">
                    <strong>{poster.title}</strong>
                    <span>Enlarge →</span>
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>

        {/* 6 Core Pillars Quick Strip */}
        <div className="stitch-card pillars-strip">
          <div className="pillars-strip-head">
            <h3>Six Core Pillars of Our Mandate</h3>
            <span className="stitch-badge badge-primary">e-MOA Clause 3(a)</span>
          </div>

          <div className="pillars-grid">
            {(pillars || []).map((pillar) => (
              <div key={pillar.id || pillar.number} className="pillar-card">
                <span className="pillar-number">{pillar.number}</span>
                <h4>{pillar.title}</h4>
                <p>{pillar.description}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="gallery-bottom-cta">
          <button
            type="button"
            className="btn-outline-dark"
            onClick={scrollToDocuments}
          >
            <span>
              {gallerySection?.bottomCta || 'View Official Dossier & File Inquiries'}
            </span>
            <ArrowRight size={17} />
          </button>
        </div>
      </div>
    </section>
  );
}
