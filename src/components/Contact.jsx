import { useState } from 'react';
import { useIntersectionObserver } from '../hooks/useIntersectionObserver';

/* ============================================================
   CONTACT SECTION — Validated form with success state
   ============================================================ */
const BUDGET_OPTIONS = [
  { value: '',          label: 'Select your budget range' },
  { value: 'under-2k', label: 'Under ₹50,000' },
  { value: '2k-5k',    label: '₹50,000 – ₹1,50,000' },
  { value: '5k-10k',   label: '₹1,50,000 – ₹3,50,000' },
  { value: '10k-25k',  label: '₹3,50,000 – ₹10,000,00' },
  { value: '25k-plus', label: '₹10,00,000+' },
  { value: 'unsure',   label: 'Not sure yet' },
];

function validateForm(data) {
  const errors = {};

  if (!data.name.trim()) {
    errors.name = 'Please enter your full name.';
  } else if (data.name.trim().length < 2) {
    errors.name = 'Name must be at least 2 characters.';
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!data.email.trim()) {
    errors.email = 'Please enter your email address.';
  } else if (!emailRegex.test(data.email)) {
    errors.email = 'Please enter a valid email address.';
  }

  if (!data.message.trim()) {
    errors.message = 'Please tell us about your project.';
  } else if (data.message.trim().length < 20) {
    errors.message = 'Please provide at least 20 characters of detail.';
  }

  return errors;
}

