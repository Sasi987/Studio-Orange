import React, { useId, useState } from 'react';
import { createWhatsAppEnquiryUrl, isValidIndianMobileNumber, isValidMobilePhone } from '../../utils/enquiry';
import './BookingForm.css';

function localDateString(date) {
  const offset = date.getTimezoneOffset();
  return new Date(date.getTime() - offset * 60000).toISOString().slice(0, 10);
}

export default function BookingForm({ initialService = '', initialLocation = '', indianMobileOnly = false }) {
  const [phoneError, setPhoneError] = useState('');
  const [whatsAppUrl, setWhatsAppUrl] = useState('');
  const phoneErrorId = useId();

  function submitEnquiry(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const values = Object.fromEntries(new FormData(form).entries());

    const validPhone = indianMobileOnly
      ? isValidIndianMobileNumber(values.mobile)
      : isValidMobilePhone(values.mobile);

    if (!validPhone) {
      setPhoneError(indianMobileOnly
        ? 'Enter a valid Indian mobile number (10 digits, starting with 6–9).'
        : 'Enter a valid phone number containing 10 to 15 digits.');
      setWhatsAppUrl('');
      form.elements.mobile.focus();
      return;
    }

    setPhoneError('');
    const url = createWhatsAppEnquiryUrl('Studio Orange booking enquiry', {
      Name: values.name,
      Mobile: values.mobile,
      Email: values.email,
      Service: values.service,
      'Event date': values.date,
      'Event location': values.location,
      Message: values.message
    });
    setWhatsAppUrl(url);
    window.open(url, '_blank', 'noopener,noreferrer');
  }

  return (
    <form className="enquiry-form booking-form" onSubmit={submitEnquiry}>
      <div className="form-grid">
        <label>
          Customer name <span aria-hidden="true">*</span>
          <input autoComplete="name" name="name" required />
        </label>
        <label>
          Mobile number <span aria-hidden="true">*</span>
          <input
            autoComplete="tel"
            name="mobile"
            type="tel"
            inputMode="tel"
            minLength="7"
            maxLength="24"
            aria-describedby={phoneError ? phoneErrorId : undefined}
            onChange={() => setPhoneError('')}
            required
          />
          {phoneError && <small className="field-error" id={phoneErrorId}>{phoneError}</small>}
        </label>
        <label>
          Email address <span aria-hidden="true">*</span>
          <input autoComplete="email" name="email" type="email" required />
        </label>
        <label>
          Photography service <span aria-hidden="true">*</span>
          <input name="service" defaultValue={initialService} required />
        </label>
        <label>
          Event date <span aria-hidden="true">*</span>
          <input name="date" type="date" min={localDateString(new Date())} required />
        </label>
        <label>
          Event location <span aria-hidden="true">*</span>
          <input name="location" defaultValue={initialLocation} required />
        </label>
        <label className="form-wide">
          Message
          <textarea name="message" rows="4" />
        </label>
      </div>
      <div className="form-submit-row">
        <button className="btn" type="submit">Submit enquiry to WhatsApp</button>
        <p>Review and send your enquiry in WhatsApp. No booking is confirmed by this form.</p>
      </div>
      {whatsAppUrl && (
        <div className="form-result" role="status">
          <p>Enquiry details are ready. Continue to WhatsApp and press send to contact Studio Orange.</p>
          <a className="btn" href={whatsAppUrl} target="_blank" rel="noreferrer">Continue to WhatsApp</a>
        </div>
      )}
    </form>
  );
}
