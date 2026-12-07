import { Check } from 'lucide-react';
import { INDUSTRIES } from '../data/firmData';

export default function IndustriesSection() {
  return (
    <section id="industries" className="section section-blue">
      <div className="container">
        <div className="section-header">
          <span className="eyebrow eyebrow-dark">
            <span className="eyebrow-dot" aria-hidden="true" />
            <span>Industries We Serve</span>
          </span>
          <h2 className="section-title">Sector-Specific Compliance &amp; Financial Advisory</h2>
          <p className="section-lead">
            Domain-tuned accounting standards, statutory audits, and tax structuring tailored for
            India&apos;s core growth sectors.
          </p>
        </div>

        <div className="industries-grid">
          {INDUSTRIES.map((sector) => (
            <article key={sector.id} className="industry-card">
              <span className="industry-tag">{sector.tag}</span>
              <h3 className="card-title">{sector.title}</h3>
              <p className="card-summary">{sector.summary}</p>
              <ul className="bullet-list">
                {sector.points.map((point) => (
                  <li key={point} className="bullet-item">
                    <Check size={16} className="bullet-icon" aria-hidden="true" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
