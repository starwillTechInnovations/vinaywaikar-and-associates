import {
  ArrowRight,
  Calculator,
  Calendar,
  CalendarCheck,
  ChevronRight,
  CheckCircle2,
  ShieldCheck,
} from 'lucide-react';
import { FIRM_INFO } from '../data/firmData';

export default function HeroSection({ onNavigate }) {
  const go = (event, path) => {
    event.preventDefault();
    onNavigate?.(path);
  };

  return (
    <section id="home" className="hero-one-screen">
      <div className="hero-bg-media" aria-hidden="true">
        <img
          src="/hero-office.jpg"
          alt=""
          className="hero-bg-img"
          fetchPriority="high"
        />
        <div className="hero-bg-scrim" />
      </div>

      <div className="container hero-inner">
        <div>
          <span className="eyebrow">
            <span className="eyebrow-dot" aria-hidden="true" />
            <span>CHARTERED ACCOUNTANTS</span>
            <span className="eyebrow-accent">• TAX • AUDIT • ADVISORY</span>
          </span>

          <h1 id="main-heading" tabIndex={-1} className="hero-title">
            Professional Expertise.
            <br />
            Practical Solutions.
            <br />
            <span className="hero-title-accent">Reliable Advisory.</span>
          </h1>

          <div className="hero-copy">
            <p>
              <strong>{FIRM_INFO.name}</strong> is a premier CA Firm in Pune providing
              institutional-grade <strong>Audit Services</strong>, expert guidance as your trusted{' '}
              <strong>Tax Consultant</strong> and certified <strong>GST Consultant</strong>,
              alongside comprehensive corporate <strong>Accounting &amp; Virtual CFO Services</strong>.
            </p>
            <p>
              We combine technical statutory precision with practical business understanding to help
              startups, MSMEs, corporates, NGOs, and NRIs remain compliant and ready for growth.
            </p>
          </div>

          <div className="hero-actions">
            <a
              className="btn btn-green"
              href="/book-consultation"
              onClick={(e) => go(e, '/book-consultation')}
            >
              <Calendar size={16} aria-hidden="true" />
              <span>Book a Consultation</span>
              <ArrowRight size={15} aria-hidden="true" />
            </a>
            <a
              className="btn btn-outline-dark"
              href="/services"
              onClick={(e) => go(e, '/services')}
            >
              <span>Explore Our Services</span>
              <ChevronRight size={15} aria-hidden="true" />
            </a>
          </div>

          <div className="hero-strip">
            <div className="hero-stat">
              <strong>9+</strong>
              <span>Practice Verticals</span>
            </div>
            <div className="hero-stat">
              <strong>100%</strong>
              <span>Mandatory UDIN Verified</span>
            </div>
            <div className="hero-stat">
              <strong>ICAI</strong>
              <span>Peer-Reviewed Standards</span>
            </div>
          </div>
        </div>

        <aside className="hero-desk-card" aria-label="Quick Client Access">
          <div className="hero-desk-header">
            <h2 className="hero-desk-title">Quick Advisory Access</h2>
            <span className="status-chip">
              <ShieldCheck size={13} aria-hidden="true" />
              <span>UDIN Active</span>
            </span>
          </div>

          <div className="hero-desk-list">
            <a
              className="hero-desk-item"
              href="/services"
              onClick={(e) => go(e, '/services')}
            >
              <CheckCircle2 size={16} aria-hidden="true" />
              <span>Direct Tax, GST &amp; Statutory Audits</span>
            </a>
            <a
              className="hero-desk-item"
              href="/tax-tools"
              onClick={(e) => go(e, '/tax-tools')}
            >
              <Calculator size={16} aria-hidden="true" />
              <span>Old vs. New Tax, GST &amp; HRA Calculators</span>
            </a>
            <a
              className="hero-desk-item"
              href="/tax-calendar"
              onClick={(e) => go(e, '/tax-calendar')}
            >
              <CalendarCheck size={16} aria-hidden="true" />
              <span>Statutory Tax Due Date Calendar 2025</span>
            </a>
            <a
              className="hero-desk-item"
              href="/book-consultation"
              onClick={(e) => go(e, '/book-consultation')}
            >
              <Calendar size={16} aria-hidden="true" />
              <span>Schedule Office, Call, or Google Meet Review</span>
            </a>
          </div>
        </aside>
      </div>
    </section>
  );
}
