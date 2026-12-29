import { useRef, useState } from 'react';
import { CheckCircle2, Clock, Mail, MapPin, Phone, Video } from 'lucide-react';
import { FIRM_INFO, PRACTICE_AREAS } from '../data/firmData';

const INITIAL_VALUES = {
  fullName: '',
  email: '',
  phone: '',
  service: 'Direct Taxation & Income Tax Compliance',
  mode: 'Virtual Session (Google Meet / Zoom)',
  message: '',
};

export default function ContactSection() {
  const [values, setValues] = useState(INITIAL_VALUES);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const nameRef = useRef(null);
  const emailRef = useRef(null);
  const phoneRef = useRef(null);
  const messageRef = useRef(null);

  const validateField = (name, value) => {
    const trimmed = value.trim();
    if (name === 'fullName' && trimmed.length < 2) {
      return 'Please enter your full name (at least 2 characters).';
    }
    if (name === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      return 'Please enter a valid email address (e.g., name@company.com).';
    }
    if (name === 'phone' && !/^[+\d\s()-]{8,16}$/.test(trimmed)) {
      return 'Please enter a valid 10-digit phone or WhatsApp number.';
    }
    if (name === 'message' && trimmed.length < 10) {
      return 'Please share a brief summary of your requirement (at least 10 characters).';
    }
    return '';
  };

  const handleChange = (event) => {
    const { name, value } = event.target;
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

  const handleBlur = (event) => {
    const { name, value } = event.target;
    setTouched((prev) => ({ ...prev, [name]: true }));
    const err = validateField(name, value);
    setErrors((prev) => {
      const next = { ...prev };
      if (err) next[name] = err;
      else delete next[name];
      return next;
    });
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const fieldsToCheck = [
      ['fullName', nameRef],
      ['email', emailRef],
      ['phone', phoneRef],
      ['message', messageRef],
    ];

    const nextErrors = {};
    let firstInvalidRef = null;

    for (const [field, ref] of fieldsToCheck) {
      const err = validateField(field, values[field]);
      if (err) {
        nextErrors[field] = err;
        if (!firstInvalidRef) firstInvalidRef = ref;
      }
    }

    setErrors(nextErrors);
    setTouched({ fullName: true, email: true, phone: true, message: true });

    if (firstInvalidRef?.current) {
      firstInvalidRef.current.focus();
      return;
    }

    setSubmitted(true);
    setValues(INITIAL_VALUES);
    setTouched({});
  };

  return (
    <section id="contact" className="section section-subtle">
      <div className="container">
        <div className="section-header">
          <span className="eyebrow">
            <span className="eyebrow-dot" aria-hidden="true" />
            <span>Book a Consultation</span>
          </span>
          <h2 className="section-title">Schedule a Case Review or Advisory Call</h2>
          <p className="section-lead">
            Connect with {FIRM_INFO.name} in-person, by telephone, or via Google Meet / Zoom with
            secure digital document sharing.
          </p>
        </div>

        <div className="contact-grid">
          <aside className="contact-info-card" aria-label="Office Contact Details">
            <div>
              <h3 className="card-title" style={{ color: '#ffffff', marginBottom: '0.35rem' }}>
                {FIRM_INFO.name}
              </h3>
              <p style={{ color: 'var(--green-200)', fontWeight: 600 }}>{FIRM_INFO.tagline}</p>
            </div>

            <div className="contact-detail-row">
              <MapPin size={20} className="contact-detail-icon" aria-hidden="true" />
              <div>
                <strong>Head Office</strong>
                <p style={{ color: '#dbe8f8', fontSize: '0.925rem' }}>{FIRM_INFO.address}</p>
                <p style={{ marginTop: '0.3rem', fontSize: '0.825rem' }}>
                  <a
                    href={FIRM_INFO.mapUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{ color: 'var(--green-300)', fontWeight: 600 }}
                  >
                    Open Location in Google Maps &rarr;
                  </a>
                </p>
              </div>
            </div>

            <div className="contact-detail-row">
              <Phone size={20} className="contact-detail-icon" aria-hidden="true" />
              <div>
                <strong>Direct Phone</strong>
                <p>
                  <a href={FIRM_INFO.phoneHref} className="tabular-nums">
                    {FIRM_INFO.phone}
                  </a>
                </p>
              </div>
            </div>

            <div className="contact-detail-row">
              <Mail size={20} className="contact-detail-icon" aria-hidden="true" />
              <div>
                <strong>Official Email</strong>
                <p>
                  <a href={`mailto:${FIRM_INFO.email}`}>{FIRM_INFO.email}</a>
                </p>
              </div>
            </div>

            <div className="contact-detail-row">
              <Clock size={20} className="contact-detail-icon" aria-hidden="true" />
              <div>
                <strong>Office Hours</strong>
                <p style={{ color: '#dbe8f8', fontSize: '0.925rem' }}>{FIRM_INFO.hours}</p>
              </div>
            </div>

            <div className="contact-detail-row">
              <Video size={20} className="contact-detail-icon" aria-hidden="true" />
              <div>
                <strong>Consultation Modes</strong>
                <ul style={{ color: '#dbe8f8', fontSize: '0.9rem', marginTop: '0.25rem' }}>
                  {FIRM_INFO.consultationModes.map((mode) => (
                    <li key={mode}>• {mode}</li>
                  ))}
                </ul>
              </div>
            </div>
          </aside>

          <div className="contact-form-card">
            <form
              onSubmit={handleSubmit}
              noValidate
              aria-labelledby="consultation-form-heading"
            >
              <h3
                id="consultation-form-heading"
                className="card-title"
                style={{ marginBottom: '1.25rem' }}
              >
                Request Advisory Callback
              </h3>

              <div className="form-grid-2">
                <div className="field">
                  <label className="field-label" htmlFor="contact-name">
                    Full name <span aria-hidden="true">*</span>
                  </label>
                  <input
                    ref={nameRef}
                    id="contact-name"
                    name="fullName"
                    type="text"
                    className="input-control"
                    autoComplete="name"
                    enterKeyHint="next"
                    required
                    value={values.fullName}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    aria-invalid={touched.fullName && Boolean(errors.fullName)}
                    aria-describedby={errors.fullName ? 'err-name' : undefined}
                  />
                  {touched.fullName && errors.fullName && (
                    <span id="err-name" className="field-error">
                      {errors.fullName}
                    </span>
                  )}
                </div>

                <div className="field">
                  <label className="field-label" htmlFor="contact-phone">
                    Phone / WhatsApp <span aria-hidden="true">*</span>
                  </label>
                  <input
                    ref={phoneRef}
                    id="contact-phone"
                    name="phone"
                    type="tel"
                    inputMode="tel"
                    className="input-control tabular-nums"
                    autoComplete="tel"
                    enterKeyHint="next"
                    required
                    value={values.phone}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    aria-invalid={touched.phone && Boolean(errors.phone)}
                    aria-describedby={errors.phone ? 'err-phone' : undefined}
                  />
                  {touched.phone && errors.phone && (
                    <span id="err-phone" className="field-error">
                      {errors.phone}
                    </span>
                  )}
                </div>
              </div>

              <div className="form-grid-2" style={{ marginTop: '1rem' }}>
                <div className="field">
                  <label className="field-label" htmlFor="contact-email">
                    Email address <span aria-hidden="true">*</span>
                  </label>
                  <input
                    ref={emailRef}
                    id="contact-email"
                    name="email"
                    type="email"
                    className="input-control"
                    autoComplete="email"
                    autoCorrect="off"
                    autoCapitalize="none"
                    spellCheck={false}
                    enterKeyHint="next"
                    required
                    value={values.email}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    aria-invalid={touched.email && Boolean(errors.email)}
                    aria-describedby={errors.email ? 'err-email' : undefined}
                  />
                  {touched.email && errors.email && (
                    <span id="err-email" className="field-error">
                      {errors.email}
                    </span>
                  )}
                </div>

                <div className="field">
                  <label className="field-label" htmlFor="contact-service">
                    Practice Area
                  </label>
                  <select
                    id="contact-service"
                    name="service"
                    className="input-control"
                    value={values.service}
                    onChange={handleChange}
                  >
                    {PRACTICE_AREAS.map((area) => (
                      <option key={area.id} value={area.title}>
                        {area.title}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div style={{ marginTop: '1rem' }}>
                <fieldset className="radio-group">
                  <legend>Preferred Consultation Mode</legend>
                  {FIRM_INFO.consultationModes.map((mode) => (
                    <label key={mode} className="radio-option">
                      <input
                        type="radio"
                        name="mode"
                        value={mode}
                        checked={values.mode === mode}
                        onChange={handleChange}
                      />
                      <span>{mode}</span>
                    </label>
                  ))}
                </fieldset>
              </div>

              <div className="field" style={{ marginTop: '1rem' }}>
                <label className="field-label" htmlFor="contact-message">
                  Requirement / Case Summary <span aria-hidden="true">*</span>
                </label>
                <span id="contact-msg-hint" className="field-hint">
                  Mention entity type (Individual, MSME, Pvt Ltd, LLP, NRI, Trust) and timeline.
                </span>
                <textarea
                  ref={messageRef}
                  id="contact-message"
                  name="message"
                  className="input-control"
                  enterKeyHint="done"
                  required
                  value={values.message}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  aria-invalid={touched.message && Boolean(errors.message)}
                  aria-describedby={
                    errors.message ? 'contact-msg-hint err-message' : 'contact-msg-hint'
                  }
                />
                {touched.message && errors.message && (
                  <span id="err-message" className="field-error">
                    {errors.message}
                  </span>
                )}
              </div>

              <div style={{ marginTop: '1.25rem' }}>
                <button type="submit" className="btn btn-green">
                  Book Consultation
                </button>
              </div>

              <div aria-live="polite">
                {submitted && (
                  <div className="form-status" role="status">
                    <CheckCircle2 size={20} aria-hidden="true" />
                    <span>
                      Consultation request recorded. Our advisory desk will contact you during
                      office hours ({FIRM_INFO.hours}).
                    </span>
                  </div>
                )}
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
