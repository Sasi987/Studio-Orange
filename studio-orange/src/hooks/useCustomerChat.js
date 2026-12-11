import { useCallback, useEffect, useState } from 'react';

const STORAGE_KEY = 'studio-orange-customer-support-chat-v1';
const MAX_MESSAGES = 100;
const SUPPORT_ROUTES = new Set([
  '/weddings',
  '/baby-photography',
  '/gallery/outdoor',
  '/gallery/candid-moments',
  '/gallery/videos',
  '/weddings/engagement',
  '/destination-weddings',
  '/locations'
]);

function isStoredAction(action) {
  if (action === undefined) return true;
  if (!action || typeof action !== 'object' || typeof action.label !== 'string' || action.label.length > 80) {
    return false;
  }
  if (action.type === 'navigate') return SUPPORT_ROUTES.has(action.to);
  return ['quote', 'call', 'whatsapp'].includes(action.type);
}

function isStoredMessage(value) {
  return value
    && typeof value.id === 'string'
    && (value.role === 'user' || value.role === 'assistant')
    && typeof value.text === 'string'
    && value.text.length <= 2000
    && typeof value.timestamp === 'string'
    && Number.isFinite(Date.parse(value.timestamp))
    && isStoredAction(value.action)
    && (value.handoff === undefined || typeof value.handoff === 'boolean');
}

function readStoredMessages() {
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (!stored) return { messages: [], warning: false };

    const parsed = JSON.parse(stored);
    if (!Array.isArray(parsed)) return { messages: [], warning: true };

    const messages = parsed.filter(isStoredMessage).slice(-MAX_MESSAGES);
    return { messages, warning: messages.length !== parsed.length };
  } catch {
    return { messages: [], warning: true };
  }
}

export default function useCustomerChat() {
  const [initial] = useState(readStoredMessages);
  const [messages, setMessages] = useState(initial.messages);
  const [storageWarning, setStorageWarning] = useState(initial.warning);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(messages.slice(-MAX_MESSAGES)));
    } catch {
      setStorageWarning(true);
    }
  }, [messages]);

  const addMessages = useCallback((nextMessages) => {
    setMessages((current) => [...current, ...nextMessages].slice(-MAX_MESSAGES));
  }, []);

  const clearMessages = useCallback(() => {
    setMessages([]);
    try {
      window.localStorage.removeItem(STORAGE_KEY);
      setStorageWarning(false);
    } catch {
      setStorageWarning(true);
    }
  }, []);

  return { messages, addMessages, clearMessages, storageWarning };
}
