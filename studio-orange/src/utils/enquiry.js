import { site } from '../data/siteData';

export function isValidMobilePhone(value) {
  const digits = value.replace(/\D/g, '');
  return digits.length >= 10 && digits.length <= 15;
}

export function isValidIndianMobileNumber(value) {
  const digits = value.replace(/\D/g, '');
  const nationalNumber = digits.length === 10
    ? digits
    : digits.length === 11 && digits.startsWith('0')
      ? digits.slice(1)
      : digits.length === 12 && digits.startsWith('91')
        ? digits.slice(2)
        : '';

  return /^[6-9]\d{9}$/.test(nationalNumber);
}

export function createWhatsAppEnquiryUrl(subject, fields) {
  const details = Object.entries(fields)
    .filter(([, value]) => value)
    .map(([label, value]) => `${label}: ${value}`);
  const message = [subject, ...details].join('\n');
  return `${site.whatsapp}?text=${encodeURIComponent(message)}`;
}
