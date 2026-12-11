import React, { useEffect, useRef } from 'react';
import { site } from '../../data/siteData';
import ChatMenu from './ChatMenu';
import './ChatHeader.css';

export default function ChatHeader({ menuOpen, onMenuToggle, onMenuClose, onMenuAction, whatsappHref, onClose }) {
  const menuRoot = useRef(null);

  useEffect(() => {
    if (!menuOpen) return undefined;

    function closeOnOutsidePointer(event) {
      if (!menuRoot.current?.contains(event.target)) onMenuClose();
    }

    document.addEventListener('pointerdown', closeOnOutsidePointer);
    return () => document.removeEventListener('pointerdown', closeOnOutsidePointer);
  }, [menuOpen, onMenuClose]);

  return (
    <header className="support-header">
      <div className="support-brand">
        <span className="support-brand-avatar" aria-hidden="true">
          {site.logo ? <img src={site.logo} alt="" /> : 'SO'}
        </span>
        <span className="support-brand-copy">
          <strong>Studio Orange</strong>
          <span>We Love Photography</span>
        </span>
      </div>
      <div className="support-header-tools" ref={menuRoot}>
        <button
          type="button"
          className="support-icon-button support-menu-trigger"
          aria-label="Chat options"
          aria-haspopup="menu"
          aria-expanded={menuOpen}
          onClick={onMenuToggle}
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <circle cx="5" cy="12" r="1.7" />
            <circle cx="12" cy="12" r="1.7" />
            <circle cx="19" cy="12" r="1.7" />
          </svg>
        </button>
        {menuOpen && (
          <ChatMenu
            onAction={onMenuAction}
            whatsappHref={whatsappHref}
            phone={site.phone}
          />
        )}
        <button
          type="button"
          className="support-icon-button"
          aria-label="Close chat"
          onClick={onClose}
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="m6 6 12 12M18 6 6 18" />
          </svg>
        </button>
      </div>
    </header>
  );
}
