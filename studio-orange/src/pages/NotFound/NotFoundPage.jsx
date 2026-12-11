import React from 'react';
import { Link } from 'react-router-dom';
import './NotFoundPage.css';

export default function NotFoundPage() {
  return (
    <main className="page-shell not-found-page">
      <section className="page-empty">
        <span className="page-eyebrow">Studio Orange</span>
        <h1>Page not found</h1>
        <p>This address does not match an available Studio Orange page.</p>
        <Link className="btn" to="/">Return to homepage</Link>
      </section>
    </main>
  );
}
