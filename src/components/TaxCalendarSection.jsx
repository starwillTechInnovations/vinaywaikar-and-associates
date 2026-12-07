import { useState } from 'react';
import { TAX_CALENDAR_ITEMS } from '../data/firmData';

const CALENDAR_CATEGORIES = ['All', 'GST', 'Income Tax', 'TDS / TCS', 'MCA / ROC'];

export default function TaxCalendarSection() {
  const [selectedCat, setSelectedCat] = useState('All');

  const rows =
    selectedCat === 'All'
      ? TAX_CALENDAR_ITEMS
      : TAX_CALENDAR_ITEMS.filter((item) => item.category === selectedCat);

  return (
    <section id="tax-calendar" className="section">
      <div className="container">
        <div className="section-header">
          <span className="eyebrow">
            <span className="eyebrow-dot" aria-hidden="true" />
            <span>Statutory Tax Due Date Calendar</span>
          </span>
          <h2 className="section-title">Key Regulatory &amp; Compliance Deadlines</h2>
          <p className="section-lead">
            Track monthly, quarterly, and annual statutory due dates across the Income Tax Act,
            CGST Act, TDS/TCS rules, and Companies Act (ROC AOC-4 / MGT-7).
          </p>
        </div>

        <div className="filter-bar" role="group" aria-label="Filter tax calendar by act">
          {CALENDAR_CATEGORIES.map((category) => (
            <button
              key={category}
              type="button"
              className="filter-pill"
              aria-pressed={selectedCat === category}
              onClick={() => setSelectedCat(category)}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="calendar-table-wrap">
          <table className="calendar-table">
            <caption>
              Statutory Compliance Schedule ({selectedCat === 'All' ? 'All Acts' : selectedCat})
            </caption>
            <thead>
              <tr>
                <th scope="col">Compliance Act</th>
                <th scope="col">Due Date</th>
                <th scope="col">Filing / Return</th>
                <th scope="col">Scope &amp; Applicability</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((item) => (
                <tr key={item.title}>
                  <td>
                    <span className="calendar-badge">{item.category}</span>
                  </td>
                  <td className="tabular-nums">
                    <strong>{item.dueDate}</strong>
                  </td>
                  <td>
                    <strong>{item.title}</strong>
                  </td>
                  <td>{item.detail}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
