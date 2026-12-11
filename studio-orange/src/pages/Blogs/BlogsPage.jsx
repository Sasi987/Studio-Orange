import React from 'react';
import FeaturedBlogs from '../../components/FeaturedBlogs/FeaturedBlogs';
import './BlogsPage.css';

export default function BlogsPage() {
  return (
    <main className="page-shell blogs-page">
      <section className="page-hero blogs-hero">
        <span className="page-eyebrow">Studio Orange · Journal</span>
        <h1>Blogs</h1>
        <p>Read stories and updates from Studio Orange. Approved blog articles will appear here when available.</p>
      </section>
      <FeaturedBlogs />
    </main>
  );
}
