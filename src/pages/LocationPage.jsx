import { Link } from 'react-router-dom';
import { ArrowRight, Phone } from 'lucide-react';
import { getLocation, locations } from '../data/locations.js';
import { serviceCategories } from '../data/services.js';
import { packages, packagePriceLabel } from '../data/packages.js';
import { useSiteContent } from '../context/SiteContentContext.jsx';
import { company, isPlaceholderPhone } from '../data/company.js';
import { track } from '../lib/tracking.js';
import LeadForm from '../components/LeadForm.jsx';
import FaqList from '../components/FaqList.jsx';
import './Marketing.css';

export default function LocationPage({ slug }) {
  const l = getLocation(slug);
  const { content } = useSiteContent();
  const phone = company.phone || content['support.phone'];
  const showPhone = !isPlaceholderPhone(phone);

  return (
    <>
      <section className="container mk-hero">
        <div>
          <nav className="mk-crumbs" aria-label="Breadcrumb"><Link to="/">Home</Link> / Software development in {l.city}</nav>
          <span className="eyebrow">// {l.city}, {l.region}</span>
          <h1>{l.h1}</h1>
          <p className="mk-hero__lead">{l.intro}</p>
          <div className="mk-hero__ctas">
            <a href="#estimate" className="btn btn--primary btn--lg">Get a free estimate <ArrowRight size={16} /></a>
            {showPhone && (
              <a href={`tel:${phone.replace(/\s+/g, '')}`} className="btn btn--ghost btn--lg" onClick={() => track('call_click', { city: l.city })}>
                <Phone size={16} /> Call {phone}
              </a>
            )}
          </div>
        </div>
        <div className="mk-card glass">
          <h2 className="mk-h2" style={{ fontSize: '1.15rem', marginBottom: 0 }}>Popular in {l.city}</h2>
          <div className="mk-pills">{l.popular.map((p) => <span key={p} className="mk-pill">{p}</span>)}</div>
          <p style={{ fontSize: '0.92rem' }}><strong>Areas served:</strong> {l.areaServed.join(', ')}</p>
          <p style={{ fontSize: '0.92rem' }}>{l.howWeWork}</p>
        </div>
      </section>

      <section className="mk-section">
        <div className="container">
          <h2>Software for {l.city} businesses</h2>
          <div className="mk-grid">
            {l.localNeeds.map((n) => (
              <article key={n.title} className="mk-card glass">
                <h3>{n.title}</h3>
                <p>{n.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="mk-section">
        <div className="container">
          <h2>Transparent, affordable pricing</h2>
          <div className="mk-grid">
            {packages.map((p) => (
              <article key={p.id} className="mk-card glass">
                <h3>{p.name} <small style={{ color: 'var(--text-2)', fontWeight: 400 }}>· {p.for}</small></h3>
                <p className="pkg__price">{packagePriceLabel(p)}</p>
                <p className="pkg__time">{p.timeline}</p>
              </article>
            ))}
          </div>
          <p style={{ marginTop: '1rem' }}>Indicative ranges. You get a fixed written quote after a free requirement discussion. <Link to="/pricing">Full pricing details →</Link></p>
        </div>
      </section>

      <section className="mk-section">
        <div className="container">
          <h2>All our services in {l.city}</h2>
          <div className="mk-grid">
            {serviceCategories.map((c) => (
              <Link key={c.slug} to={`/services/${c.slug}`} className="mk-card glass">
                <h3>{c.name}</h3>
                <p>{c.short}</p>
                <span className="mk-card__link">Learn more <ArrowRight size={14} /></span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="mk-section">
        <div className="container mk-two">
          <FaqList faqs={l.faqs} heading={`Software development in ${l.city}: FAQs`} />
          <div id="estimate"><LeadForm city={l.city} source={`location-${l.slug}`} heading={`Free software estimate for your ${l.city} business`} /></div>
        </div>
      </section>

      <section className="mk-section">
        <div className="container">
          <p>We also work with businesses in{' '}
            {locations.filter((o) => o.slug !== l.slug).map((o, i, arr) => (
              <span key={o.slug}><Link to={o.path}>{o.city}</Link>{i < arr.length - 1 ? ' and ' : ''}</span>
            ))}, and with clients across India remotely.
          </p>
        </div>
      </section>
    </>
  );
}
