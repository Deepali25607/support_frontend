import { useLocation } from 'react-router-dom';
import { MessageCircle } from 'lucide-react';
import { useSiteContent } from '../context/SiteContentContext.jsx';
import { whatsappNumber, whatsappLink } from '../data/company.js';
import { track } from '../lib/tracking.js';

/**
 * Floating WhatsApp enquiry button. Renders only when a real number is set
 * (company.whatsapp, or the admin "Support Phone" if it isn't the placeholder).
 */
export default function WhatsAppButton() {
  const { pathname } = useLocation();
  const { content } = useSiteContent();
  const number = whatsappNumber(content['support.whatsapp'] || content['support.phone']);
  if (!number || pathname.startsWith('/admin') || pathname.startsWith('/portal')) return null;

  const href = whatsappLink(number, `Hello NexusSoftLab, I'd like to discuss software for my business. (page: ${pathname})`);
  return (
    <a
      className="wa-float"
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      onClick={() => track('whatsapp_click', { page_path: pathname })}
    >
      <MessageCircle size={26} />
      <span className="wa-float__label">WhatsApp us</span>
    </a>
  );
}
