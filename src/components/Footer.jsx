import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Zap, Mail, Phone, MapPin, Briefcase, Check, Camera, PlayCircle, Users } from 'lucide-react';
import { company } from '../data/company.js';
import { serviceCategories } from '../data/services.js';
import { locations as cityPages } from '../data/locations.js';
import { ecomLocations } from '../data/ecommerce.js';
import { track } from '../lib/tracking.js';
import { api } from '../lib/api.js';
import { useTheme } from '../context/ThemeContext.jsx';
import { useSiteContent } from '../context/SiteContentContext.jsx';
import './Footer.css';

function NewsletterForm() {
  const [email, setEmail] = useState('');
  const [state, setState] = useState('idle');
  const submit = async (e) => {
    e.preventDefault();
    setState('busy');
    try {
      await api.post('/api/newsletter/subscribe', { email, source: 'footer' });
      setState('done');
      setEmail('');
      setTimeout(() => setState('idle'), 3500);
    } catch {
      setState('error');
    }
  };
  return (
    <form className="footer__newsletter" onSubmit={submit}>
      <input type="email" placeholder="you@company.com" required aria-label="Email for newsletter" value={email} onChange={(e) => setEmail(e.target.value)} />
      <button className="btn btn--primary" type="submit" disabled={state === 'busy'}>
        {state === 'done' ? <><Check size={14} /> Subscribed</> : state === 'busy' ? 'Subscribing…' : 'Subscribe'}
      </button>
    </form>
  );
}

export default function Footer() {
  const { theme } = useTheme();
  const { content } = useSiteContent();
  const supportEmail = content['support.email'];
  const supportPhone = content['support.phone'];
  const locations = content['support.locations'];
  const locationLine = Array.isArray(locations) && locations.length ? locations.join(' · ') : '';
  return (
    <footer className="footer">
      <div className="footer__grid container">
        <div className="footer__brand">
          <div className="footer__mark">
            <span><Zap size={18} strokeWidth={2.5} /></span>
            <div>
              <strong>{theme.brandName}</strong>
              <span className="mono">{theme.brandTagline}</span>
            </div>
          </div>
          <p><strong>{company.legalName}</strong> — affordable custom software, ERP, CRM, websites, mobile apps and AI automation for businesses in Ballia, Kolkata, Delhi NCR and across India.</p>
          <NewsletterForm />
        </div>

        <div>
          <h4 className="footer__title">Services</h4>
          <ul>
            {serviceCategories.map((c) => <li key={c.slug}><Link to={`/services/${c.slug}`}>{c.name}</Link></li>)}
            <li><Link to="/products">Ready-made Products</Link></li>
          </ul>
          <h4 className="footer__title" style={{ marginTop: '1.25rem' }}>E-commerce</h4>
          <ul>
            <li><Link to="/affordable-ecommerce-development">Affordable E-commerce Development</Link></li>
            <li><Link to="/ecommerce-pricing">E-commerce Pricing</Link></li>
            <li><Link to="/ecommerce-portfolio">E-commerce Projects</Link></li>
            {ecomLocations.map((l) => <li key={l.path}><Link to={l.path}>E-commerce in {l.city}</Link></li>)}
          </ul>
          <h4 className="footer__title" style={{ marginTop: '1.25rem' }}>Locations</h4>
          <ul>
            {cityPages.map((l) => <li key={l.slug}><Link to={l.path}>Software Company in {l.city}</Link></li>)}
          </ul>
        </div>

        <div>
          <h4 className="footer__title">Company</h4>
          <ul>
            <li><Link to="/about">About</Link></li>
            <li><Link to="/pricing">Pricing</Link></li>
            <li><Link to="/portfolio">Portfolio</Link></li>
            <li><Link to="/docs">Docs</Link></li>
            <li><Link to="/guides">Guides</Link></li>
            <li><Link to="/blog">Blog</Link></li>
            <li><Link to="/custom">Custom Build</Link></li>
            <li><Link to="/demo">Book Demo</Link></li>
            <li><Link to="/contact">Contact</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="footer__title">Connect</h4>
          <ul className="footer__contact">
            {supportEmail && <li><Mail size={14} /> <a href={`mailto:${supportEmail}`}>{supportEmail}</a></li>}
            {supportPhone && <li><Phone size={14} /> <a href={`tel:${supportPhone.replace(/\s+/g, '')}`} onClick={() => track('call_click', { location: 'footer' })}>{supportPhone}</a></li>}
            {locationLine && <li><MapPin size={14} /> {locationLine}</li>}
          </ul>
          {Object.values(company.social).some(Boolean) && (
            <div className="footer__social">
              {company.social.linkedin && <a href={company.social.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><Briefcase size={16} /></a>}
              {company.social.facebook && <a href={company.social.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook"><Users size={16} /></a>}
              {company.social.instagram && <a href={company.social.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram"><Camera size={16} /></a>}
              {company.social.youtube && <a href={company.social.youtube} target="_blank" rel="noopener noreferrer" aria-label="YouTube"><PlayCircle size={16} /></a>}
            </div>
          )}
        </div>
      </div>

      <div className="footer__bottom container">
        <span className="mono">© {new Date().getFullYear()} {company.legalName} · All rights reserved</span>
        <span className="footer__legal">
          <Link to="/privacy">Privacy Policy</Link>
        </span>
      </div>
    </footer>
  );
}
