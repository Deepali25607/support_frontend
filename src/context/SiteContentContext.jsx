import { createContext, useContext, useEffect, useState } from 'react';
import { api } from '../lib/api.js';
import { company, isPlaceholderEmail, isPlaceholderPhone } from '../data/company.js';

const FALLBACK = {
  'hero.eyebrow': '// Affordable Custom Software · India',
  'hero.title.lead': 'Your business idea.',
  'hero.title.tail': 'Our technology. Affordable custom software.',
  'hero.subtitle': 'We build ERP, CRM, billing, inventory, websites, mobile apps and AI automation around how your business actually works — for startups, MSMEs and growing businesses in Ballia, Kolkata, Delhi NCR and across India.',
  'hero.pills': ['Custom Software', 'ERP & CRM', 'Billing & Inventory', 'Websites & E-commerce', 'Mobile Apps', 'AI & WhatsApp Automation'],
  'clients.logos': [],
  'support.email': company.email,
  'support.phone': company.phone,
  'support.locations': ['Ballia', 'Kolkata', 'Delhi NCR'],
  'support.hours': 'Monday – Friday · 9:00 AM – 9:00 PM IST\nSaturday · 10:00 AM – 4:00 PM IST',
  'support.statusLine': 'All systems operational',
  'support.uptime': '99.98% uptime · last 30 days',
  'support.billingEmail': company.email,
  'support.billingPhone': company.phone,
  stats: [
    { value: 4, suffix: '', label: 'Service Categories' },
    { value: 13, suffix: '+', label: 'Business Software Types' },
    { value: 3, suffix: '', label: 'Focus Regions' },
    { value: 0, suffix: '', label: 'Hidden Charges' },
  ],
  testimonials: [],
  faqs: [],
};

// The original seed data shipped placeholder contact details and office
// cities that are not real. Never show those publicly: fall back to the
// values in data/company.js instead. Real values set in Admin → Site
// Content always win.
function sanitize(map) {
  const out = { ...map };
  if (isPlaceholderPhone(out['support.phone'])) out['support.phone'] = company.phone;
  if (isPlaceholderPhone(out['support.billingPhone'])) out['support.billingPhone'] = company.phone;
  if (isPlaceholderEmail(out['support.email'])) out['support.email'] = company.email;
  if (isPlaceholderEmail(out['support.billingEmail'])) out['support.billingEmail'] = company.email;
  const locs = out['support.locations'];
  if (Array.isArray(locs) && locs.join('|') === 'Bengaluru|Singapore|Dubai') out['support.locations'] = FALLBACK['support.locations'];
  return out;
}

const Ctx = createContext({ content: FALLBACK, loading: true, refresh: () => {} });

export function SiteContentProvider({ children }) {
  const [content, setContent] = useState(FALLBACK);
  const [loading, setLoading] = useState(true);

  const refresh = async () => {
    try {
      const { data } = await api.get('/api/site-content');
      setContent(sanitize({ ...FALLBACK, ...data }));
    } catch {
      setContent(FALLBACK);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { refresh(); }, []);

  return <Ctx.Provider value={{ content, loading, refresh }}>{children}</Ctx.Provider>;
}

export function useSiteContent() {
  return useContext(Ctx);
}

export function useContentValue(key, fallback) {
  const { content } = useSiteContent();
  return content[key] ?? fallback ?? FALLBACK[key];
}
