import { CheckCircle2, Maximize2 } from 'lucide-react';
import './FrameworkSection.css';

const CORE_VALUES = [
  {
    num: 1,
    title: 'Dignity',
    desc: 'Every individual deserves compassionate care, respect, and equal standing regardless of background.',
  },
  {
    num: 2,
    title: 'Equality',
    desc: 'Services delivered strictly without discrimination of caste, creed, gender, religion, or status.',
  },
  {
    num: 3,
    title: 'Compassion',
    desc: 'Rooted in empathy for children, women, elderly citizens, persons with disabilities, and EWS families.',
  },
  {
    num: 4,
    title: 'Inclusion',
    desc: 'Empowering marginalized communities through participation, counselling, education, and skills.',
  },
  {
    num: 5,
    title: 'Transparency',
    desc: 'Section 8 governance with 100% surplus reinvested in mission and audited annual accounts.',
  },
];

const WELFARE_EXAMPLES = [
  'Child Care, Protection & Education',
  'Women’s Empowerment & Legal Awareness',
  'Senior Citizen Social Inclusion',
  'Disability Support & Referral Services',
  'Health, Hygiene & Nutrition Camps',
  'Vocational Skill & Livelihood Training',
  'Disaster Relief & Rehabilitation',
  'Community Help & Counselling Centres',
];

export default function FrameworkSection({ infographics, onSelectImage }) {
  return (
    <section id="framework" className="framework-section">
      <div className="container">
        <div className="framework-head">
          <span className="section-pill">CONSTITUTIONAL CHARTER</span>
          <h2>Social Welfare Core Framework</h2>
          <p>
            Official visual charters and foundational principles codified inside our
            registered e-Memorandum of Association (Form INC-13).
          </p>
        </div>

        {/* Always-Visible 2-Column Poster Showcase */}
        <div className="posters-grid">
          {(infographics || []).slice(0, 2).map((poster) => (
            <button
              key={poster.id || poster.title}
              type="button"
              className="poster-card"
              onClick={() => onSelectImage(poster)}
            >
              <div className="poster-img-wrap">
                <img src={poster.imageUrl} alt={poster.title} />
              </div>
              <div className="poster-caption">
                <h3>{poster.title}</h3>
                <span className="poster-enlarge-link">
                  <Maximize2 size={13} />
                  <span>Enlarge</span>
                </span>
              </div>
            </button>
          ))}
        </div>

        {/* Unified White Card: 5 Core Values + 2x4 Examples + Quote */}
        <div className="framework-unified-card">
          <div>
            <h3 className="fw-col-title">Core Values</h3>
            <div className="core-values-list">
              {CORE_VALUES.map((item) => (
                <div key={item.num} className="core-value-item">
                  <span className="core-value-num">{item.num}</span>
                  <div>
                    <strong>{item.title}</strong>
                    <p>{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h3 className="fw-col-title">Key Welfare Focus Areas (MOA)</h3>
            <div className="examples-grid">
              {WELFARE_EXAMPLES.map((example) => (
                <div key={example} className="example-card">
                  <CheckCircle2 size={18} className="example-check" />
                  <span>{example}</span>
                </div>
              ))}
            </div>

            <blockquote className="framework-quote-box">
              <p>
                “True welfare reaches every citizen without discrimination of caste,
                creed, gender, religion, region, or economic status.”
              </p>
              <cite>— e-MOA (Form INC-13), Gaurishankar Jankalyan Foundation</cite>
            </blockquote>
          </div>
        </div>
      </div>
    </section>
  );
}
