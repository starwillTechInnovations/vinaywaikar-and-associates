import {
  BriefcaseBusiness,
  Building2,
  Check,
  FileCheck2,
  FileSpreadsheet,
  Globe2,
  Landmark,
  Laptop,
  Scale,
  TrendingUp,
} from 'lucide-react';
import { PRACTICE_AREAS } from '../data/firmData';

const CATEGORY_FILTERS = [
  { id: 'all', label: 'All Practice Areas (9)' },
  { id: 'tax', label: 'Direct Tax & Litigation' },
  { id: 'gst', label: 'GST & ITC' },
  { id: 'audit', label: 'Audits & Assurance' },
  { id: 'corporate', label: 'MCA & Trusts' },
  { id: 'advisory', label: 'Virtual CFO & Digital' },
  { id: 'nri', label: 'NRI & FEMA' },
];

const ICON_MAP = {
  'direct-tax': FileSpreadsheet,
  'gst-compliance': Landmark,
  'auditing-assurance': FileCheck2,
  'corporate-mca': Building2,
  'virtual-cfo': TrendingUp,
  'nri-taxation': Globe2,
  'tax-litigation': Scale,
  'ngo-trust': BriefcaseBusiness,
  'digital-accounting': Laptop,
};

export default function PracticeSection({ selectedCategory, onSelectCategory }) {
  const visibleAreas =
    selectedCategory === 'all'
      ? PRACTICE_AREAS
      : PRACTICE_AREAS.filter((area) => area.category === selectedCategory);

  return (
    <section id="services" className="section">
      <div className="container">
        <div className="section-header">
          <span className="eyebrow">
            <span className="eyebrow-dot" aria-hidden="true" />
            <span>Core Practice Verticals</span>
          </span>
          <h2 className="section-title">Comprehensive Chartered Accountancy Services</h2>
          <p className="section-lead">
            Nine specialized verticals covering Direct Taxation, GST Reconciliations, Statutory
            Assurance, Corporate &amp; NGO Governance, NRI Certification, and Virtual CFO Advisory.
          </p>
        </div>

        <div className="filter-bar" role="group" aria-label="Filter practice areas">
          {CATEGORY_FILTERS.map((filter) => (
            <button
              key={filter.id}
              type="button"
              className="filter-pill"
              aria-pressed={selectedCategory === filter.id}
              onClick={() => onSelectCategory(filter.id)}
            >
              {filter.label}
            </button>
          ))}
        </div>

        <div className="cards-grid">
          {visibleAreas.map((area) => {
            const Icon = ICON_MAP[area.id] ?? FileCheck2;
            return (
              <article key={area.id} className="service-card">
                <span className="card-icon-badge" aria-hidden="true">
                  <Icon size={22} />
                </span>
                <h3 className="card-title">{area.title}</h3>
                <p className="card-summary">{area.summary}</p>
                <ul className="bullet-list">
                  {area.points.map((point) => (
                    <li key={point} className="bullet-item">
                      <Check size={16} className="bullet-icon" aria-hidden="true" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
