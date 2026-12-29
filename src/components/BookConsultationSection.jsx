import { useRef, useState } from 'react';
import { Calendar, CheckCircle2, Clock, Mail, MapPin, Phone, ShieldCheck, Video } from 'lucide-react';
import { FIRM_INFO, PRACTICE_AREAS } from '../data/firmData';

const ENTITY_TYPES = [
  'Individual / Salaried / NRI',
  'Proprietorship / MSME',
  'Private Limited / OPC',
  'Partnership / LLP',
  'Trust / NGO / Section 8',
];

const TIME_SLOTS = [
  '10:30 AM – 11:30 AM',
  '12:00 PM – 01:00 PM',
  '03:00 PM – 04:00 PM',
  '05:00 PM – 06:00 PM',
];

const INITIAL_BOOKING = {
  fullName: '',
  email: '',
  phone: '',
  entityType: ENTITY_TYPES[0],
  service: PRACTICE_AREAS[0].title,
  mode: FIRM_INFO.consultationModes[2],
  preferredDate: '',
  timeSlot: TIME_SLOTS[0],
  notes: '',
};

export default function BookConsultationSection() {
  const [values, setValues] = useState(INITIAL_BOOKING);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [bookedSummary, setBookedSummary] = useState(null);

  const nameRef = useRef(null);
  const emailRef = useRef(null);
  const phoneRef = useRef(null);
  const dateRef = useRef(null);

  const validateField = (name, val) => {
    const trimmed = val.trim();
    if (name === 'fullName' && trimmed.length < 2) {
      return 'Please enter your full name (at least 2 characters).';
    }
    if (name === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      return 'Please enter a valid email address.';
    }
    if (name === 'phone' && !/^[+\d\s()-]{8,16}$/.test(trimmed)) {
      return 'Please enter a valid 10-digit phone or WhatsApp number.';
    }
    if (name === 'preferredDate' && !trimmed) {
      return 'Please select a preferred consultation date.';
    }
    return '';
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setValues((prev) => ({ ...prev, [name]: value }));
    setBookedSummary(null);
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
      ['fullName', nameRef],
      ['email', emailRef],
      ['phone', phoneRef],
      ['preferredDate', dateRef],
    ];
    const nextErrors = {};
    let firstInvalidRef = null;

    for (const [field, ref] of checks) {
      const err = validateField(field, values[field]);
      if (err) {
        nextErrors[field] = err;
        if (!firstInvalidRef) firstInvalidRef = ref;
      }
    }

    setErrors(nextErrors);
    setTouched({ fullName: true, email: true, phone: true, preferredDate: true });

    if (firstInvalidRef?.current) {
      firstInvalidRef.current.focus();
      return;
    }

    setBookedSummary({
      name: values.fullName,
      mode: values.mode,
      date: values.preferredDate,
      slot: values.timeSlot,
      service: values.service,
    });
    setValues(INITIAL_BOOKING);
    setTouched({});
  };

  return (
    <section className="section section-subtle">
      <div className="container">
        <div className="contact-grid">
          <aside className="contact-info-card" aria-label="Consultation Information">
            <div>
              <h2 className="card-title" style={{ color: '#ffffff', marginBottom: '0.3rem' }}>
                Direct CA Case Review
              </h2>
              <p style={{ color: 'var(--green-200)', fontWeight: 600, fontSize: '0.85rem' }}>
                Led by {FIRM_INFO.founder} ({FIRM_INFO.qualifications})
              </p>
            </div>

            <div className="contact-detail-row">
              <Video size={18} className="contact-detail-icon" aria-hidden="true" />
              <div>
                <strong>Flexible Consultation Modes</strong>
                <p style={{ color: '#dbe8f8' }}>
                  Meet in-person at our Kharda office or connect via Telephone / Google
                  Meet / Zoom.
                </p>
              </div>
            </div>

            <div className="contact-detail-row">
              <ShieldCheck size={18} className="contact-detail-icon" aria-hidden="true" />
              <div>
                <strong>ICAI Confidentiality &amp; UDIN</strong>
                <p style={{ color: '#dbe8f8' }}>
                  All shared financial statements, notices, and tax records remain strictly
                  confidential under the CA Act, 1949.
                </p>
              </div>
            </div>

            <div className="contact-detail-row">
              <MapPin size={18} className="contact-detail-icon" aria-hidden="true" />
              <div>
                <strong>Office Address</strong>
                <p style={{ color: '#dbe8f8' }}>{FIRM_INFO.address}</p>
                <p style={{ marginTop: '0.3rem', fontSize: '0.825rem' }}>
                  <a
                    href={FIRM_INFO.mapUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{ color: 'var(--green-300)', fontWeight: 600 }}
                  >
                    View on Google Maps &rarr;
                  </a>
                </p>
              </div>
            </div>

            <div className="contact-detail-row">
              <Clock size={18} className="contact-detail-icon" aria-hidden="true" />
              <div>
                <strong>Consultation Hours</strong>
                <p style={{ color: '#dbe8f8' }}>{FIRM_INFO.hours}</p>
              </div>
            </div>

            <div className="contact-detail-row">
              <Phone size={18} className="contact-detail-icon" aria-hidden="true" />
              <div>
                <strong>Urgent Tax / Scrutiny Desk</strong>
                <p>
                  <a href={FIRM_INFO.phoneHref} className="tabular-nums">
                    {FIRM_INFO.phone}
                  </a>{' '}
                  • <a href={`mailto:${FIRM_INFO.email}`}>{FIRM_INFO.email}</a>
                </p>
              </div>
            </div>
          </aside>

          <div className="contact-form-card">
            <form onSubmit={handleSubmit} noValidate aria-labelledby="book-form-title">
              <h2 id="book-form-title" className="card-title" style={{ marginBottom: '1rem' }}>
                Book Your Consultation Slot
              </h2>

              <div className="form-grid-2">
                <div className="field">
                  <label className="field-label" htmlFor="book-name">
                    Full name <span aria-hidden="true">*</span>
                  </label>
                  <input
                    ref={nameRef}
                    id="book-name"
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
                    aria-describedby={errors.fullName ? 'err-book-name' : undefined}
                  />
                  {touched.fullName && errors.fullName && (
                    <span id="err-book-name" className="field-error">
                      {errors.fullName}
                    </span>
                  )}
                </div>

                <div className="field">
                  <label className="field-label" htmlFor="book-phone">
                    Phone / WhatsApp <span aria-hidden="true">*</span>
                  </label>
                  <input
                    ref={phoneRef}
                    id="book-phone"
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
                    aria-describedby={errors.phone ? 'err-book-phone' : undefined}
                  />
                  {touched.phone && errors.phone && (
                    <span id="err-book-phone" className="field-error">
                      {errors.phone}
                    </span>
                  )}
                </div>
              </div>

              <div className="form-grid-2" style={{ marginTop: '0.9rem' }}>
                <div className="field">
                  <label className="field-label" htmlFor="book-email">
                    Email address <span aria-hidden="true">*</span>
                  </label>
                  <input
                    ref={emailRef}
                    id="book-email"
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
                    aria-describedby={errors.email ? 'err-book-email' : undefined}
                  />
                  {touched.email && errors.email && (
                    <span id="err-book-email" className="field-error">
                      {errors.email}
                    </span>
                  )}
                </div>

                <div className="field">
                  <label className="field-label" htmlFor="book-entity">
                    Entity / Client Type
                  </label>
                  <select
                    id="book-entity"
                    name="entityType"
                    className="input-control"
                    value={values.entityType}
                    onChange={handleChange}
                  >
                    {ENTITY_TYPES.map((ent) => (
                      <option key={ent} value={ent}>
                        {ent}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="form-grid-2" style={{ marginTop: '0.9rem' }}>
                <div className="field">
                  <label className="field-label" htmlFor="book-service">
                    Advisory / Service Area
                  </label>
                  <select
                    id="book-service"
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

                <div className="field">
                  <label className="field-label" htmlFor="book-slot">
                    Preferred Time Slot
                  </label>
                  <select
                    id="book-slot"
                    name="timeSlot"
                    className="input-control tabular-nums"
                    value={values.timeSlot}
                    onChange={handleChange}
                  >
                    {TIME_SLOTS.map((slot) => (
                      <option key={slot} value={slot}>
                        {slot}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="form-grid-2" style={{ marginTop: '0.9rem' }}>
                <div className="field">
                  <label className="field-label" htmlFor="book-date">
                    Preferred Date <span aria-hidden="true">*</span>
                  </label>
                  <input
                    ref={dateRef}
                    id="book-date"
                    name="preferredDate"
                    type="date"
                    className="input-control tabular-nums"
                    required
                    value={values.preferredDate}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    aria-invalid={touched.preferredDate && Boolean(errors.preferredDate)}
                    aria-describedby={errors.preferredDate ? 'err-book-date' : undefined}
                  />
                  {touched.preferredDate && errors.preferredDate && (
                    <span id="err-book-date" className="field-error">
                      {errors.preferredDate}
                    </span>
                  )}
                </div>

                <fieldset className="radio-group">
                  <legend>Consultation Mode</legend>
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

              <div className="field" style={{ marginTop: '0.9rem' }}>
                <label className="field-label" htmlFor="book-notes">
                  Case Overview &amp; Documents to Review
                </label>
                <span id="book-notes-hint" className="field-hint">
                  Mention notice reference, assessment year, audit scope, or incorporation plan.
                </span>
                <textarea
                  id="book-notes"
                  name="notes"
                  className="input-control"
                  aria-describedby="book-notes-hint"
                  value={values.notes}
                  onChange={handleChange}
                />
              </div>

              <div style={{ marginTop: '1.15rem' }}>
                <button type="submit" className="btn btn-green">
                  <Calendar size={16} aria-hidden="true" />
                  <span>Confirm Consultation Request</span>
                </button>
              </div>

              <div aria-live="polite">
                {bookedSummary && (
                  <div className="form-status" role="status">
                    <CheckCircle2 size={18} aria-hidden="true" />
                    <span>
                      Booking requested for {bookedSummary.name} on {bookedSummary.date} (
                      {bookedSummary.slot}) via {bookedSummary.mode} for {bookedSummary.service}.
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
