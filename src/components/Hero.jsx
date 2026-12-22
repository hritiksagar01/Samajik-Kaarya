import { useEffect, useState } from 'react';
import { ArrowRight, ChevronDown, ChevronLeft, ChevronRight } from 'lucide-react';
import './Hero.css';

export default function Hero({ hero, gallery, onOpenContact }) {
  const slides = [
    {
      badge: hero?.badge || 'GRASSROOTS ACTION',
      title: (hero?.title || 'Compassionate Service. Lasting Social Impact Across India.').replace(/\n/g, ' '),
      subtitle:
        hero?.subtitle ||
        'An MCA-licensed Section 8 Non-Profit Company dedicated to uplifting children, women, senior citizens, persons with disabilities, and underserved communities.',
      ctaLabel: 'Join Our Mission',
      ctaAction: () => onOpenContact('Volunteer / Join Foundation'),
      imageUrl: hero?.imageUrl || '/images/hero-community.jpg',
    },
    {
      badge: 'WOMEN & CHILD WELFARE',
      title: 'Education, Skill Building & Inclusive Dignity For All.',
      subtitle:
        'Operating without discrimination of caste, creed, gender, religion, region, or economic status — empowering families across Uttar Pradesh and India.',
      ctaLabel: 'Explore Our Work',
      ctaAction: () =>
        document.getElementById('work')?.scrollIntoView({ behavior: 'smooth' }),
      imageUrl: gallery?.[1]?.imageUrl || '/images/purpose-photo.jpg',
    },
    {
      badge: 'STATUTORY TRANSPARENCY',
      title: 'MCA Licensed Section 8 Foundation • Direct Citizen Desk.',
      subtitle:
        'Registered in Sant Ravidas Nagar (Bhadohi), UP (Licence No. 191883). File a welfare inquiry, legal awareness request, or CSR partnership proposal.',
      ctaLabel: 'File An Inquiry',
      ctaAction: () => onOpenContact('Human Rights Violation / Grievance'),
      imageUrl: gallery?.[0]?.imageUrl || '/images/gallery-1.jpg',
    },
  ];

  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % slides.length);
    }, 6500);
    return () => window.clearInterval(timer);
  }, [slides.length]);

  const current = slides[activeIndex];

  const goPrev = () =>
    setActiveIndex((prev) => (prev - 1 + slides.length) % slides.length);
  const goNext = () => setActiveIndex((prev) => (prev + 1) % slides.length);

  return (
    <section id="hero" className="hero-slider-section">
      {slides.map((slide, idx) => (
        <img
          key={slide.badge}
          src={slide.imageUrl}
          alt={slide.title}
          className={`hero-slide-bg ${idx === activeIndex ? 'active' : ''}`}
        />
      ))}
      <div className="hero-slide-overlay" />

      <div className="hero-slider-inner">
        <div key={activeIndex} className="hero-glass-card">
          <span className="hero-tag-badge">{current.badge}</span>
          <h1>{current.title}</h1>
          <p>{current.subtitle}</p>
          <button
            type="button"
            className="btn-gold"
            onClick={current.ctaAction}
          >
            <span>{current.ctaLabel}</span>
            <ArrowRight size={17} />
          </button>
        </div>
      </div>

      <button
        type="button"
        className="hero-arrow hero-arrow-prev"
        aria-label="Previous slide"
        onClick={goPrev}
      >
        <ChevronLeft size={22} />
      </button>

      <button
        type="button"
        className="hero-arrow hero-arrow-next"
        aria-label="Next slide"
        onClick={goNext}
      >
        <ChevronRight size={22} />
      </button>

      <div className="hero-dots" role="tablist" aria-label="Hero slides">
        {slides.map((slide, idx) => (
          <button
            key={slide.badge}
            type="button"
            role="tab"
            aria-selected={idx === activeIndex}
            aria-label={`Slide ${idx + 1}`}
            className={`hero-dot-btn ${idx === activeIndex ? 'active' : ''}`}
            onClick={() => setActiveIndex(idx)}
          />
        ))}
      </div>

      <button
        type="button"
        className="hero-scroll-down"
        aria-label="Scroll to Our Impact"
        onClick={() =>
          document.getElementById('purpose')?.scrollIntoView({ behavior: 'smooth' })
        }
      >
        <ChevronDown size={22} />
      </button>
    </section>
  );
}
