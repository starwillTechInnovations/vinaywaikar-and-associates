import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { ENGAGEMENT_WORKFLOW, FAQ_ITEMS, SERVICE_PROCESSES } from '../data/firmData';

export default function WorkflowAndFaqSection({ showProcessTabs = false, showFaq = true }) {
  const [activeProcessId, setActiveProcessId] = useState(SERVICE_PROCESSES[0].id);
  const [openFaqIndex, setOpenFaqIndex] = useState(0);

  const activeProcess =
    SERVICE_PROCESSES.find((item) => item.id === activeProcessId) ?? SERVICE_PROCESSES[0];

  return (
    <>
      <section id="workflow" className="section">
        <div className="container">
          <div className="section-header">
            <span className="eyebrow">
              <span className="eyebrow-dot" aria-hidden="true" />
              <span>How We Work</span>
            </span>
            <h2 className="section-title">Our 4-Step Professional Engagement Workflow</h2>
            <p className="section-lead">
              A structured, transparent methodology from confidential assessment through mandatory
              UDIN-verified delivery and ongoing compliance monitoring.
            </p>
          </div>

          <div className="workflow-grid">
            {ENGAGEMENT_WORKFLOW.map((item) => (
              <article key={item.step} className="workflow-card">
                <span className="workflow-step tabular-nums">Step {item.step}</span>
                <h3 className="card-title">{item.title}</h3>
                <p className="card-summary">{item.description}</p>
              </article>
            ))}
          </div>

          {showProcessTabs && (
            <div className="tools-shell" style={{ marginTop: '2rem' }}>
              <div
                className="tablist"
                role="tablist"
                aria-label="Service-specific execution processes"
              >
                {SERVICE_PROCESSES.map((proc) => {
                  const selected = proc.id === activeProcessId;
                  return (
                    <button
                      key={proc.id}
                      type="button"
                      role="tab"
                      className="tab-button"
                      aria-selected={selected}
                      onClick={() => setActiveProcessId(proc.id)}
                    >
                      {proc.label}
                    </button>
                  );
                })}
              </div>
              <div className="tab-panel-inner">
                <h3 className="card-title" style={{ marginBottom: '0.85rem' }}>
                  {activeProcess.label} — Standard Execution Process
                </h3>
                <ol className="process-steps-list">
                  {activeProcess.steps.map((stepText, idx) => (
                    <li key={stepText} className="process-step-row">
                      <span className="process-step-num tabular-nums">{idx + 1}</span>
                      <span>{stepText}</span>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          )}
        </div>
      </section>

      {showFaq && (
        <section id="faq" className="section section-subtle">
          <div className="container">
            <div className="section-header">
              <span className="eyebrow">
                <span className="eyebrow-dot" aria-hidden="true" />
                <span>Compliance FAQ</span>
              </span>
              <h2 className="section-title">Frequently Asked Questions</h2>
              <p className="section-lead">
                Common questions on GSTR-2B Input Tax Credit, mandatory UDIN verification, tax
                regime selection, and remote advisory.
              </p>
            </div>

            <div className="faq-list">
              {FAQ_ITEMS.map((item, idx) => {
                const isOpen = openFaqIndex === idx;
                const panelId = `faq-panel-${idx}`;
                return (
                  <div key={item.q} className="faq-item">
                    <h3>
                      <button
                        type="button"
                        className="faq-trigger"
                        aria-expanded={isOpen}
                        aria-controls={panelId}
                        onClick={() => setOpenFaqIndex(isOpen ? -1 : idx)}
                      >
                        <span>{item.q}</span>
                        <ChevronDown
                          size={18}
                          className={`faq-chevron${isOpen ? ' is-open' : ''}`}
                          aria-hidden="true"
                        />
                      </button>
                    </h3>
                    <div id={panelId} className="faq-answer" hidden={!isOpen}>
                      <p>{item.a}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
