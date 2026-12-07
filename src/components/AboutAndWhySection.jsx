import { GraduationCap, LockKeyhole, ShieldCheck } from 'lucide-react';
import { CORE_VALUES, FIRM_INFO, WHY_CHOOSE_US } from '../data/firmData';

export default function AboutAndWhySection({ showAboutDetails = true }) {
  return (
    <>
      <section id="why-us" className="section section-subtle">
        <div className="container">
          <div className="section-header">
            <span className="eyebrow">
              <span className="eyebrow-dot" aria-hidden="true" />
              <span>Why Forward-Thinking Businesses Choose Us</span>
            </span>
            <h2 className="section-title">Precision, Zero-Penalty Focus &amp; UDIN Assurance</h2>
            <p className="section-lead">
              Every engagement is executed with strict adherence to ICAI standards, mandatory UDIN
              validation, and confidential client-data protection.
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

      {showAboutDetails && (
        <section id="about" className="section">
          <div className="container about-split">
            <div>
              <span className="eyebrow">
                <span className="eyebrow-dot" aria-hidden="true" />
                <span>About the Firm &amp; Leadership</span>
              </span>
              <h2 className="section-title">
                Led by {FIRM_INFO.founder} ({FIRM_INFO.qualifications})
              </h2>
              <p className="section-lead" style={{ marginBottom: '1rem' }}>
                <strong>{FIRM_INFO.name}</strong> is a Chartered Accountancy practice dedicated to
                delivering institutional-grade taxation, statutory assurance, and Virtual CFO
                services to startups, MSMEs, corporate enterprises, NGOs, and NRIs.
              </p>
              <p className="card-summary" style={{ marginBottom: '1rem' }}>
                We bridge statutory complexity and commercial reality—combining deep statutory
                research and judicial precedents with modern digital accounting frameworks,
                encrypted document portals, and responsive virtual advisory.
              </p>

              <div className="policy-note">
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.5rem',
                    fontWeight: 700,
                    color: 'var(--blue-900)',
                    marginBottom: '0.3rem',
                  }}
                >
                  <LockKeyhole size={17} color="var(--green-700)" aria-hidden="true" />
                  <span>Privacy, Confidentiality &amp; Mandatory UDIN Policy</span>
                </div>
                <p>
                  All client records are governed by strict confidentiality under the Chartered
                  Accountants Act, 1949 and ICAI Code of Ethics, protected with SSL-encrypted
                  workflows, and validated via mandatory UDIN on every statutory certification.
                </p>
              </div>

              <div className="policy-note" style={{ borderInlineStartColor: 'var(--green-700)' }}>
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.5rem',
                    fontWeight: 700,
                    color: 'var(--blue-900)',
                    marginBottom: '0.3rem',
                  }}
                >
                  <GraduationCap size={17} color="var(--green-700)" aria-hidden="true" />
                  <span>Careers &amp; CA Articleship Trainees</span>
                </div>
                <p>
                  We welcome driven CA Article Assistants (ICAI Intermediate single/both groups
                  cleared), semi-qualified audit executives, and qualified Chartered Accountants
                  with structured CA Final study leaves and competitive ICAI stipends.
                </p>
              </div>
            </div>

            <div className="values-stack" aria-label="Core Firm Values">
              {CORE_VALUES.map((val) => (
                <div key={val.label} className="value-card">
                  <span className="value-num tabular-nums">{val.label}</span>
                  <div>
                    <h3 className="card-title" style={{ marginBottom: '0.3rem' }}>
                      {val.title}
                    </h3>
                    <p className="card-summary">{val.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
