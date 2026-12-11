import React from 'react';
import { site } from '../../data/siteData';
import './BookingBanner.css';

export default function BookingBanner() {
  return (
    <section className="booking">
      <div>
        <h2>BOOK US NOW</h2>
        <p>Contact Studio Orange for your special occasions.</p>
      </div>
      <a href={`tel:${site.phone}`}>☎ +91 99448 45945</a>
    </section>
  );
}
