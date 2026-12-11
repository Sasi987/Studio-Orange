import { site } from '../data/siteData';

export function createSupportWhatsAppUrl(message) {
  if (!message) return site.whatsapp;
  return `${site.whatsapp}?text=${encodeURIComponent(message)}`;
}

export function createTeamEnquiryMessage({ service = '', latestMessage = '' } = {}) {
  const details = [];
  if (service) details.push(`Photography service: ${service}`);
  if (latestMessage) details.push(`Enquiry: ${latestMessage}`);

  return [
    'Hello Studio Orange, I would like to speak with your team.',
    ...details
  ].join('\n');
}
