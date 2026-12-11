import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { site } from '../../data/siteData';
import { getAutomatedReply } from '../../data/chatData';
import useCustomerChat from '../../hooks/useCustomerChat';
import { createSupportWhatsAppUrl, createTeamEnquiryMessage } from '../../utils/whatsapp';
import BookingForm from '../BookingForm/BookingForm';
import ChatConversation from './ChatConversation';
import ChatHeader from './ChatHeader';
import ChatHome from './ChatHome';
import ChatInput from './ChatInput';
import ChatNavigation from './ChatNavigation';
import QuickReplies from './QuickReplies';
import './CustomerSupport.css';

function makeMessage(role, text, extras = {}) {
  return {
    id: `${Date.now()}-${Math.random().toString(36).slice(2)}`,
    role,
    text,
    timestamp: new Date().toISOString(),
    ...extras
  };
}

function serviceFromText(text) {
  if (/baby|newborn|maternity|kulandhai|kuzhanthai|குழந்தை/i.test(text)) return 'Baby Photography';
  if (/outdoor|வெளிப்புறம்/i.test(text)) return 'Outdoor Photography';
  if (/engagement|நிச்சயதார்த்தம்/i.test(text)) return 'Engagement Photography';
  if (/candid|கேண்டிட்/i.test(text)) return 'Candid Photography';
  if (/video|videography|cinematic|film|திரைப்படம்/i.test(text)) return 'Cinematic Videography';
  if (/destination|வெளிநாடு/i.test(text)) return 'Destination Weddings';
  if (/wedding|marriage|kalyanam|thirumanam|திருமண|கல்யாண/i.test(text)) return 'Wedding Photography';
  return '';
}

