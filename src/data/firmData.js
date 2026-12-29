export const FIRM_INFO = {
  name: 'Vinay Waykar & Associates',
  shortName: 'VWA',
  tagline: 'TAX • AUDIT • ADVISORY • KHARDA',
  badge: 'TAX • AUDIT • ADVISORY',
  founder: 'CA Vinay Waykar',
  qualifications: 'B.Com, FCA',
  cityShort: 'Bhoom Road, Kharda',
  address: 'Shop No 3, Swarajya Complex, Bhoom Road, Kharda',
  mapUrl: 'https://maps.app.goo.gl/J5iqRziLLe9pQc9x7?g_st=aw',
  phone: '+91 9975544117',
  phoneHref: 'tel:+919975544117',
  whatsappHref: 'https://wa.me/919975544117',
  email: 'vinaywaykar@hotmail.com',
  hours: 'Mon - Sat: 10:00 AM - 06:30 PM',
  consultationModes: [
    'In-Person Office Visit',
    'Telephone Discussion',
    'Google Meet / Zoom Video Call',
  ],
};

export const NAV_LINKS = [
  { label: 'Home', path: '/' },
  { label: 'About Us', path: '/about' },
  {
    label: 'Services',
    path: '/services',
    submenu: [
      { label: 'All Practice Verticals', path: '/services', category: 'all' },
      { label: 'Direct Tax & ITR', path: '/services', category: 'tax' },
      { label: 'GST & Reconciliations', path: '/services', category: 'gst' },
      { label: 'Statutory & Internal Audits', path: '/services', category: 'audit' },
      { label: 'Corporate & MCA Filings', path: '/services', category: 'corporate' },
      { label: 'Virtual CFO & Digital MIS', path: '/services', category: 'advisory' },
      { label: 'NRI Tax & Form 15CA/15CB', path: '/services', category: 'nri' },
    ],
  },
  { label: 'Tax Tools', path: '/tax-tools' },
  { label: 'Careers', path: '/careers' },
  { label: 'Contact', path: '/contact' },
];

export const HERO_HIGHLIGHTS = [
  {
    label: 'Practice Verticals',
    value: '9+',
    detail: 'Tax, Audit, GST, MCA & Virtual CFO',
  },
  {
    label: 'UDIN Assurance',
    value: '100%',
    detail: 'Every statutory certificate verified',
  },
  {
    label: 'Advisory Reach',
    value: 'Pan-India',
    detail: 'In-person & virtual digital workflow',
  },
];

