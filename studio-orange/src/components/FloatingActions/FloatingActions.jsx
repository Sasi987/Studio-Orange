import React from 'react';
import { site } from '../../data/siteData';
import CustomerSupport from '../CustomerSupport/CustomerSupport';
import './FloatingActions.css';

export default function FloatingActions() {
  return (
    <aside className="floating" aria-label="Quick actions">
      <div className="floating-bar">
        <a
          className="floating-whatsapp"
          href={site.whatsapp}
          target="_blank"
          rel="noreferrer"
          aria-label="Contact Studio Orange on WhatsApp"
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M12.04 2a9.9 9.9 0 0 0-8.5 15l-1.3 4.7 4.8-1.3A10 10 0 1 0 12.04 2Zm0 18.1a8.1 8.1 0 0 1-4.1-1.1l-.3-.2-2.8.8.8-2.7-.2-.3a8.1 8.1 0 1 1 6.6 3.5Z" />
            <path d="M16.5 13.8c-.2-.1-1.3-.7-1.5-.8-.2-.1-.4-.1-.5.1-.2.2-.6.8-.8.9-.1.2-.3.2-.5.1-.2-.1-.9-.3-1.8-1.1-.7-.6-1.1-1.3-1.3-1.5-.1-.2 0-.3.1-.4l.4-.5c.1-.1.2-.3.2-.4.1-.2 0-.3 0-.4s-.5-1.2-.7-1.6c-.2-.4-.4-.3-.5-.3h-.4c-.2 0-.4.1-.6.3-.2.2-.8.8-.8 1.9s.8 2.2.9 2.4c.1.2 1.6 2.5 3.8 3.4.5.2.9.4 1.2.4.5.2 1 .2 1.3.1.4-.1 1.3-.5 1.5-1 .2-.5.2-.9.1-1-.1-.2-.3-.2-.5-.3Z" />
          </svg>
          <span className="floating-sr-only">WhatsApp</span>
        </a>
        <CustomerSupport />
      </div>
      <button
        type="button"
        className="floating-back-top"
        aria-label="Back to top"
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      >
        <span aria-hidden="true">↑</span>
      </button>
    </aside>
  );
}
