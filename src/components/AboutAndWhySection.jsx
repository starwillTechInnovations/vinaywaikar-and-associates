import { ShieldCheck } from 'lucide-react';
import { FIRM_INFO, WHY_CHOOSE_US } from '../data/firmData';

export default function AboutAndWhySection() {
  return (
    <section id="why-us" className="section section-subtle">
      <div className="container">
        <div className="section-header">
          <span className="eyebrow">
            <span className="eyebrow-dot" aria-hidden="true" />
            <span>Why Forward-Thinking Businesses Choose Us</span>
          </span>
          <h2 className="section-title">Precision, Zero-Penalty Focus &amp; UDIN Assurance</h2>
          <p className="section-lead">
            Every engagement at {FIRM_INFO.name} is executed with strict adherence to ICAI
            standards, mandatory UDIN validation, and confidential client-data protection.
          </p>
        </div>

        <div className="pillars-grid">
          {WHY_CHOOSE_US.map((pillar) => (
            <article key={pillar.title} className="pillar-card">
              <ShieldCheck size={20} color="var(--green-700)" aria-hidden="true" />
              <h3 className="card-title">{pillar.title}</h3>
              <p className="card-summary">{pillar.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