export const PRACTICE_AREAS = [
  {
    id: 'direct-tax',
    category: 'tax',
    title: 'Direct Taxation & Income Tax Compliance',
    summary:
      'Strategic tax planning, corporate and personal ITR filings, and end-to-end TDS/TCS governance grounded in statutory citations.',
    points: [
      'Comprehensive tax planning for individuals, firms, and corporates',
      'Income Tax Return (ITR) filings across all assessment categories',
      'Quarterly TDS / TCS computation, challans, and return management',
      'Capital gains structuring & advance tax liability optimization',
    ],
  },
  {
    id: 'gst-compliance',
    category: 'gst',
    title: 'GST Compliance, Reconciliations & Refunds',
    summary:
      'End-to-end Goods and Services Tax execution with automated 2B ITC matching, Section 16/50 risk tracking, and multi-crore audit defense.',
    points: [
      'Monthly & quarterly filings (GSTR-1, GSTR-3B, GSTR-9 & 9C)',
      'Dynamic GSTR-2B vs. Purchase Register ITC reconciliation',
      'Export LUT, zero-rated & inverted duty structure GST refunds',
      'E-invoicing, e-way bill advisory & departmental notice replies',
    ],
  },
  {
    id: 'auditing-assurance',
    category: 'audit',
    title: 'Statutory & Internal Audits',
    summary:
      'Independent assurance services backed by mandatory UDIN generation, CARO verification, and Internal Financial Controls (IFC) reviews.',
    points: [
      'Statutory Audits under the Companies Act, 2013',
      'Tax Audits u/s 44AB of the Income Tax Act, 1961',
      'Internal, operational, management & bank concurrent audits',
      'Forensic reviews, IFC testing & physical inventory verification',
    ],
  },
  {
    id: 'corporate-mca',
    category: 'corporate',
    title: 'Corporate & MCA Compliance',
    summary:
      'Lifecycle secretarial compliance from SPICe+ entity formation to annual ROC filings and board governance.',
    points: [
      'Private Limited, OPC, Partnership & LLP incorporation (SPICe+)',
      'Annual ROC filings (AOC-4, MGT-7, DPT-3) & event-based forms',
      'Director KYC (DIR-3 KYC), DIN & statutory register maintenance',
      'Share capital restructuring, ESOP compliance & secretarial support',
    ],
  },
  {
    id: 'virtual-cfo',
    category: 'advisory',
    title: 'Virtual CFO Advisory & Digital MIS',
    summary:
      'Institutional-grade fractional CFO leadership with 13-week rolling cash-flow architecture, CMA data, and board-level MIS.',
    points: [
      '13-week rolling cash-flow forecasting & working capital optimization',
      'Financial modeling, budgeting & variance analysis',
      'Monthly board-level Digital MIS dashboards & unit-economics tracking',
      'Bank debt liaisoning, CMA data preparation & investor-ready reporting',
    ],
  },
  {
    id: 'nri-taxation',
    category: 'nri',
    title: 'NRI Taxation & Cross-Border Certification',
    summary:
      'Seamless compliance for Non-Resident Indians covering residential status, DTAA relief, and global remittances.',
    points: [
      'Form 15CA & CA-certified Form 15CB for foreign remittances',
      'Double Taxation Avoidance Agreement (DTAA) treaty advisory',
      'NRI property sale TDS compliance & lower deduction certificates',
      'NRE / NRO repatriation & foreign asset disclosure (Schedule FA)',
    ],
  },
  {
    id: 'tax-litigation',
    category: 'tax',
    title: 'Tax Litigation, Scrutiny & Appeals',
    summary:
      'Structured legal representation backed by judicial precedents for faceless assessments and appellate proceedings.',
    points: [
      'Drafting precise replies to faceless scrutiny & reassessment notices',
      'Representation before Income Tax & GST adjudicating authorities',
      'Appellate drafting & representation before CIT(A) and ITAT',
      'Penalty waiver petitions, rectification (u/s 154) & stay applications',
    ],
  },
  {
    id: 'ngo-trust',
    category: 'corporate',
    title: 'NGO, Trust & Section 8 Compliance',
    summary:
      'Dedicated regulatory advisory for non-profits, charitable trusts, educational societies, and CSR initiatives.',
    points: [
      'Section 8 company, Public Charitable Trust & Society registration',
      'Section 12AB & 80G tax exemption filings and renewals',
      'CSR-1 registration, Form 10BD/10BE & CSR utilization certificates',
      'Annual trust audits & statutory compliance (Form 10B / 10BB)',
    ],
  },
  {
    id: 'digital-accounting',
    category: 'advisory',
    title: 'Digital Accounting & Financial Frameworks',
    summary:
      'Modern cloud-first bookkeeping workflows built for audit readiness, real-time compliance, and clean financial trails.',
    points: [
      'Chart of Accounts architecture in TallyPrime, Zoho Books & Cloud ERPs',
      'Automated bank, vendor & ledger reconciliation workflows',
      'Schedule III compliant financial statement preparation',
      'Audit-trail (Edit Log) compliance & secure document archiving',
    ],
  },
];

