// Single source of truth for company facts used in page copy, structured
// data (JSON-LD), the sitemap and the prerendered HTML.
//
// Plain JS on purpose: imported by React pages AND by scripts/prerender.mjs
// at build time (Node, no JSX).
//
// ⚠ Fill in the empty values below with REAL details only. Anything left
// empty is simply not shown on the site or in structured data — the site
// never displays a placeholder phone number, address or social link.
// Keep these identical to the Google Business Profile, LinkedIn, Facebook,
// Instagram and directory listings (NAP consistency).

const env = (typeof import.meta !== 'undefined' && import.meta.env) || {};
const penv = (typeof globalThis.process !== 'undefined' && globalThis.process.env) || {};

// Canonical origin. www.nexussoftlab.com 301-redirects here, so the bare
// domain is the canonical host for Google.
export const SITE_URL = (env.VITE_SITE_URL || penv.SITE_URL || 'https://nexussoftlab.com').replace(/\/$/, '');

export const company = {
  legalName: 'NEXUSSOFTLAB PRIVATE LIMITED',
  brandName: 'NexusSoftLab',
  tagline: 'Your Business Idea. Our Technology. Affordable Custom Software.',
  shortDescription:
    'NEXUSSOFTLAB PRIVATE LIMITED is an Indian custom software development company building affordable ERP, CRM, billing, inventory, websites, e-commerce, mobile apps and AI automation for small and growing businesses in Ballia, Kolkata, Delhi NCR and across India.',
  incorporated: '2026-12-07',
  industry: 'IT Services, Software Development, Technology Consulting and Digital Transformation',

  // Contact — leave empty until real. WhatsApp: digits with country code, e.g. '919XXXXXXXXX'.
  email: '',
  phone: '', // display format, e.g. '+91 9XXXX XXXXX'
  whatsapp: '',

  // Registered / operating address. LocalBusiness schema is only emitted
  // when streetAddress is filled in.
  address: {
    streetAddress: '',
    addressLocality: '',
    addressRegion: '',
    postalCode: '',
    addressCountry: 'IN',
  },

  // Official profile URLs (footer icons and schema sameAs).
  social: {
    linkedin: '',
    facebook: '',
    instagram: '',
    youtube: '',
  },

  areaServed: ['Ballia, Uttar Pradesh', 'Kolkata, West Bengal', 'Delhi NCR', 'India'],
};

/** True for empty values and the placeholder number in the old seed data. */
export function isPlaceholderPhone(p) {
  const d = String(p || '').replace(/\D/g, '');
  return !d || /^(91)?90{9}$/.test(d);
}

export function isPlaceholderEmail(e) {
  return !e || /@nexuslab\.io$/i.test(e);
}

/** Normalised WhatsApp number (digits only) or '' if none is configured. */
export function whatsappNumber(fallbackPhone) {
  const digits = String(company.whatsapp || fallbackPhone || '').replace(/\D/g, '');
  if (isPlaceholderPhone(digits)) return '';
  return digits.length === 10 ? `91${digits}` : digits;
}

export function whatsappLink(number, text) {
  if (!number) return '';
  return `https://wa.me/${number}${text ? `?text=${encodeURIComponent(text)}` : ''}`;
}