export default function Contact() {
  const { ref: headerRef, isVisible: headerVisible } = useIntersectionObserver();
  const { ref: formRef, isVisible: formVisible } = useIntersectionObserver();

  const [formData, setFormData]     = useState({ name: '', email: '', company: '', budget: '', message: '' });
  const [errors, setErrors]         = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted]   = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    // Clear error on change
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const validationErrors = validateForm(formData);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      // Focus first error
      const firstErrorField = Object.keys(validationErrors)[0];
      const el = document.querySelector(`[name="${firstErrorField}"]`);
      el?.focus();
      return;
    }

    setSubmitting(true);

    // Simulate async API call (replace with real endpoint)
    await new Promise((resolve) => setTimeout(resolve, 1600));

    setSubmitting(false);
    setSubmitted(true);
  };

  const handleReset = () => {
    setSubmitted(false);
    setFormData({ name: '', email: '', company: '', budget: '', message: '' });
    setErrors({});
  };

  return (
    <section
      id="contact"
      className="contact"
      aria-labelledby="contact-heading"
    >
      <div className="container">
        <div className="contact-grid">

          {/* ── Left: contact info ── */}
          <div
            ref={headerRef}
            className={`contact-info fade-in-left ${headerVisible ? 'visible' : ''}`}
          >
            <div className="section-label" aria-hidden="true" style={{ marginBottom: '16px' }}>
              <svg width="12" height="12" viewBox="0 0 12 12" fill="currentColor">
                <circle cx="6" cy="6" r="3"/>
              </svg>
              Get in Touch
            </div>

            <h2 id="contact-heading">
              Let's build your{' '}
              <span className="gradient-text">next big thing</span>
            </h2>

            <p>
              Fill out the form and we'll get back to you within 24 hours with
              thoughts on your project, timeline, and next steps. No pressure,
              no spam — just a genuine conversation.
            </p>

            <ul className="contact-details" aria-label="Contact information" style={{ listStyle: 'none', padding: 0, margin: 0 }}>
              <li className="contact-detail">
                <div className="contact-detail-icon" aria-hidden="true">
                  <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                    <path d="M3 3h12a1 1 0 011 1v10a1 1 0 01-1 1H3a1 1 0 01-1-1V4a1 1 0 011-1z" stroke="currentColor" strokeWidth="1.5"/>
                    <path d="M2 4l7 6 7-6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
                  </svg>
                </div>
                <span>hello@northpeakdigital.com</span>
              </li>

              <li className="contact-detail">
                <div className="contact-detail-icon" aria-hidden="true">
                  <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                    <path d="M9 1C5.7 1 3 3.7 3 7c0 4.5 6 10 6 10s6-5.5 6-10c0-3.3-2.7-6-6-6z" stroke="currentColor" strokeWidth="1.5"/>
                    <circle cx="9" cy="7" r="2" stroke="currentColor" strokeWidth="1.5"/>
                  </svg>
                </div>
                <span>Auckland, New Zealand (Remote Worldwide)</span>
              </li>

              <li className="contact-detail">
                <div className="contact-detail-icon" aria-hidden="true">
                  <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                    <circle cx="9" cy="9" r="7" stroke="currentColor" strokeWidth="1.5"/>
                    <path d="M9 5v4l3 2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
                  </svg>
                </div>
                <span>Response within 24 hours · Mon–Fri</span>
              </li>
            </ul>

            {/* Trust note */}
            <div
              style={{
                marginTop: '36px',
                padding: '20px',
                background: 'rgba(34,197,94,0.06)',
                border: '1px solid rgba(34,197,94,0.15)',
                borderRadius: '12px',
              }}
              role="note"
              aria-label="Confidentiality assurance"
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '8px' }}>
                <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
                  <rect x="3" y="8" width="12" height="8" rx="2" stroke="#22C55E" strokeWidth="1.5"/>
                  <path d="M6 8V6a3 3 0 016 0v2" stroke="#22C55E" strokeWidth="1.5" strokeLinecap="round"/>
                </svg>
                <strong style={{ fontSize: '0.85rem', color: '#4ade80' }}>100% Confidential</strong>
              </div>
              <p style={{ fontSize: '0.8rem', color: 'var(--color-muted)', margin: 0, lineHeight: 1.6 }}>
                Your information is never shared or sold. We take privacy seriously
                and are happy to sign an NDA before any project discussions.
              </p>
            </div>
          </div>

          {/* ── Right: contact form ── */}
          <div
            ref={formRef}
            className={`contact-form fade-in-right ${formVisible ? 'visible' : ''}`}
          >
            {/* Success state */}
            <div
              className={`form-success ${submitted ? 'show' : ''}`}
              role="alert"
              aria-live="polite"
            >
              <div className="form-success-icon" aria-hidden="true">
                <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
                  <path d="M8 16l6 6 12-12" stroke="#22C55E" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
              <h3>Message Sent! 🎉</h3>
              <p>
                Thanks for reaching out, {formData.name.split(' ')[0] || 'there'}! We'll review your project
                and get back to you at <strong>{formData.email}</strong> within 24 hours.
              </p>
              <button
                className="btn-secondary"
                onClick={handleReset}
                style={{ marginTop: '8px' }}
              >
                Send Another Message
              </button>
            </div>

            {/* Form */}
            {!submitted && (
              <form
                onSubmit={handleSubmit}
                noValidate
                aria-label="Contact form — tell us about your project"
              >
                <div className="form-row">
                  {/* Name */}
                  <div className={`form-group ${errors.name ? 'has-error' : ''}`}>
                    <label htmlFor="contact-name">
                      Full Name <span className="required" aria-label="required">*</span>
                    </label>
                    <input
                      type="text"
                      id="contact-name"
                      name="name"
                      className={`form-control ${errors.name ? 'error' : ''}`}
                      placeholder="Jane Smith"
                      value={formData.name}
                      onChange={handleChange}
                      autoComplete="name"
                      aria-required="true"
                      aria-describedby={errors.name ? 'name-error' : undefined}
                      aria-invalid={!!errors.name}
                    />
                    {errors.name && (
                      <span className="form-error" id="name-error" role="alert">{errors.name}</span>
                    )}
                  </div>

                  {/* Email */}
                  <div className={`form-group ${errors.email ? 'has-error' : ''}`}>
                    <label htmlFor="contact-email">
                      Email Address <span className="required" aria-label="required">*</span>
                    </label>
                    <input
                      type="email"
                      id="contact-email"
                      name="email"
                      className={`form-control ${errors.email ? 'error' : ''}`}
                      placeholder="jane@company.com"
                      value={formData.email}
                      onChange={handleChange}
                      autoComplete="email"
                      aria-required="true"
                      aria-describedby={errors.email ? 'email-error' : undefined}
                      aria-invalid={!!errors.email}
                    />
                    {errors.email && (
                      <span className="form-error" id="email-error" role="alert">{errors.email}</span>
                    )}
                  </div>
                </div>

                <div className="form-row">
                  {/* Company */}
                  <div className="form-group">
                    <label htmlFor="contact-company">Company / Organisation</label>
                    <input
                      type="text"
                      id="contact-company"
                      name="company"
                      className="form-control"
                      placeholder="Acme Corp"
                      value={formData.company}
                      onChange={handleChange}
                      autoComplete="organization"
                    />
                  </div>

                  {/* Budget */}
                  <div className="form-group">
                    <label htmlFor="contact-budget">Project Budget</label>
                    <select
                      id="contact-budget"
                      name="budget"
                      aria-label="Project Budget"
                      className="form-control"
                      value={formData.budget}
                      onChange={handleChange}
                    >
                      {BUDGET_OPTIONS.map((opt) => (
                        <option key={opt.value} value={opt.value} disabled={opt.value === ''}>{opt.label}</option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Message */}
                <div className={`form-group ${errors.message ? 'has-error' : ''}`}>
                  <label htmlFor="contact-message">
                    Tell Us About Your Project <span className="required" aria-label="required">*</span>
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    className={`form-control ${errors.message ? 'error' : ''}`}
                    placeholder="Describe your goals, current challenges, timeline, and anything else we should know..."
                    rows={5}
                    value={formData.message}
                    onChange={handleChange}
                    aria-required="true"
                    aria-describedby={errors.message ? 'message-error' : undefined}
                    aria-invalid={!!errors.message}
                  />
                  {errors.message && (
                    <span className="form-error" id="message-error" role="alert">{errors.message}</span>
                  )}
                </div>

                {/* Submit */}
                <button
                  type="submit"
                  className="form-submit"
                  disabled={submitting}
                  aria-label={submitting ? 'Sending your message...' : 'Send message'}
                >
                  {submitting ? (
                    <>
                      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" style={{ animation: 'spin 1s linear infinite' }} aria-hidden="true">
                        <circle cx="8" cy="8" r="6" stroke="currentColor" strokeWidth="2" strokeDasharray="25" strokeDashoffset="10"/>
                      </svg>
                      Sending…
                      <style>{`@keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }`}</style>
                    </>
                  ) : (
                    <>
                      Send Message
                      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                        <path d="M1 8l13-6-6 13-2-5-5-2z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                    </>
                  )}
                </button>

                <p
                  style={{
                    textAlign: 'center',
                    fontSize: '0.75rem',
                    color: 'var(--color-muted)',
                    marginTop: '12px',
                  }}
                >
                  By submitting, you agree to our{' '}
                  <span style={{ color: 'var(--color-primary)', cursor: 'pointer' }}>Privacy Policy</span>.
                  We never share your data.
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