export const INDUSTRIES = [
  {
    id: 'manufacturing',
    title: 'Manufacturing & Engineering',
    tag: 'Industrial & MSMEs',
    summary:
      'Cost precision, statutory factory compliance, and working-capital tax optimization for plants and engineering units.',
    points: [
      'AS-2 / Ind AS 2 raw material, WIP & finished goods inventory valuation',
      'Bill of Materials (BOM) cost accounting & variance controls',
      'Factory Act, PF, ESIC & statutory labour compliance coordination',
      'Scrap sales, job-work (ITC-04) disclosures & inverted duty GST refunds',
    ],
  },
  {
    id: 'it-startups',
    title: 'IT, Software & Startups',
    tag: 'SaaS & High-Growth',
    summary:
      'Export-friendly GST structuring, startup tax holidays, and investor-grade governance from seed to scale.',
    points: [
      'SaaS & milestone-based revenue recognition standards',
      'LUT zero-rated export of services & GST refund maximization',
      'DPIIT Startup India recognition & Section 80-IAC tax holidays',
      'Cap-table structuring, angel tax compliance & ESOP advisory',
    ],
  },
  {
    id: 'real-estate',
    title: 'Real Estate & Infrastructure',
    tag: 'Developers & EPC',
    summary:
      'Specialized regulatory structuring for developers, Joint Development Agreements, and RERA compliance.',
    points: [
      'RERA quarterly & annual financial audit certifications (Form 3/5)',
      'Joint Development Agreement (JDA) capital gains & tax structuring',
      'Construction-specific GST rate advisory (1% / 5% / 12% / 18%) & ITC rules',
      'Project-wise cost allocation, WIP tracking & ESCROW reconciliations',
    ],
  },
  {
    id: 'healthcare',
    title: 'Healthcare & Medical Institutions',
    tag: 'Hospitals & Clinics',
    summary:
      'Tailored accounting controls, doctor TDS compliance, and charitable trust governance for medical institutions.',
    points: [
      'Multi-department hospital accounting & billing reconciliation',
      'Doctor honorarium & consultant TDS compliance (u/s 194J / 192)',
      'Pharmacy & consumable inventory controls & GST exemption mapping',
      'Charitable hospital trust taxation & 12AB/80G regulatory filings',
    ],
  },
];

export const WHY_CHOOSE_US = [
  {
    title: 'Professional Expertise & CA-Led Guidance',
    description:
      'Every tax opinion, audit observation, and appellate submission is led by practicing Chartered Accountants grounded in statutory citations and judicial precedents.',
  },
  {
    title: 'Practical Commercial Sense',
    description:
      'Solutions are tailored to real-world operational environments and commercial realities rather than merely quoting tax textbooks.',
  },
  {
    title: 'Compliance & Zero-Penalty Focus',
    description:
      'Structured around rigorous reconciliations, advance calendar tracking, and airtight documentation to seamlessly withstand regulatory scrutiny.',
  },
  {
    title: 'ICAI Verified Practice & Strict Ethics',
    description:
      'Uncompromising adherence to the Institute of Chartered Accountants of India (ICAI) Code of Ethics and the Chartered Accountants Act, 1949.',
  },
  {
    title: 'Mandatory UDIN Verified',
    description:
      'All statutory audit reports, balance sheet certifications, and Form 15CB filings carry a tamper-proof Unique Document Identification Number (UDIN).',
  },
  {
    title: '100% Confidential Data Pipelines',
    description:
      'Protected with SSL-encrypted digital document sharing and strict client-confidentiality protocols ensuring complete financial data security.',
  },
];

export const ENGAGEMENT_WORKFLOW = [
  {
    step: '01',
    title: 'Confidential Assessment',
    description:
      'Reviewing statutory records, prior filings, and transaction flows to identify risk exposures and tax optimization avenues.',
  },
  {
    step: '02',
    title: 'Scope Definition & SOP',
    description:
      'Establishing a clear scope of work, defined timelines, deliverables checklist, and a transparent fee schedule.',
  },
  {
    step: '03',
    title: 'Execution & Reconciliation',
    description:
      'Performing core accounting, auditing, GST matching, or tax filing tasks with rigorous multi-level partner review.',
  },
  {
    step: '04',
    title: 'Delivery & Continuous Monitoring',
    description:
      'Finalizing reports and filings with mandatory UDIN generation, backed by ongoing statutory compliance tracking.',
  },
];

