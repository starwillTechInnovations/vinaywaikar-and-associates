import { useRef, useState } from 'react';
import { Briefcase, CheckCircle2, MapPin } from 'lucide-react';
import { CAREER_OPENINGS, FIRM_INFO } from '../data/firmData';

const INITIAL_FORM = {
  applicantName: '',
  email: '',
  phone: '',
  role: 'CA Articleship Trainees',
  qualification: '',
  note: '',
};

export default function CareersSection() {
  const [values, setValues] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const nameRef = useRef(null);
  const emailRef = useRef(null);
  const phoneRef = useRef(null);

  const validateField = (name, val) => {
    const trimmed = val.trim();
    if (name === 'applicantName' && trimmed.length < 2) {
      return 'Please enter your full name.';
    }
    if (name === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      return 'Please enter a valid email address.';
    }
    if (name === 'phone' && !/^[+\d\s()-]{8,16}$/.test(trimmed)) {
      return 'Please enter a valid contact number.';
    }
    return '';
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setValues((prev) => ({ ...prev, [name]: value }));
    setSubmitted(false);
    if (errors[name]) {
      const err = validateField(name, value);
      if (!err) {
        setErrors((prev) => {
          const next = { ...prev };
          delete next[name];
          return next;
        });
      }
    }
  };

  const handleBlur = (e) => {
    const { name, value } = e.target;
    setTouched((prev) => ({ ...prev, [name]: true }));
    const err = validateField(name, value);
    setErrors((prev) => {
      const next = { ...prev };
      if (err) next[name] = err;
      else delete next[name];
      return next;
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const checks = [
      ['applicantName', nameRef],
      ['email', emailRef],
      ['phone', phoneRef],
    ];
    const nextErrors = {};
    let firstRef = null;
    for (const [key, ref] of checks) {
      const err = validateField(key, values[key]);
      if (err) {
        nextErrors[key] = err;
        if (!firstRef) firstRef = ref;
      }
    }
    setErrors(nextErrors);
    setTouched({ applicantName: true, email: true, phone: true });
    if (firstRef?.current) {
      firstRef.current.focus();
      return;
    }
    setSubmitted(true);
    setValues(INITIAL_FORM);
    setTouched({});
  };

  return (
    <section className="section">
      <div className="container">
        <div className="section-header">
          <span className="eyebrow">
            <span className="eyebrow-dot" aria-hidden="true" />
            <span>Current Openings</span>
          </span>
          <h2 className="section-title">Build Your Practice with {FIRM_INFO.name}</h2>
          <p className="section-lead">
            Gain structured exposure across Statutory Audits, Income Tax Litigation, GST
            Reconciliations, Corporate MCA Governance, and Digital Accounting mandates.
          </p>
        </div>

        <div className="cards-grid" style={{ marginBottom: '2.25rem' }}>
          {CAREER_OPENINGS.map((job) => (
            <article key={job.title} className="service-card">
              <span className="card-icon-badge" aria-hidden="true">
                <Briefcase size={19} />
              </span>
              <h3 className="card-title">{job.title}</h3>
              <p className="card-summary">{job.summary}</p>
              <div className="bullet-list">
                <div className="bullet-item">
                  <MapPin size={15} className="bullet-icon" aria-hidden="true" />
                  <span>
                    {job.type} • {job.location}
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="contact-form-card" style={{ maxWidth: '48rem' }}>
          <form onSubmit={handleSubmit} noValidate aria-labelledby="career-form-heading">
            <h2 id="career-form-heading" className="card-title" style={{ marginBottom: '1rem' }}>
              Apply for Articleship or Full-Time Role
            </h2>

            <div className="form-grid-2">
              <div className="field">
                <label className="field-label" htmlFor="career-name">
                  Full name <span aria-hidden="true">*</span>
                </label>
                <input
                  ref={nameRef}
                  id="career-name"
                  name="applicantName"
                  type="text"
                  className="input-control"
                  autoComplete="name"
                  required
                  value={values.applicantName}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  aria-invalid={touched.applicantName && Boolean(errors.applicantName)}
                  aria-describedby={errors.applicantName ? 'err-career-name' : undefined}
                />
                {touched.applicantName && errors.applicantName && (
                  <span id="err-career-name" className="field-error">
                    {errors.applicantName}
                  </span>
                )}
              </div>

              <div className="field">
                <label className="field-label" htmlFor="career-role">
                  Position Applying For
                </label>
                <select
                  id="career-role"
                  name="role"
                  className="input-control"
                  value={values.role}
                  onChange={handleChange}
                >
                  {CAREER_OPENINGS.map((job) => (
                    <option key={job.title} value={job.title}>
                      {job.title}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="form-grid-2" style={{ marginTop: '0.9rem' }}>
              <div className="field">
                <label className="field-label" htmlFor="career-email">
                  Email address <span aria-hidden="true">*</span>
                </label>
                <input
                  ref={emailRef}
                  id="career-email"
                  name="email"
                  type="email"
                  className="input-control"
                  autoComplete="email"
                  autoCorrect="off"
                  autoCapitalize="none"
                  spellCheck={false}
                  required
                  value={values.email}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  aria-invalid={touched.email && Boolean(errors.email)}
                  aria-describedby={errors.email ? 'err-career-email' : undefined}
                />
                {touched.email && errors.email && (
                  <span id="err-career-email" className="field-error">
                    {errors.email}
                  </span>
                )}
              </div>

              <div className="field">
                <label className="field-label" htmlFor="career-phone">
                  Phone / WhatsApp <span aria-hidden="true">*</span>
                </label>
                <input
                  ref={phoneRef}
                  id="career-phone"
                  name="phone"
                  type="tel"
                  inputMode="tel"
                  className="input-control tabular-nums"
                  autoComplete="tel"
                  required
                  value={values.phone}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  aria-invalid={touched.phone && Boolean(errors.phone)}
                  aria-describedby={errors.phone ? 'err-career-phone' : undefined}
                />
                {touched.phone && errors.phone && (
                  <span id="err-career-phone" className="field-error">
                    {errors.phone}
                  </span>
                )}
              </div>
            </div>

            <div className="field" style={{ marginTop: '0.9rem' }}>
              <label className="field-label" htmlFor="career-qual">
                ICAI Stage / Qualifications &amp; Attempt Details
              </label>
              <input
                id="career-qual"
                name="qualification"
                type="text"
                className="input-control"
                value={values.qualification}
                onChange={handleChange}
                placeholder="e.g., CA Inter Both Groups Cleared / B.Com / ACA"
              />
            </div>

            <div className="field" style={{ marginTop: '0.9rem' }}>
              <label className="field-label" htmlFor="career-note">
                Brief Cover Note
              </label>
              <textarea
                id="career-note"
                name="note"
                className="input-control"
                value={values.note}
                onChange={handleChange}
              />
            </div>

            <div style={{ marginTop: '1.1rem' }}>
              <button type="submit" className="btn btn-green">
                Submit Application
              </button>
            </div>

            <div aria-live="polite">
              {submitted && (
                <div className="form-status" role="status">
                  <CheckCircle2 size={18} aria-hidden="true" />
                  <span>
                    Application received. You may also share your CV directly at {FIRM_INFO.email}.
                  </span>
                </div>
              )}
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
