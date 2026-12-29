import { useMemo, useRef, useState } from 'react';
import { Calculator, CheckCircle2, Percent, ReceiptIndianRupee } from 'lucide-react';

const formatINR = (amount) =>
  new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(Math.max(0, Math.round(amount)));

function computeNewRegimeTax(grossIncome, isSalaried) {
  const stdDed = isSalaried ? 75000 : 0;
  const taxable = Math.max(0, grossIncome - stdDed);

  const slabs = [
    [400000, 0],
    [800000, 0.05],
    [1200000, 0.1],
    [1600000, 0.15],
    [2000000, 0.2],
    [2400000, 0.25],
    [Infinity, 0.3],
  ];

  let prev = 0;
  let slabTax = 0;
  for (const [limit, rate] of slabs) {
    if (taxable > prev) {
      slabTax += (Math.min(taxable, limit) - prev) * rate;
      prev = limit;
    }
  }

  // Section 87A rebate up to Rs. 12L taxable income (FY 2025-26)
  let taxAfterRebate = taxable <= 1200000 ? 0 : slabTax;
  if (taxable > 1200000 && taxable <= 1275000) {
    taxAfterRebate = Math.min(taxAfterRebate, taxable - 1200000);
  }

  const cess = taxAfterRebate * 0.04;
  return { taxable, stdDed, totalTax: taxAfterRebate + cess };
}

function computeOldRegimeTax(grossIncome, isSalaried, deductions80C, otherDeductions) {
  const stdDed = isSalaried ? 50000 : 0;
  const capped80C = Math.min(150000, Math.max(0, deductions80C));
  const totalDed = stdDed + capped80C + Math.max(0, otherDeductions);
  const taxable = Math.max(0, grossIncome - totalDed);

  let slabTax = 0;
  if (taxable > 250000) slabTax += (Math.min(taxable, 500000) - 250000) * 0.05;
  if (taxable > 500000) slabTax += (Math.min(taxable, 1000000) - 500000) * 0.2;
  if (taxable > 1000000) slabTax += (taxable - 1000000) * 0.3;

  const taxAfterRebate = taxable <= 500000 ? 0 : slabTax;
  const cess = taxAfterRebate * 0.04;
  return { taxable, totalDed, totalTax: taxAfterRebate + cess };
}

const TABS = [
  { id: 'regime', label: 'Old vs. New Tax Regime', icon: Calculator },
  { id: 'gst', label: 'GST Forward & Reverse', icon: Percent },
  { id: 'hra', label: 'HRA Exemption (u/s 10(13A))', icon: ReceiptIndianRupee },
];