export const SERVICE_PROCESSES = [
  {
    id: 'gst-process',
    label: 'GST Compliance',
    steps: [
      'Monthly Sales & Purchase Data Gathering: Extracting sales registers, purchase ledgers, and credit/debit note summaries.',
      'ITC 2B Verification & Reconciliation: Cross-checking eligible Input Tax Credit against vendor-uploaded invoices on the GST Portal.',
      'Tax Liability & Offset Computation: Optimizing electronic cash ledger and credit ledger utilization to minimize cash outflows.',
      'Return Filing & EVC/DSC Submission: Filing GSTR-1 and GSTR-3B ahead of the 11th and 20th statutory cutoff dates.',
      'Audit Trail & Archival: Generating structured working sheets and compliance receipts for departmental scrutiny.',
    ],
  },
  {
    id: 'audit-process',
    label: 'Audit & Assurance',
    steps: [
      'Audit Planning & Risk Assessment: Setting materiality thresholds and evaluating internal financial controls (IFC).',
      'Substantive Testing & Sampling: Verifying vouchers, statutory registers, fixed assets, and ledger scrutiny.',
      'Statutory Compliance & CARO Verification: Checking Companies Act, Income Tax u/s 44AB, and CARO applicability.',
      'Drafting Independent Auditor’s Report: Issuing peer-reviewed opinions with mandatory UDIN generation.',
      'Management Letters & Recommendations: Delivering actionable control improvements for leadership.',
    ],
  },
  {
    id: 'mca-process',
    label: 'Corporate & MCA',
    steps: [
      'Structure Selection & Name Reservation: Advising on Pvt Ltd / LLP / OPC / Section 8 and filing MCA SPICe+ Part A.',
      'DSC & Document Preparation: Obtaining Class 3 Digital Signatures and drafting MOA, AOA, and declarations.',
      'SPICe+ Part B Submission: Filing incorporation forms along with integrated PAN, TAN, EPFO, and ESIC.',
      'Bank Account & Post-Inco Setup: Supporting corporate bank opening, INC-20A commencement, and ROC annual filings.',
    ],
  },
  {
    id: 'mis-process',
    label: 'Digital Accounting & MIS',
    steps: [
      'Chart of Accounts Architecture: Designing structured ledgers and cost centers aligned with Schedule III.',
      'Digital Document Flow: Secure cloud collection of purchase bills, sales invoices, and bank feeds.',
      'Transaction Posting & Validation: Daily/weekly voucher booking with GST & TDS applicability checks.',
      'Reconciliations & Month-End Closures: Matching bank statements, Debtors/Creditors, and GSTR-2B.',
      'MIS Package & Executive Review: Delivering monthly P&L, balance sheet, and cash-flow dashboards.',
    ],
  },
];

export const FAQ_ITEMS = [
  {
    q: 'What happens if a vendor fails to upload an invoice in GSTR-1?',
    a: 'Under Section 16(2)(aa) of the CGST Act, Input Tax Credit (ITC) cannot be claimed unless the invoice reflects in your GSTR-2B statement. Our monthly GSTR-2B vs. Purchase Register reconciliation flags missing vendor invoices early so your team can follow up before the filing cutoff.',
  },
  {
    q: 'Why is UDIN mandatory on audit reports and CA certificates?',
    a: 'The Institute of Chartered Accountants of India (ICAI) mandates a Unique Document Identification Number (UDIN) on every audit report, tax audit (Form 3CD), Form 15CB, and financial certificate issued by a practicing CA to prevent forgery and verify authenticity on the ICAI portal.',
  },
  {
    q: 'How do I choose between the Old and New Income Tax Regime?',
    a: 'The optimal regime depends on your gross income and eligible Chapter VI-A / HRA deductions (such as Section 80C, 80D, home loan interest, and NPS). Use our interactive Old vs. New Tax Regime Calculator under Tax Tools or book a review for a tailored computation.',
  },
  {
    q: 'Can consultations and document sharing be done remotely outside Kharda?',
    a: 'Yes. While our office is at Swarajya Complex, Bhoom Road, Kharda, we serve businesses, startups, and NRIs across Maharashtra and pan-India via telephone discussions, Google Meet / Zoom sessions, and SSL-encrypted digital document workflows.',
  },
];

