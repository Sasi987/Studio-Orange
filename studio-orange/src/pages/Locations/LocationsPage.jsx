import React from 'react';
import { site } from '../../data/siteData';
import './LocationsPage.css';

const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(site.address)}`;
const whatsappUrl = `${site.whatsapp}?text=${encodeURIComponent('Hello Studio Orange, I would like to enquire about your Pachchal location.')}`;

export default function LocationsPage() {
  return (
    <main className="page-shell locations-page">
      <section className="page-hero locations-hero">
        <span className="page-eyebrow">Studio Orange · Visit us</span>
        <h1>Our location</h1>
        <p>Contact us before visiting to confirm availability.</p>
      </section>
      <section className="location-card">
        <div className="location-mark" aria-hidden="true">SO</div>
        <div>
          <span className="page-eyebrow">Studio Orange</span>
          <h2>Pachchal – Tirupattur</h2>
          <address>{site.address}</address>
          <div className="location-actions">
            <a className="btn" href={directionsUrl} target="_blank" rel="noreferrer">Google Maps directions</a>
            <a className="btn outline" href={`tel:${site.phone}`}>Call +91 99448 45945</a>
            <a className="location-whatsapp" href={whatsappUrl} target="_blank" rel="noreferrer">WhatsApp enquiry</a>
          </div>
        </div>
      </section>
    </main>
  );
}
