import React, { useEffect, useRef } from 'react';
import './ChatMenu.css';

export default function ChatMenu({ onAction, whatsappHref, phone }) {
  const menuRoot = useRef(null);

  useEffect(() => {
    menuRoot.current?.querySelector('[role="menuitem"]')?.focus();
  }, []);

  function handleKeyDown(event) {
    if (!['ArrowDown', 'ArrowUp', 'Home', 'End'].includes(event.key)) return;
    event.preventDefault();
    const items = [...menuRoot.current.querySelectorAll('[role="menuitem"]')];
    const currentIndex = items.indexOf(document.activeElement);
    const nextIndex = event.key === 'Home'
      ? 0
      : event.key === 'End'
        ? items.length - 1
        : (currentIndex + (event.key === 'ArrowDown' ? 1 : -1) + items.length) % items.length;
    items[nextIndex]?.focus();
  }

  return (
    <div
      ref={menuRoot}
      className="support-chat-menu"
      role="menu"
      aria-label="Chat options menu"
      onKeyDown={handleKeyDown}
    >
      <button type="button" role="menuitem" onClick={() => onAction('new')}>
        Start New Conversation
      </button>
      <button type="button" role="menuitem" onClick={() => onAction('clear')}>
        Clear Chat History
      </button>
      <a role="menuitem" href={whatsappHref} target="_blank" rel="noreferrer">
        Contact via WhatsApp
      </a>
      <a role="menuitem" href={`tel:${phone}`}>
        Call Studio Orange
      </a>
      <button type="button" role="menuitem" onClick={() => onAction('close')}>
        Close Chat
      </button>
    </div>
  );
}
