import React, { useState } from 'react';
import { createWhatsAppEnquiryUrl, isValidMobilePhone } from '../../utils/enquiry';
import './CareersPage.css';

export default function CareersPage() {
  const [phoneError, setPhoneError] = useState('');
  const [whatsAppUrl, setWhatsAppUrl] = useState('');

  function submitApplication(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const values = Object.fromEntries(new FormData(form).entries());

    if (!isValidMobilePhone(values.phone)) {
      setPhoneError('Enter a valid phone number containing 10 to 15 digits.');
      setWhatsAppUrl('');
      form.elements.phone.focus();
      return;
    }

    setPhoneError('');
    const url = createWhatsAppEnquiryUrl('Studio Orange career enquiry', {
      Name: values.name,
      Phone: values.phone,
      Email: values.email,
      'Interested role': values.role,
      Experience: values.experience,
      Message: values.message
    });
    setWhatsAppUrl(url);
    window.open(url, '_blank', 'noopener,noreferrer');
  }

  return (
    <main className="page-shell careers-page">
      <section className="page-hero careers-hero">
        <span className="page-eyebrow">Studio Orange · Careers</span>
        <h1>Start a conversation with our team</h1>
        <p>No confirmed vacancies are listed. You may send a general career enquiry for consideration.</p>
      </section>
      <section className="careers-form-panel" id="application">
        <h2>Career enquiry</h2>
        <p>Share your details and continue in WhatsApp. This form does not represent a job offer or guarantee of a response.</p>
        <form className="enquiry-form career-form" onSubmit={submitApplication}>
          <div className="form-grid">
            <label>
              Full name <span aria-hidden="true">*</span>
              <input autoComplete="name" name="name" required />
            </label>
            <label>
              Phone number <span aria-hidden="true">*</span>
              <input
                autoComplete="tel"
                name="phone"
                type="tel"
                inputMode="tel"
                minLength="7"
                maxLength="24"
                aria-describedby={phoneError ? 'career-phone-error' : undefined}
                onChange={() => setPhoneError('')}
                required
              />
              {phoneError && <small className="field-error" id="career-phone-error">{phoneError}</small>}
            </label>
            <label>
              Email address <span aria-hidden="true">*</span>
              <input autoComplete="email" name="email" type="email" required />
            </label>
            <label>
              Interested job role <span aria-hidden="true">*</span>
              <input name="role" placeholder="Role you are interested in" required />
            </label>
            <label>
              Experience
              <input name="experience" placeholder="Years or relevant background" />
            </label>
            <label className="form-wide">
              Message
              <textarea name="message" rows="4" />
            </label>
          </div>
          <div className="form-submit-row">
            <button className="btn" type="submit">Submit enquiry to WhatsApp</button>
            <p>Review and send your details in WhatsApp.</p>
          </div>
          {whatsAppUrl && (
            <div className="form-result" role="status">
              <p>Your career enquiry is ready. Continue to WhatsApp and press send to contact Studio Orange.</p>
              <a className="btn" href={whatsAppUrl} target="_blank" rel="noreferrer">Continue to WhatsApp</a>
            </div>
          )}
        </form>
      </section>
    </main>
  );
}
