import React, { useEffect } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import BookingForm from '../../components/BookingForm/BookingForm';
import './BookingPage.css';

export default function BookingPage() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  useEffect(() => {
    function closeOnEscape(event) {
      if (event.key === 'Escape') {
        navigate('/');
      }
    }
    document.addEventListener('keydown', closeOnEscape);
    return () => document.removeEventListener('keydown', closeOnEscape);
  }, [navigate]);

  return (
    <main className="page-shell booking-page">
      <section className="page-hero booking-hero">
        <span className="page-eyebrow">Studio Orange · Enquiry</span>
        <h1>Tell us about your celebration</h1>
        <p>Share your details and continue in WhatsApp to discuss availability. This enquiry does not confirm a booking.</p>
        <Link className="booking-close" to="/" aria-label="Close enquiry and return home">× <span>Close</span></Link>
      </section>
      <section className="booking-form-panel" aria-label="Booking enquiry form">
        <BookingForm
          initialService={searchParams.get('service') || ''}
          initialLocation={searchParams.get('location') || ''}
        />
      </section>
    </main>
  );
}