export default function TaxToolsSection() {
  const [activeTab, setActiveTab] = useState('regime');
  const tabRefs = useRef([]);

  // Income Tax Comparator state
  const [grossIncome, setGrossIncome] = useState('1450000');
  const [isSalaried, setIsSalaried] = useState(true);
  const [deduction80C, setDeduction80C] = useState('150000');
  const [otherDeductions, setOtherDeductions] = useState('125000');

  // GST Calculator state
  const [gstAmount, setGstAmount] = useState('100000');
  const [gstRate, setGstRate] = useState('18');
  const [gstMode, setGstMode] = useState('exclusive');
  const [supplyType, setSupplyType] = useState('intra');

  // HRA Calculator state
  const [basicSalary, setBasicSalary] = useState('720000');
  const [hraReceived, setHraReceived] = useState('288000');
  const [rentPaid, setRentPaid] = useState('300000');
  const [isMetro, setIsMetro] = useState('metro');

  const regimeResult = useMemo(() => {
    const income = Number(grossIncome) || 0;
    const d80c = Number(deduction80C) || 0;
    const dOther = Number(otherDeductions) || 0;
    const newR = computeNewRegimeTax(income, isSalaried);
    const oldR = computeOldRegimeTax(income, isSalaried, d80c, dOther);
    const diff = oldR.totalTax - newR.totalTax;
    const recommended =
      Math.abs(diff) < 1 ? 'Either Regime (Equal Tax)' : diff > 0 ? 'New Regime' : 'Old Regime';
    return { newR, oldR, savings: Math.abs(diff), recommended };
  }, [grossIncome, isSalaried, deduction80C, otherDeductions]);

  const gstResult = useMemo(() => {
    const amt = Math.max(0, Number(gstAmount) || 0);
    const rate = Number(gstRate) || 0;
    let base = amt;
    let totalGst = 0;
    let gross = amt;

    if (gstMode === 'exclusive') {
      totalGst = (amt * rate) / 100;
      gross = amt + totalGst;
    } else {
      base = amt / (1 + rate / 100);
      totalGst = amt - base;
      gross = amt;
    }

    return { base, totalGst, gross, halfGst: totalGst / 2, rate };
  }, [gstAmount, gstRate, gstMode]);

  const hraResult = useMemo(() => {
    const basic = Math.max(0, Number(basicSalary) || 0);
    const hra = Math.max(0, Number(hraReceived) || 0);
    const rent = Math.max(0, Number(rentPaid) || 0);
    const pctRule = basic * (isMetro === 'metro' ? 0.5 : 0.4);
    const rentExcess = Math.max(0, rent - basic * 0.1);
    const exempt = Math.min(hra, pctRule, rentExcess);
    const taxable = Math.max(0, hra - exempt);
    return { hra, pctRule, rentExcess, exempt, taxable };
  }, [basicSalary, hraReceived, rentPaid, isMetro]);

  const handleTabKeyDown = (event, index) => {
    let nextIndex = null;
    if (event.key === 'ArrowRight') nextIndex = (index + 1) % TABS.length;
    else if (event.key === 'ArrowLeft') nextIndex = (index - 1 + TABS.length) % TABS.length;
    else if (event.key === 'Home') nextIndex = 0;
    else if (event.key === 'End') nextIndex = TABS.length - 1;

    if (nextIndex !== null) {
      event.preventDefault();
      setActiveTab(TABS[nextIndex].id);
      tabRefs.current[nextIndex]?.focus();
    }
  };

  return (
    <section id="tax-tools" className="section section-subtle">
      <div className="container">
        <div className="section-header">
          <span className="eyebrow">
            <span className="eyebrow-dot" aria-hidden="true" />
            <span>Interactive Client Tax Tools</span>
          </span>
          <h2 className="section-title">Tax Calculators &amp; Regime Comparators</h2>
          <p className="section-lead">
            Estimate your tax liability across Old vs. New Regimes, split CGST/SGST/IGST, and
            compute Section 10(13A) HRA exemptions before your consultation.
          </p>
        </div>

        <div className="tools-shell">
          <div className="tablist" role="tablist" aria-label="Interactive tax calculators">
            {TABS.map((tab, idx) => {
              const Icon = tab.icon;
              const selected = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  ref={(el) => {
                    tabRefs.current[idx] = el;
                  }}
                  id={`tab-${tab.id}`}
                  type="button"
                  role="tab"
                  className="tab-button"
                  aria-selected={selected}
                  tabIndex={selected ? 0 : -1}
                  onClick={() => setActiveTab(tab.id)}
                  onKeyDown={(e) => handleTabKeyDown(e, idx)}
                >
                  <Icon size={17} aria-hidden="true" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>

          <div
            role="tabpanel"
            aria-labelledby="tab-regime"
            hidden={activeTab !== 'regime'}
            tabIndex={activeTab === 'regime' ? 0 : undefined}
          >
            <div className="tab-panel-inner calc-grid">
              <div className="calc-fields">
                <div className="field">
                  <label className="field-label" htmlFor="calc-gross-income">
                    Annual Gross Income (₹)
                  </label>
                  <input
                    id="calc-gross-income"
                    className="input-control tabular-nums"
                    type="text"
                    inputMode="numeric"
                    value={grossIncome}
                    onChange={(e) => setGrossIncome(e.target.value.replace(/[^\d]/g, ''))}
                  />
                </div>

                <fieldset className="radio-group">
                  <legend>Taxpayer Category</legend>
                  <label className="radio-option">
                    <input
                      type="radio"
                      name="taxpayer-type"
                      checked={isSalaried}
                      onChange={() => setIsSalaried(true)}
                    />
                    <span>Salaried / Pensioner</span>
                  </label>
                  <label className="radio-option">
                    <input
                      type="radio"
                      name="taxpayer-type"
                      checked={!isSalaried}
                      onChange={() => setIsSalaried(false)}
                    />
                    <span>Business / Professional</span>
                  </label>
                </fieldset>

                <div className="field">
                  <label className="field-label" htmlFor="calc-80c">
                    Section 80C Deductions (Old Regime, max ₹1,50,000)
                  </label>
                  <input
                    id="calc-80c"
                    className="input-control tabular-nums"
                    type="text"
                    inputMode="numeric"
                    value={deduction80C}
                    onChange={(e) => setDeduction80C(e.target.value.replace(/[^\d]/g, ''))}
                  />
                </div>

                <div className="field">
                  <label className="field-label" htmlFor="calc-other-ded">
                    HRA, 80D, Home Loan Interest &amp; NPS (Old Regime)
                  </label>
                  <input
                    id="calc-other-ded"
                    className="input-control tabular-nums"
                    type="text"
                    inputMode="numeric"
                    value={otherDeductions}
                    onChange={(e) => setOtherDeductions(e.target.value.replace(/[^\d]/g, ''))}
                  />
                </div>
              </div>

              <div className="calc-result-card" aria-live="polite">
                <div className="calc-verdict">
                  <CheckCircle2 size={18} aria-hidden="true" />
                  <span>
                    Recommended: {regimeResult.recommended}
                    {regimeResult.savings >= 1
                      ? ` (Saves ${formatINR(regimeResult.savings)})`
                      : ''}
                  </span>
                </div>

                <div className="calc-row">
                  <span>New Regime Taxable Income</span>
                  <strong className="tabular-nums">{formatINR(regimeResult.newR.taxable)}</strong>
                </div>
                <div className="calc-row calc-row-highlight">
                  <span>New Regime Tax (incl. 4% Cess)</span>
                  <strong className="tabular-nums">{formatINR(regimeResult.newR.totalTax)}</strong>
                </div>
                <div className="calc-row">
                  <span>Old Regime Taxable Income</span>
                  <strong className="tabular-nums">{formatINR(regimeResult.oldR.taxable)}</strong>
                </div>
                <div className="calc-row calc-row-highlight">
                  <span>Old Regime Tax (incl. 4% Cess)</span>
                  <strong className="tabular-nums">{formatINR(regimeResult.oldR.totalTax)}</strong>
                </div>
                <p className="field-hint" style={{ color: '#cfe0f5' }}>
                  Illustrative FY 2025-26 comparison for resident individuals below 60 years.
                  Surcharge above ₹50L &amp; special-rate capital gains assessed separately.
                </p>
              </div>
            </div>
          </div>

          <div
            role="tabpanel"
            aria-labelledby="tab-gst"
            hidden={activeTab !== 'gst'}
            tabIndex={activeTab === 'gst' ? 0 : undefined}
          >
            <div className="tab-panel-inner calc-grid">
              <div className="calc-fields">
                <div className="field">
                  <label className="field-label" htmlFor="gst-amount">
                    Invoice / Transaction Amount (₹)
                  </label>
                  <input
                    id="gst-amount"
                    className="input-control tabular-nums"
                    type="text"
                    inputMode="numeric"
                    value={gstAmount}
                    onChange={(e) => setGstAmount(e.target.value.replace(/[^\d.]/g, ''))}
                  />
                </div>

                <fieldset className="radio-group">
                  <legend>Calculation Mode</legend>
                  <label className="radio-option">
                    <input
                      type="radio"
                      name="gst-mode"
                      checked={gstMode === 'exclusive'}
                      onChange={() => setGstMode('exclusive')}
                    />
                    <span>Forward (Add GST)</span>
                  </label>
                  <label className="radio-option">
                    <input
                      type="radio"
                      name="gst-mode"
                      checked={gstMode === 'inclusive'}
                      onChange={() => setGstMode('inclusive')}
                    />
                    <span>Reverse (Extract GST)</span>
                  </label>
                </fieldset>

                <fieldset className="radio-group">
                  <legend>GST Slab Rate</legend>
                  {['5', '12', '18', '28'].map((rate) => (
                    <label key={rate} className="radio-option">
                      <input
                        type="radio"
                        name="gst-rate"
                        checked={gstRate === rate}
                        onChange={() => setGstRate(rate)}
                      />
                      <span>{rate}%</span>
                    </label>
                  ))}
                </fieldset>

                <fieldset className="radio-group">
                  <legend>Supply Type</legend>
                  <label className="radio-option">
                    <input
                      type="radio"
                      name="gst-supply"
                      checked={supplyType === 'intra'}
                      onChange={() => setSupplyType('intra')}
                    />
                    <span>Intra-State (CGST + SGST)</span>
                  </label>
                  <label className="radio-option">
                    <input
                      type="radio"
                      name="gst-supply"
                      checked={supplyType === 'inter'}
                      onChange={() => setSupplyType('inter')}
                    />
                    <span>Inter-State (IGST)</span>
                  </label>
                </fieldset>
              </div>

              <div className="calc-result-card" aria-live="polite">
                <div className="calc-verdict">
                  <CheckCircle2 size={18} aria-hidden="true" />
                  <span>
                    {gstMode === 'exclusive' ? 'GST Exclusive Breakdown' : 'GST Inclusive Breakdown'}{' '}
                    ({gstResult.rate}%)
                  </span>
                </div>

                <div className="calc-row">
                  <span>Taxable Base Value</span>
                  <strong className="tabular-nums">{formatINR(gstResult.base)}</strong>
                </div>
                {supplyType === 'intra' ? (
                  <>
                    <div className="calc-row">
                      <span>CGST ({gstResult.rate / 2}%)</span>
                      <strong className="tabular-nums">{formatINR(gstResult.halfGst)}</strong>
                    </div>
                    <div className="calc-row">
                      <span>SGST ({gstResult.rate / 2}%)</span>
                      <strong className="tabular-nums">{formatINR(gstResult.halfGst)}</strong>
                    </div>
                  </>
                ) : (
                  <div className="calc-row">
                    <span>IGST ({gstResult.rate}%)</span>
                    <strong className="tabular-nums">{formatINR(gstResult.totalGst)}</strong>
                  </div>
                )}
                <div className="calc-row calc-row-highlight">
                  <span>Total Invoice Value</span>
                  <strong className="tabular-nums">{formatINR(gstResult.gross)}</strong>
                </div>
              </div>
            </div>
          </div>

          <div
            role="tabpanel"
            aria-labelledby="tab-hra"
            hidden={activeTab !== 'hra'}
            tabIndex={activeTab === 'hra' ? 0 : undefined}
          >
            <div className="tab-panel-inner calc-grid">
              <div className="calc-fields">
                <div className="field">
                  <label className="field-label" htmlFor="hra-basic">
                    Annual Basic Salary + DA (₹)
                  </label>
                  <input
                    id="hra-basic"
                    className="input-control tabular-nums"
                    type="text"
                    inputMode="numeric"
                    value={basicSalary}
                    onChange={(e) => setBasicSalary(e.target.value.replace(/[^\d]/g, ''))}
                  />
                </div>

                <div className="field">
                  <label className="field-label" htmlFor="hra-received">
                    Annual HRA Received (₹)
                  </label>
                  <input
                    id="hra-received"
                    className="input-control tabular-nums"
                    type="text"
                    inputMode="numeric"
                    value={hraReceived}
                    onChange={(e) => setHraReceived(e.target.value.replace(/[^\d]/g, ''))}
                  />
                </div>

                <div className="field">
                  <label className="field-label" htmlFor="hra-rent">
                    Annual Rent Paid (₹)
                  </label>
                  <input
                    id="hra-rent"
                    className="input-control tabular-nums"
                    type="text"
                    inputMode="numeric"
                    value={rentPaid}
                    onChange={(e) => setRentPaid(e.target.value.replace(/[^\d]/g, ''))}
                  />
                </div>

                <fieldset className="radio-group">
                  <legend>City Classification</legend>
                  <label className="radio-option">
                    <input
                      type="radio"
                      name="hra-city"
                      checked={isMetro === 'metro'}
                      onChange={() => setIsMetro('metro')}
                    />
                    <span>Metro (Mumbai, Delhi, Kolkata, Chennai — 50%)</span>
                  </label>
                  <label className="radio-option">
                    <input
                      type="radio"
                      name="hra-city"
                      checked={isMetro === 'non-metro'}
                      onChange={() => setIsMetro('non-metro')}
                    />
                    <span>Non-Metro (All Other Cities &amp; Towns — 40%)</span>
                  </label>
                </fieldset>
              </div>

              <div className="calc-result-card" aria-live="polite">
                <div className="calc-verdict">
                  <CheckCircle2 size={18} aria-hidden="true" />
                  <span>Section 10(13A) Least-of-Three Rule</span>
                </div>

                <div className="calc-row">
                  <span>1. Actual HRA Received</span>
                  <strong className="tabular-nums">{formatINR(hraResult.hra)}</strong>
                </div>
                <div className="calc-row">
                  <span>2. {isMetro === 'metro' ? '50%' : '40%'} of Basic + DA</span>
                  <strong className="tabular-nums">{formatINR(hraResult.pctRule)}</strong>
                </div>
                <div className="calc-row">
                  <span>3. Rent Paid minus 10% of Basic + DA</span>
                  <strong className="tabular-nums">{formatINR(hraResult.rentExcess)}</strong>
                </div>
                <div className="calc-row calc-row-highlight">
                  <span>Exempt HRA Amount</span>
                  <strong className="tabular-nums">{formatINR(hraResult.exempt)}</strong>
                </div>
                <div className="calc-row">
                  <span>Taxable HRA Component</span>
                  <strong className="tabular-nums">{formatINR(hraResult.taxable)}</strong>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
