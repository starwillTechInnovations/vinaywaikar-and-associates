import { FIRM_INFO, PRACTICE_AREAS } from '../data/firmData';

export default function Footer({ onNavigate, onSelectServiceCategory }) {
  const year = new Date().getFullYear();

  const go = (event, path, extra) => {
    event.preventDefault();
    extra?.();
    onNavigate?.(path);
  };

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <h2 className="footer-heading" style={{ fontSize: '0.98rem', color: '#ffffff' }}>
              {FIRM_INFO.name}
            </h2>
            <p style={{ fontSize: '0.825rem', color: '#cfe0f5', marginBottom: '0.6rem' }}>
              {FIRM_INFO.tagline}. Institutional-grade Direct Tax, GST, Statutory Audits, Corporate
              MCA Filings, NRI Certification, and Virtual CFO Advisory.
            </p>
            <p style={{ fontSize: '0.76rem', color: 'var(--green-300)', fontWeight: 600 }}>
              ICAI Registered • Peer-Reviewed Standards • Mandatory UDIN Verified
            </p>
          </div>

          <div>
            <h3 className="footer-heading">Practice Areas</h3>
            <ul className="footer-links">
              {PRACTICE_AREAS.slice(0, 6).map((area) => (
                <li key={area.id}>
                  <a
                    href="/services"
                    onClick={(e) =>
                      go(e, '/services', () => onSelectServiceCategory?.(area.category))
                    }
                  >
                    {area.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="footer-heading">Navigation &amp; Tools</h3>
            <ul className="footer-links">
              <li>
                <a href="/about" onClick={(e) => go(e, '/about')}>
                  About Us &amp; Industries
                </a>
              </li>
              <li>
                <a href="/tax-tools" onClick={(e) => go(e, '/tax-tools')}>
                  Old vs. New, GST &amp; HRA Calculators
                </a>
              </li>
              <li>
                <a href="/tax-calendar" onClick={(e) => go(e, '/tax-calendar')}>
                  Statutory Tax Calendar 2025
                </a>
              </li>
              <li>
                <a href="/careers" onClick={(e) => go(e, '/careers')}>
                  Careers &amp; Articleship
                </a>
              </li>
              <li>
                <a href="/book-consultation" onClick={(e) => go(e, '/book-consultation')}>
                  Book Consultation
                </a>
              </li>
              <li>
                <a href="/contact" onClick={(e) => go(e, '/contact')}>
                  Contact Office
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="footer-heading">Office &amp; Direct Desk</h3>
            <ul className="footer-links">
              <li>
                <a href={FIRM_INFO.mapUrl} target="_blank" rel="noopener noreferrer">
                  {FIRM_INFO.address}
                </a>
              </li>
              <li>
                <a href={FIRM_INFO.phoneHref} className="tabular-nums">
                  {FIRM_INFO.phone}
                </a>
              </li>
              <li>
                <a href={`mailto:${FIRM_INFO.email}`}>{FIRM_INFO.email}</a>
              </li>
              <li>{FIRM_INFO.hours}</li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <span>
            &copy; {year} {FIRM_INFO.name}. All rights reserved.
          </span>
          <span>
            Governed by ICAI Code of Ethics &amp; Chartered Accountants Act, 1949 • Mandatory UDIN
            Verified
          </span>
        </div>
      </div>
    </footer>
  );
}
