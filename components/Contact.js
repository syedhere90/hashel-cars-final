"use client";

import { useState } from "react";

const initialForm = { name: "", email: "", phone: "", message: "" };

export default function Contact() {
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);

  const update = (field) => (event) => {
    setForm((current) => ({ ...current, [field]: event.target.value }));
    setErrors((current) => ({ ...current, [field]: "" }));
  };

  const validate = () => {
    const next = {};
    if (!form.name.trim()) next.name = "Please tell us your name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = "Enter a valid email address.";
    }
    if (!/^[0-9+()\s-]{7,20}$/.test(form.phone.trim())) {
      next.phone = "Enter a valid phone number.";
    }
    if (form.message.trim().length < 10) {
      next.message = "Please add a little more detail (10+ characters).";
    }
    return next;
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const next = validate();
    setErrors(next);

    if (Object.keys(next).length > 0) {
      setSent(false);
      return;
    }

    setSent(true);
    setForm(initialForm);
  };

  return (
    <section className="section contact" id="contact">
      <div className="container contact__inner">
        <div className="contact__intro">
          <span className="eyebrow eyebrow--light">Contact us</span>
          <h2 className="section-title section-title--light">Ready for a test drive?</h2>
          <p className="contact__lead">
            Send us a message and a member of the Hashel team will get back to you within one
            working day. Or simply pick up the phone — we like a chat.
          </p>

          <ul className="contact__details">
            <li>
              <span className="contact__icon" aria-hidden="true">
                <svg viewBox="0 0 24 24">
                  <path
                    d="M6.6 3.5h3l1.4 4-2 1.5a12 12 0 0 0 5.9 5.9l1.5-2 4 1.4v3c0 1.7-1.4 3-3.1 3A16.9 16.9 0 0 1 3.6 6.6c0-1.7 1.3-3.1 3-3.1Z"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.7"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
              <div>
                <span>Call us</span>
                <a href="tel:01215550148">0121 555 0148</a>
              </div>
            </li>
            <li>
              <span className="contact__icon" aria-hidden="true">
                <svg viewBox="0 0 24 24">
                  <rect x="3" y="5" width="18" height="14" rx="2.5" fill="none" stroke="currentColor" strokeWidth="1.7" />
                  <path d="m4 7 8 6 8-6" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
              <div>
                <span>Email us</span>
                <a href="mailto:sales@hashelcarsales.co.uk">sales@hashelcarsales.co.uk</a>
              </div>
            </li>
            <li>
              <span className="contact__icon" aria-hidden="true">
                <svg viewBox="0 0 24 24">
                  <path d="M12 21s7-5.6 7-11a7 7 0 1 0-14 0c0 5.4 7 11 7 11Z" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
                  <circle cx="12" cy="10" r="2.6" fill="none" stroke="currentColor" strokeWidth="1.7" />
                </svg>
              </span>
              <div>
                <span>Visit the showroom</span>
                <address>Unit 7, Coventry Road, Birmingham B25 8FP</address>
              </div>
            </li>
          </ul>

          <p className="contact__hours">Mon – Sat: 9:00am – 6:00pm · Sunday: by appointment</p>
        </div>

        <div className="contact__card">
          {sent ? (
            <div className="contact__success" role="status">
              <span className="contact__success-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24">
                  <circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" strokeWidth="1.6" />
                  <path d="m8 12.4 2.6 2.6 5.4-5.6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
              <h3>Message sent</h3>
              <p>Thanks for getting in touch. We&apos;ll call or email you within one working day.</p>
              <button type="button" className="btn btn--dark" onClick={() => setSent(false)}>
                Send another enquiry
              </button>
            </div>
          ) : (
            <form className="contact__form" onSubmit={handleSubmit} noValidate>
              <h3>Contact now</h3>
              <p className="contact__form-sub">Fields marked with * are required.</p>

              <div className="field">
                <label htmlFor="name">Name *</label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  placeholder="Your full name"
                  value={form.name}
                  onChange={update("name")}
                  aria-invalid={Boolean(errors.name)}
                />
                {errors.name && <span className="field__error">{errors.name}</span>}
              </div>

              <div className="contact__form-row">
                <div className="field">
                  <label htmlFor="email">Email address *</label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    placeholder="you@example.com"
                    value={form.email}
                    onChange={update("email")}
                    aria-invalid={Boolean(errors.email)}
                  />
                  {errors.email && <span className="field__error">{errors.email}</span>}
                </div>

                <div className="field">
                  <label htmlFor="phone">Phone number *</label>
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    autoComplete="tel"
                    placeholder="07xxx xxxxxx"
                    value={form.phone}
                    onChange={update("phone")}
                    aria-invalid={Boolean(errors.phone)}
                  />
                  {errors.phone && <span className="field__error">{errors.phone}</span>}
                </div>
              </div>

              <div className="field">
                <label htmlFor="message">Message *</label>
                <textarea
                  id="message"
                  name="message"
                  rows="5"
                  placeholder="Tell us which car you're interested in, or ask us a question..."
                  value={form.message}
                  onChange={update("message")}
                  aria-invalid={Boolean(errors.message)}
                />
                {errors.message && <span className="field__error">{errors.message}</span>}
              </div>

              <button type="submit" className="btn btn--dark btn--full">
                Contact now
              </button>
              <p className="contact__privacy">
                We only use your details to answer your enquiry. No mailing lists, ever.
              </p>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