export const TAX_CALENDAR_ITEMS = [
  {
    category: 'GST',
    dueDate: '11th of Every Month',
    title: 'GSTR-1 Monthly Return',
    detail: 'Outward supplies statement for regular taxpayers with turnover > ₹5 Cr (or opted monthly).',
  },
  {
    category: 'GST',
    dueDate: '20th of Every Month',
    title: 'GSTR-3B Summary Return & Tax Payment',
    detail: 'Monthly summary return and net GST liability discharge after GSTR-2B ITC matching.',
  },
  {
    category: 'TDS / TCS',
    dueDate: '7th of Next Month',
    title: 'Monthly TDS / TCS Challan Deposit',
    detail: 'Deposit of tax deducted/collected at source (Challan ITNS 281) for the preceding month.',
  },
  {
    category: 'TDS / TCS',
    dueDate: '31 Jul / 31 Oct / 31 Jan / 31 May',
    title: 'Quarterly TDS Returns (24Q, 26Q, 27Q)',
    detail: 'Quarterly statements for salary, non-salary domestic, and NRI payments.',
  },
  {
    category: 'Income Tax',
    dueDate: '15 Jun / 15 Sep / 15 Dec / 15 Mar',
    title: 'Advance Tax Installments (15% / 45% / 75% / 100%)',
    detail: 'Quarterly advance tax schedule where estimated tax liability exceeds ₹10,000.',
  },
  {
    category: 'Income Tax',
    dueDate: '31st July / 31st October',
    title: 'ITR Filing & Tax Audit (Form 3CA/3CB-3CD)',
    detail: '31 Jul for non-audit individuals; 30 Sep / 31 Oct for tax audit & corporate assessees.',
  },
  {
    category: 'MCA / ROC',
    dueDate: '30th September',
    title: 'DIR-3 KYC & AGM Deadline',
    detail: 'Annual Director KYC verification and Statutory Annual General Meeting for companies.',
  },
  {
    category: 'MCA / ROC',
    dueDate: '30 Oct / 29 Nov',
    title: 'ROC Annual Filings (Form AOC-4 & MGT-7)',
    detail: 'Filing of audited financial statements (within 30 days of AGM) & annual return (within 60 days).',
  },
  {
    category: 'GST',
    dueDate: '31st December',
    title: 'Annual GST Return & Reconciliation (GSTR-9 / 9C)',
    detail: 'Annual GST return and self-certified reconciliation statement for eligible taxpayers.',
  },
];

export const CORE_VALUES = [
  {
    label: '01',
    title: 'Institutional Integrity',
    text: 'Zero compromise on ICAI ethical standards, statutory transparency, and client confidentiality.',
  },
  {
    label: '02',
    title: 'Commercial Clarity',
    text: 'Translating dense tax statutes into clear financial choices for founders, CFOs, and families.',
  },
  {
    label: '03',
    title: 'Digital-First Execution',
    text: 'Streamlined cloud portals, virtual advisory sessions, and real-time compliance tracking.',
  },
];

export const CAREER_OPENINGS = [
  {
    title: 'CA Article Assistants (Articleship)',
    type: 'Full-Time • 3 Years (ICAI)',
    location: 'Kharda Office',
    summary:
      'Open to candidates who have cleared single or both groups of ICAI Intermediate / IPCC. Multidisciplinary exposure across statutory audits, tax audits, GST reconciliations, MCA filings, and scrutiny drafting with structured CA Final study leaves and competitive ICAI stipend.',
  },
  {
    title: 'Semi-Qualified Audit & Tax Executive',
    type: 'Full-Time',
    location: 'Kharda Office / Hybrid',
    summary:
      'Manage monthly GSTR-2B reconciliations, quarterly TDS returns, client bookkeeping in TallyPrime/Zoho Books, and corporate/individual ITR preparations.',
  },
  {
    title: 'Qualified Chartered Accountant (ACA / FCA)',
    type: 'Full-Time • Advisory & Assurance',
    location: 'Kharda Office',
    summary:
      'Lead client engagements in Direct Tax litigation, Virtual CFO MIS reporting, Statutory Audits, and FEMA/NRI Form 15CA/15CB certifications.',
  },
];