export default function CustomerSupport() {
  const navigate = useNavigate();
  const { messages, addMessages, clearMessages, storageWarning } = useCustomerChat();
  const [isOpen, setIsOpen] = useState(false);
  const [view, setView] = useState('home');
  const [menuOpen, setMenuOpen] = useState(false);
  const [resetAction, setResetAction] = useState('');
  const [selectedService, setSelectedService] = useState('');

  const latestUserMessage = useMemo(
    () => [...messages].reverse().find((message) => message.role === 'user')?.text || '',
    [messages]
  );
  const teamWhatsAppHref = useMemo(
    () => createSupportWhatsAppUrl(createTeamEnquiryMessage({
      service: selectedService,
      latestMessage: latestUserMessage
    })),
    [selectedService, latestUserMessage]
  );

  const closeMenu = useCallback(() => setMenuOpen(false), []);

  useEffect(() => {
    if (!isOpen) return undefined;

    function handleEscape(event) {
      if (event.key !== 'Escape') return;
      if (resetAction) {
        setResetAction('');
      } else if (menuOpen) {
        setMenuOpen(false);
      } else {
        setIsOpen(false);
      }
    }

    document.addEventListener('keydown', handleEscape);
    return () => document.removeEventListener('keydown', handleEscape);
  }, [isOpen, menuOpen, resetAction]);

  function openQuote(service = '') {
    if (service) setSelectedService(service);
    setView('quote');
    setIsOpen(true);
    setMenuOpen(false);
  }

  function sendMessage(text) {
    const detectedService = serviceFromText(text);
    if (detectedService) setSelectedService(detectedService);
    const reply = getAutomatedReply(text, { address: site.address, phone: '+91 99448 45945' });
    addMessages([
      makeMessage('user', text),
      makeMessage('assistant', reply.text, {
        automated: true,
        action: reply.action,
        handoff: reply.action?.type === 'whatsapp'
      })
    ]);
  }

  function openTeamWhatsApp() {
    window.open(teamWhatsAppHref, '_blank', 'noopener,noreferrer');
  }

  function handleWelcomeAction(action) {
    if (action === 'chat') {
      setView('chat');
    } else if (action === 'quote') {
      openQuote();
    } else if (action === 'book') {
      openQuote(selectedService || 'Photography enquiry');
    } else if (action === 'services') {
      navigate('/weddings');
      setIsOpen(false);
    } else if (action === 'contact') {
      openTeamWhatsApp();
    }
  }

  function handleQuickReply(reply) {
    if (reply.kind === 'message') {
      sendMessage(reply.message);
    } else if (reply.kind === 'quote') {
      openQuote(selectedService || 'Photography enquiry');
    } else if (reply.kind === 'book') {
      openQuote(selectedService || 'Photography enquiry');
    } else if (reply.kind === 'whatsapp') {
      openTeamWhatsApp();
    }
  }

  function handleMessageAction(action) {
    if (action.type === 'navigate') {
      navigate(action.to);
      setIsOpen(false);
    } else if (action.type === 'quote') {
      openQuote(selectedService || 'Photography enquiry');
    } else if (action.type === 'whatsapp') {
      openTeamWhatsApp();
    }
  }

  function handleMenuAction(action) {
    setMenuOpen(false);
    if (action === 'close') {
      setIsOpen(false);
    } else {
      setResetAction(action);
    }
  }

  function confirmReset() {
    clearMessages();
    setSelectedService('');
    if (resetAction === 'new') setView('chat');
    setResetAction('');
  }

  function selectTab(tab) {
    setView(tab);
    setMenuOpen(false);
  }

  return (
    <div className="customer-support">
      <div className="customer-support-actions">
        <button type="button" className="support-quote-launcher" onClick={() => openQuote()}>
          Get a Quote
        </button>
        <button
          type="button"
          className="support-chat-launcher"
          aria-label={isOpen ? 'Close Studio Orange support chat' : 'Open Studio Orange support chat'}
          aria-expanded={isOpen}
          aria-controls="studio-orange-support-panel"
          onClick={() => setIsOpen((open) => !open)}
        >
          {isOpen ? (
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="m6 6 12 12M18 6 6 18" />
            </svg>
          ) : (
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M4.5 5.5h15v11h-9l-5 3v-3h-1z" />
              <path d="M8 9h8M8 12h5" />
            </svg>
          )}
        </button>
      </div>

      {isOpen && (
        <section
          className="support-panel"
          id="studio-orange-support-panel"
          role="dialog"
          aria-label="Studio Orange customer support"
          aria-modal="false"
        >
          <ChatHeader
            menuOpen={menuOpen}
            onMenuToggle={() => setMenuOpen((open) => !open)}
            onMenuClose={closeMenu}
            onMenuAction={handleMenuAction}
            whatsappHref={teamWhatsAppHref}
            onClose={() => {
              setMenuOpen(false);
              setIsOpen(false);
            }}
          />

          <div className={`support-panel-body${view === 'chat' ? ' support-panel-body-chat' : ''}`}>
            {view === 'home' && <ChatHome onAction={handleWelcomeAction} />}
            {view === 'chat' && (
              <div className="support-chat-screen">
                <div className="support-chat-scroll">
                  <ChatConversation
                    messages={messages}
                    onAction={handleMessageAction}
                    whatsappHref={teamWhatsAppHref}
                    phone={site.phone}
                  />
                </div>
                <QuickReplies onSelect={handleQuickReply} />
                <ChatInput onSend={sendMessage} />
              </div>
            )}
            {view === 'quote' && (
              <div className="support-quote-view">
                <div className="support-quote-heading">
                  <button
                    type="button"
                    className="support-back-button"
                    aria-label="Back to support options"
                    onClick={() => setView('home')}
                  >
                    ←
                  </button>
                  <h2>Get a Quote</h2>
                </div>
                <p className="support-quote-caption">
                  Share your event details. Review your enquiry in WhatsApp and press send to contact Studio Orange.
                </p>
                <BookingForm initialService={selectedService} indianMobileOnly />
              </div>
            )}
          </div>

          {storageWarning && (
            <p className="support-storage-note" role="status">
              Chat history could not be saved or restored on this device. You can continue chatting for this visit.
            </p>
          )}

          <ChatNavigation activeTab={view === 'chat' ? 'chat' : 'home'} onSelect={selectTab} />

          {resetAction && (
            <div className="support-confirm-backdrop">
              <section
                className="support-confirm-dialog"
                role="alertdialog"
                aria-modal="true"
                aria-labelledby="support-confirm-title"
                aria-describedby="support-confirm-description"
              >
                <h2 id="support-confirm-title">
                  {resetAction === 'new' ? 'Start a new conversation?' : 'Clear chat history?'}
                </h2>
                <p id="support-confirm-description">
                  This removes the saved conversation from this device. This cannot be undone.
                </p>
                <div className="support-confirm-actions">
                  <button type="button" autoFocus onClick={() => setResetAction('')}>Cancel</button>
                  <button type="button" onClick={confirmReset}>
                    {resetAction === 'new' ? 'Start new' : 'Clear history'}
                  </button>
                </div>
              </section>
            </div>
          )}
        </section>
      )}
    </div>
  );
}
