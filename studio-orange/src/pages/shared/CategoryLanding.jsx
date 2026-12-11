import React from 'react';
import { Link } from 'react-router-dom';
import { site } from '../../data/siteData';
import { babyCategories, weddingCategories } from '../../data/navigationData';
import './CategoryLanding.css';

export default function CategoryLanding({ kind, category }) {
  const isWedding = kind === 'wedding';
  const categories = isWedding ? weddingCategories : babyCategories;
  const current = category
    ? categories.find((item) => item.slug === category)
    : categories[0];
  const homePath = isWedding ? '/weddings' : '/baby-photography';

  if (!current) {
    return (
      <main className="page-shell category-page">
        <section className="page-empty">
          <h1>Category not found</h1>
          <p>Choose an available category to continue.</p>
          <Link className="btn" to={homePath}>View all {isWedding ? 'weddings' : 'baby photography'}</Link>
        </section>
      </main>
    );
  }

  const title = current.label;
  const service = current.slug
    ? `${title} photography`
    : isWedding ? 'Wedding photography' : 'Baby photography';
  const bookingQuery = new URLSearchParams({ service }).toString();

  return (
    <main className="page-shell category-page">
      <section className="page-hero category-hero">
        <span className="page-eyebrow">Studio Orange · {isWedding ? 'Weddings' : 'Baby Photography'}</span>
        <h1>{title}</h1>
        <p>
          {isWedding
            ? 'Explore wedding photography categories and enquire about coverage for your celebration. Availability and arrangements are confirmed individually.'
            : 'Explore baby photography categories and enquire about a session. Availability, session details, and arrangements are confirmed individually.'}
        </p>
        <Link className="btn" to={`/booking?${bookingQuery}`}>Enquire about a session</Link>
      </section>

      <nav className="category-tabs" aria-label={`${isWedding ? 'Wedding' : 'Baby photography'} categories`}>
        {categories.map((item) => (
          <Link
            className={item.slug === current.slug ? 'category-tab active' : 'category-tab'}
            key={item.path}
            to={item.path}
            aria-current={item.slug === current.slug ? 'page' : undefined}
          >
            {item.label}
          </Link>
        ))}
      </nav>

      <section className="category-content">
        <div>
          <span className="page-eyebrow">Studio Orange</span>
          <h2>{service} Enquiry</h2>
          <p>
            Contact Studio Orange to discuss your requirements. We will confirm service availability,
            coverage, and any event details directly with you.
          </p>
          <a
            className="text-link"
            href={`${site.whatsapp}?text=${encodeURIComponent(`Hello Studio Orange, I would like to enquire about ${service}.`)}`}
            target="_blank"
            rel="noreferrer"
          >
            Ask about availability on WhatsApp
          </a>
        </div>
        <div className="category-note" aria-label="Gallery availability">
          <span className="category-note-mark" aria-hidden="true">SO</span>
          <p>Approved photographs for this category will appear here when available.</p>
        </div>
      </section>
    </main>
  );
}
