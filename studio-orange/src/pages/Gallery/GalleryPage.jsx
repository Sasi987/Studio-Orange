import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { site } from '../../data/siteData';
import { galleryCategories } from '../../data/navigationData';
import './GalleryPage.css';

export default function GalleryPage() {
  const { category: slug } = useParams();
  const current = slug ? galleryCategories.find((item) => item.slug === slug) : null;
  const [preview, setPreview] = useState(null);
  const category = current || { label: 'Photography Gallery', slug: '', images: [] };
  const images = category.images || [];

  useEffect(() => {
    if (!preview) return undefined;
    function closeOnEscape(event) {
      if (event.key === 'Escape') setPreview(null);
    }
    document.addEventListener('keydown', closeOnEscape);
    return () => document.removeEventListener('keydown', closeOnEscape);
  }, [preview]);

  if (slug && !current) {
    return (
      <main className="page-shell gallery-page">
        <section className="page-empty">
          <h1>Gallery category not found</h1>
          <Link className="btn" to="/gallery">Browse gallery categories</Link>
        </section>
      </main>
    );
  }

  return (
    <main className="page-shell gallery-page">
      <section className="page-hero gallery-hero">
        <span className="page-eyebrow">Studio Orange · Photography</span>
        <h1>{category.label}</h1>
        <p>Browse the Studio Orange photography collection. Enquire to discuss availability and coverage.</p>
        <Link className="btn" to={`/booking?${new URLSearchParams({ service: `${category.label} photography` })}`}>
          Enquire about photography
        </Link>
      </section>

      <nav className="gallery-tabs" aria-label="Gallery categories">
        <Link className={!slug ? 'gallery-tab active' : 'gallery-tab'} to="/gallery" aria-current={!slug ? 'page' : undefined}>
          All
        </Link>
        {galleryCategories.map((item) => (
          <Link
            className={slug === item.slug ? 'gallery-tab active' : 'gallery-tab'}
            key={item.slug}
            to={item.path}
            aria-current={slug === item.slug ? 'page' : undefined}
          >
            {item.label}
          </Link>
        ))}
      </nav>

      {images.length ? (
        <section className="gallery-grid" aria-label={`${category.label} images`}>
          {images.map((image, index) => (
            <button
              className="gallery-card"
              type="button"
              key={image.src}
              onClick={() => setPreview(image)}
              aria-label={`Preview ${image.alt || `${category.label} image ${index + 1}`}`}
            >
              <img src={image.src} alt={image.alt || category.label} loading="lazy" />
              {image.caption && <span>{image.caption}</span>}
            </button>
          ))}
        </section>
      ) : (
        <section className="gallery-empty">
          <div className="gallery-empty-art" aria-hidden="true"><span>SO</span></div>
          <h2>Approved gallery images are not available yet</h2>
          <p>Original Studio Orange photographs will be shown here once they are added to the project.</p>
          <a
            className="btn"
            href={`${site.whatsapp}?text=${encodeURIComponent(`Hello Studio Orange, I would like to enquire about ${category.label}.`)}`}
            target="_blank"
            rel="noreferrer"
          >
            Enquire on WhatsApp
          </a>
        </section>
      )}

      {preview && (
        <div
          className="gallery-lightbox"
          role="presentation"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setPreview(null);
          }}
        >
          <section className="lightbox-panel" role="dialog" aria-modal="true" aria-label="Image preview">
            <button className="lightbox-close" type="button" onClick={() => setPreview(null)} aria-label="Close image preview">
              ×
            </button>
            <img src={preview.src} alt={preview.alt || category.label} />
            {preview.caption && <p>{preview.caption}</p>}
          </section>
        </div>
      )}
    </main>
  );
}
