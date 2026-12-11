import React from 'react';
import { quickReplies } from '../../data/chatData';
import './QuickReplies.css';

export default function QuickReplies({ onSelect }) {
  return (
    <div className="support-quick-replies" aria-label="Suggested questions">
      {quickReplies.map((reply) => (
        <button key={reply.id} type="button" onClick={() => onSelect(reply)}>
          {reply.label}
        </button>
      ))}
    </div>
  );
}
