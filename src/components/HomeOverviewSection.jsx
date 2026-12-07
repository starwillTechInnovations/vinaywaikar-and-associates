import { ArrowRight, Briefcase, Calculator, CalendarCheck, FileCheck2, ShieldCheck } from 'lucide-react';

const DESTINATIONS = [
  {
    path: '/services',
    icon: FileCheck2,
    title: '9 Core Practice Verticals',
    desc: 'Direct Tax, GST Reconciliations, Statutory Audits, MCA Filings, Virtual CFO & NRI Form 15CA/15CB.',
    cta: 'View All Services',
  },
  {
    path: '/about',
    icon: ShieldCheck,
    title: 'About Us & Industries Served',
    desc: 'Peer-reviewed CA standards, UDIN assurance, and sector expertise across Manufacturing, IT, Real Estate & Healthcare.',
    cta: 'Explore Firm Profile',
  },
  {
    path: '/tax-tools',
    icon: Calculator,
    title: 'Interactive Tax Calculators',
    desc: 'Compare Old vs. New Tax Regime, compute CGST/SGST/IGST splits, and estimate Section 10(13A) HRA exemption.',
    cta: 'Open Tax Tools',
  },
  {
    path: '/tax-calendar',
    icon: CalendarCheck,
    title: 'Statutory Tax Calendar 2025',
    desc: 'Monthly, quarterly, and annual due dates for GST, Income Tax, Advance Tax, TDS/TCS, and ROC filings.',
    cta: 'Check Deadlines',
  },
  {
    path: '/careers',
    icon: Briefcase,
    title: 'Careers & Articleship',
    desc: 'Openings for CA Articleship Trainees, Semi-Qualified Audit Executives, and Qualified Chartered Accountants.',
    cta: 'View Openings',
  },
];

export default function HomeOverviewSection({ onNavigate }) {
  return (
    <section className="section section-subtle">
      <div className="container">
        <div className="section-header">
          <span className="eyebrow">
            <span className="eyebrow-dot" aria-hidden="true" />
            <span>Explore Dedicated Practice Pages</span>
          </span>
          <h2 className="section-title">Focused Advisory, Tools &amp; Compliance Resources</h2>
          <p className="section-lead">
            Navigate directly to the service vertical, interactive tax calculator, or statutory
            compliance desk you need.
          </p>
        </div>

        <div className="quick-links-grid">
          {DESTINATIONS.map((item) => {
            const Icon = item.icon;
            return (
              <a
                key={item.path}
                href={item.path}
                className="quick-link-card"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate?.(item.path);
                }}
              >
                <span className="card-icon-badge" aria-hidden="true">
                  <Icon size={18} />
                </span>
                <h3 className="card-title">{item.title}</h3>
                <p className="card-summary">{item.desc}</p>
                <span className="quick-link-cta">
                  <span>{item.cta}</span>
                  <ArrowRight size={14} aria-hidden="true" />
                </span>
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
