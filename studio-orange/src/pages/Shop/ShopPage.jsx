import React from 'react';
import { site } from '../../data/siteData';
import './ShopPage.css';

const productMessage = 'Hello Studio Orange, please share the currently available products and details.';

export default function ShopPage() {
  return (
    <main className="page-shell shop-page">
      <section className="page-hero shop-hero">
        <span className="page-eyebrow">Studio Orange · Shop</span>
        <h1>Studio Orange Shop</h1>
        <p>Product information is not currently available. Contact us to ask about availability.</p>
        <a
          className="btn"
          href={`${site.whatsapp}?text=${encodeURIComponent(productMessage)}`}
          target="_blank"
          rel="noreferrer"
        >
          Enquire about products on WhatsApp
        </a>
      </section>
      <nav className="shop-categories" aria-label="Product categories">
        <a href="#products" aria-current="page">All products</a>
      </nav>
      <section className="shop-content" id="products">
        <h2>Product availability</h2>
        <p>No approved product listings, categories, or prices are available yet.</p>
        <div className="product-empty">
          <span className="product-empty-mark" aria-hidden="true">SO</span>
          <div>
            <h3>Product details</h3>
            <p>Product descriptions and availability will be shown here once approved information is provided.</p>
          </div>
          <a
            className="btn outline"
            href={`${site.whatsapp}?text=${encodeURIComponent(productMessage)}`}
            target="_blank"
            rel="noreferrer"
          >
            Ask about products
          </a>
        </div>
      </section>
    </main>
  );
}
