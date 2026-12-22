import { ArrowRight } from 'lucide-react';
import './ActionCardsSection.css';

export default function ActionCardsSection({ gallery, onOpenContact }) {
  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const cards = [
    {
      variant: 'navy',
      title: 'Who we are',
      description:
        'An MCA-licensed Section 8 Non-Profit Company (CIN: U88900UP2026NPL252577) formed solely for charitable and public social welfare, with zero dividends paid to members.',
      imageUrl: gallery?.[3]?.imageUrl || '/images/gallery-4.jpg',
      onClick: () => scrollTo('documents'),
    },
    {
      variant: 'terra',
      title: 'What we do',
      description:
        'Child education & nutrition drives, women’s skill workshops, senior citizen & PwD care, hygiene & health camps, social counselling, and rapid disaster relief.',
      imageUrl: gallery?.[0]?.imageUrl || '/images/gallery-1.jpg',
      onClick: () => scrollTo('framework'),
    },
    {
      variant: 'ochre',
      title: 'Where we work',
      description:
        'Headquartered in Sant Ravidas Nagar (Bhadohi), Uttar Pradesh — with a registered Pan-India territorial mandate under Clause 4 of our e-MOA (INC-13).',
      imageUrl: gallery?.[1]?.imageUrl || '/images/gallery-2.jpg',
      onClick: () => onOpenContact('Community Welfare & Outreach'),
    },
  ];

  return (
    <section id="work" className="action-cards-section">
      <div className="container">
        <div className="action-cards-grid">
          {cards.map((card) => (
            <article key={card.title} className={`action-card action-card-${card.variant}`}>
              <div className="action-card-photo">
                <img src={card.imageUrl} alt={card.title} loading="lazy" />
              </div>
              <div className="action-card-body">
                <h3>{card.title}</h3>
                <p>{card.description}</p>
                <div className="action-card-divider" />
                <button
                  type="button"
                  className="action-card-link"
                  onClick={card.onClick}
                >
                  <span>KNOW MORE</span>
                  <ArrowRight size={16} />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
