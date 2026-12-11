import React from 'react';
import { Link } from 'react-router-dom';
import BestOf2026 from '../../components/BestOf2026/BestOf2026';
import MonthlyRewind from '../../components/MonthlyRewind/MonthlyRewind';
import PhotographyCarousel from '../../components/PhotographyCarousel/PhotographyCarousel';
import './LatestShootsPage.css';

export default function LatestShootsPage({ section = 'all' }) {
  const showMonthly = section === 'all' || section === 'monthly';
  const showBest = section === 'all' || section === 'best';

  return (
    <main className="page-shell latest-shoots-page">
      <section className="page-hero latest-hero">
        <span className="page-eyebrow">Studio Orange · Recent work</span>
        <h1>{section === 'monthly' ? 'Monthly Rewind' : section === 'best' ? 'Best of 2026' : 'Latest Shoots'}</h1>
        <p>Explore the latest shoot collections. Approved images and collection details will appear when available.</p>
        <nav className="latest-tabs" aria-label="Latest shoot collections">
          <Link to="/latest-shoots">All collections</Link>
          <Link to="/monthly-rewind">Monthly Rewind</Link>
          <Link to="/best-of-2026">Best of 2026</Link>
          <Link to="/blogs">Blogs</Link>
        </nav>
      </section>
      {showMonthly && <MonthlyRewind />}
      {showBest && (
        <>
          <BestOf2026 />
          <PhotographyCarousel />
        </>
      )}
    </main>
  );
}
