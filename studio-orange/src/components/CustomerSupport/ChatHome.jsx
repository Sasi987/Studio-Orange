import React from 'react';
import { welcomeActions } from '../../data/chatData';
import './ChatHome.css';

function CardIcon({ kind }) {
  const paths = {
    chat: <><path d="M5 5.5h14v10H11l-4.5 3v-3H5z" /><path d="M8 9h8M8 12h5" /></>,
    quote: <><path d="M7 4.5h10v15H7z" /><path d="M9.5 8h5M9.5 11h5M9.5 14h3" /></>,
    camera: <><path d="M4.5 8h3l1.5-2h6l1.5 2h3v10h-15z" /><circle cx="12" cy="13" r="3" /></>,
    gallery: <><rect x="4.5" y="5" width="15" height="14" rx="1" /><circle cx="9" cy="9.5" r="1.2" /><path d="m5 17 4-4 3 2 3-4 4 5" /></>,
    contact: <><path d="M6 4.5h12v15H6z" /><path d="M9 8h6M9 11h6M9 14h3" /></>
  };

  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <g fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.6">
        {paths[kind]}
      </g>
    </svg>
  );
}

export default function ChatHome({ onAction }) {
  return (
    <div className="support-home">
      <div className="support-welcome">
        <span className="support-welcome-eyebrow">STUDIO ORANGE SUPPORT</span>
        <h2>Hi there! <span aria-hidden="true">👋</span></h2>
        <p>Welcome to Studio Orange.<br />How can we help you today?</p>
      </div>
      <div className="support-action-cards" aria-label="Support options">
        {welcomeActions.map((action) => (
          <button
            className="support-action-card"
            key={action.id}
            type="button"
            onClick={() => onAction(action.id)}
          >
            <span className="support-card-icon"><CardIcon kind={action.icon} /></span>
            <span className="support-card-copy">
              <strong>{action.title}</strong>
              <small>{action.description}</small>
            </span>
            <span className="support-card-chevron" aria-hidden="true">›</span>
          </button>
        ))}
      </div>
      <p className="support-home-note">Automated assistance is available here. Availability and booking details are confirmed only after direct enquiry.</p>
    </div>
  );
}
