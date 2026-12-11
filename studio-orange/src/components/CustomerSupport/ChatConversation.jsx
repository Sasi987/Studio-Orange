import React, { useEffect, useRef } from 'react';
import './ChatConversation.css';

function displayTime(timestamp) {
  const date = new Date(timestamp);
  if (!Number.isFinite(date.getTime())) return '';
  return new Intl.DateTimeFormat(undefined, { hour: 'numeric', minute: '2-digit' }).format(date);
}

export default function ChatConversation({ messages, onAction, whatsappHref, phone }) {
  const threadEnd = useRef(null);

  useEffect(() => {
    if (messages.length === 0) return;
    threadEnd.current?.scrollIntoView({ behavior: 'smooth', block: 'end' });
  }, [messages]);

  return (
    <div className="support-chat-thread" aria-live="polite" aria-relevant="additions text">
      {messages.length === 0 ? (
        <div className="support-chat-empty">
          <span className="support-chat-empty-icon" aria-hidden="true">SO</span>
          <strong>How can we help?</strong>
          <p>Choose a suggested question or send us a message. Replies here are automated assistance.</p>
        </div>
      ) : (
        messages.map((message) => (
          <article className={`support-message support-message-${message.role}`} key={message.id}>
            {message.role === 'assistant' && (
              <span className="support-message-author">Automated assistance</span>
            )}
            <div className="support-message-bubble">{message.text}</div>
            {message.action?.type === 'call' && (
              <a className="support-message-action" href={`tel:${phone}`}>
                {message.action.label}
              </a>
            )}
            {message.action && !['call', 'whatsapp'].includes(message.action.type) && (
              <button
                type="button"
                className="support-message-action"
                onClick={() => onAction(message.action)}
              >
                {message.action.label}
              </button>
            )}
            {message.role === 'assistant' && message.handoff && (
              <a className="support-message-action" href={whatsappHref} target="_blank" rel="noreferrer">
                Continue on WhatsApp
              </a>
            )}
            <time dateTime={message.timestamp}>{displayTime(message.timestamp)}</time>
          </article>
        ))
      )}
      <div ref={threadEnd} />
    </div>
  );
}
