import React, { useState } from 'react';
import './ChatInput.css';

export default function ChatInput({ onSend }) {
  const [value, setValue] = useState('');

  function submit(event) {
    event.preventDefault();
    const message = value.trim();
    if (!message) return;
    onSend(message);
    setValue('');
  }

  function handleKeyDown(event) {
    if (event.key === 'Enter' && !event.shiftKey) {
      event.preventDefault();
      event.currentTarget.form?.requestSubmit();
    }
  }

  return (
    <div className="support-chat-compose">
      <form className="support-chat-input" onSubmit={submit}>
        <label className="support-sr-only" htmlFor="support-chat-message">Write a message</label>
        <input
          id="support-chat-message"
          autoComplete="off"
          maxLength={2000}
          onChange={(event) => setValue(event.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Write a message..."
          type="text"
          value={value}
        />
        <button type="submit" aria-label="Send message" disabled={!value.trim()}>
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="m4 11 16-7-6.5 16-2.2-6.2L4 11Z" />
            <path d="m11.3 13.8 4.1-4.1" />
          </svg>
        </button>
      </form>
      <p className="support-chat-privacy">Chat history stays on this device. Avoid sharing private or payment details here.</p>
    </div>
  );
}
