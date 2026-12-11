import React from 'react';
import './ChatNavigation.css';

export default function ChatNavigation({ activeTab, onSelect }) {
  return (
    <nav className="support-chat-navigation" aria-label="Support widget sections">
      <button
        type="button"
        className={activeTab === 'home' ? 'is-active' : ''}
        aria-current={activeTab === 'home' ? 'page' : undefined}
        onClick={() => onSelect('home')}
      >
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="m4 10 8-6 8 6v9h-6v-6h-4v6H4z" />
        </svg>
        Home
      </button>
      <button
        type="button"
        className={activeTab === 'chat' ? 'is-active' : ''}
        aria-current={activeTab === 'chat' ? 'page' : undefined}
        onClick={() => onSelect('chat')}
      >
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M4.5 5.5h15v11h-9l-5 3v-3h-1z" />
          <path d="M8 9h8M8 12h5" />
        </svg>
        Chat
      </button>
      <p>Powered by <strong>RETURN I TECH SOLUTIONS</strong></p>
    </nav>
  );
}
