import React from 'react';
import { Link } from 'react-router-dom';
import './Action.css';

export default function Action({ href, children, outline = false }) {
  if (!href) {
    return (
      <button
        className={`btn${outline ? ' outline' : ''}`}
        disabled
        title="Destination pending client approval"
      >
        {children}
      </button>
    );
  }

  if (href.startsWith('/') || href.startsWith('#')) {
    return (
      <Link className={`btn${outline ? ' outline' : ''}`} to={href}>
        {children}
      </Link>
    );
  }

  return (
    <a className={`btn${outline ? ' outline' : ''}`} href={href}>
      {children}
    </a>
  );
}
