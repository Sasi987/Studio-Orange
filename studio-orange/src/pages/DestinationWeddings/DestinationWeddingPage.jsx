import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { destinationCategories } from '../../data/navigationData';
import './DestinationWeddingPage.css';

export default function DestinationWeddingPage() {
  const { destination: slug } = useParams();
  const destination = slug
    ? destinationCategories.find((item) => item.slug === slug)
    : null;
  const bookingQuery = new URLSearchParams({
    service: 'Destination wedding photography enquiry',
    ...(destination ? { location: destination.label } : {})
  }).toString();

  if (slug && !destination) {
    return (
      <main className="page-shell destination-page">
        <section className="page-empty">
          <h1>Destination not found</h1>
          <Link className="btn" to="/destination-weddings">View destinations</Link>
        </section>
      </main>
    );
  }

  return (
    <main className="page-shell destination-page">
      <section className="page-hero destination-hero">
        <span className="page-eyebrow">Studio Orange · Enquiries</span>
        <h1>{destination ? `Photography in ${destination.label}` : 'Destination Wedding Enquiries'}</h1>
        <p>
          {destination
            ? `Considering a celebration in ${destination.label}? Contact Studio Orange to discuss your requirements. Travel, availability, and coverage arrangements are subject to confirmation.`
            : 'Tell us where your celebration will take place. Travel, availability, and coverage arrangements are confirmed individually.'}
        </p>
        <Link className="btn" to={`/booking?${bookingQuery}`}>Send an enquiry</Link>
      </section>
      <section className="destination-list" aria-label="Destination categories">
        {destinationCategories.map((item) => (
          <Link className={destination?.slug === item.slug ? 'destination-chip active' : 'destination-chip'} key={item.slug} to={item.path}>
            {item.label}
          </Link>
        ))}
      </section>
      <p className="destination-disclaimer">
        Destination names are enquiry categories only; no international branch, completed project, or service availability is implied.
      </p>
    </main>
  );
}
