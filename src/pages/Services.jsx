import { Link, Navigate, useParams } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { serviceCategories, getServiceCategory } from '../data/services.js';
import { locations } from '../data/locations.js';
import LeadForm from '../components/LeadForm.jsx';
import FaqList from '../components/FaqList.jsx';
import './Marketing.css';

function Overview() {
  return (
    <>
      <section className="container">
        <div className="page-head">
          <span className="eyebrow">// Services</span>
          <h1>Affordable software development <span className="gradient-text">services</span></h1>
          <p className="page-head__lead">Custom software, websites, mobile apps and AI automation for small and growing businesses — built around your process, priced for your budget.</p>
        </div>
        <div className="mk-grid">
          {serviceCategories.map((c) => (
            <article key={c.slug} className="mk-card glass">
              <h2 className="mk-h2" style={{ fontSize: '1.25rem', marginBottom: 0 }}>{c.name}</h2>
              <p>{c.short}</p>
              <ul>{c.items.slice(0, 6).map((i) => <li key={i}>{i}</li>)}</ul>
              <Link className="mk-card__link" to={`/services/${c.slug}`}>All {c.name.toLowerCase()} services <ArrowRight size={14} /></Link>
            </article>
          ))}
        </div>
      </section>
      <section className="mk-section">
        <div className="container">
          <h2>Where we work</h2>
          <div className="mk-pills">
            {locations.map((l) => <Link key={l.slug} className="mk-pill" to={l.path}>Software development in {l.city}</Link>)}
            <span className="mk-pill">Remote projects across India</span>
          </div>
        </div>
      </section>
      <section className="mk-section">
        <div className="container mk-two">
          <div>
            <h2 className="mk-h2">Not sure what you need?</h2>
            <p>Describe the problem — "billing takes too long", "we lose track of follow-ups", "stock never matches" — and we will suggest the simplest, most affordable solution, even if that means a ready-made tool instead of custom work.</p>
            <p style={{ marginTop: '1rem' }}><Link to="/pricing">See our pricing packages →</Link></p>
          </div>
          <LeadForm source="services-overview" />
        </div>
      </section>
    </>
  );
}

function Detail({ c }) {
  return (
    <>
      <section className="container mk-hero">
        <div>
          <nav className="mk-crumbs" aria-label="Breadcrumb"><Link to="/">Home</Link> / <Link to="/services">Services</Link> / {c.name}</nav>
          <span className="eyebrow">// {c.name}</span>
          <h1>{c.name} <span className="gradient-text">at affordable prices</span></h1>
          <p className="mk-hero__lead">{c.intro}</p>
          <div className="mk-hero__ctas">
            <a href="#estimate" className="btn btn--primary btn--lg">Get a free estimate <ArrowRight size={16} /></a>
            <Link to="/pricing" className="btn btn--ghost btn--lg">View pricing</Link>
          </div>
        </div>
        <div className="mk-card glass">
          <h2 className="mk-h2" style={{ fontSize: '1.15rem', marginBottom: 0 }}>What we build</h2>
          <ul>{c.items.map((i) => <li key={i}>{i}</li>)}</ul>
          {c.slug === 'web-ecommerce-development' && (
            <p><Link to="/affordable-ecommerce-development">Affordable e-commerce development: live stores, features and pricing →</Link></p>
          )}
        </div>
      </section>

      <section className="mk-section">
        <div className="container mk-two">
          <div>
            <h2 className="mk-h2">Who this is for</h2>
            <div className="mk-pills">{c.whoFor.map((w) => <span key={w} className="mk-pill">{w}</span>)}</div>
          </div>
          <div>
            <h2 className="mk-h2">How a project runs</h2>
            <ol className="mk-steps">{c.process.map((p) => <li key={p}>{p}</li>)}</ol>
          </div>
        </div>
      </section>

      <section className="mk-section">
        <div className="container mk-two">
          <FaqList faqs={c.faqs} heading={`${c.name}: frequently asked questions`} />
          <div id="estimate"><LeadForm source={`service-${c.slug}`} heading={`Get a free ${c.name.toLowerCase()} estimate`} /></div>
        </div>
      </section>

      <section className="mk-section">
        <div className="container">
          <h2>Available in</h2>
          <div className="mk-pills">
            {locations.map((l) => <Link key={l.slug} className="mk-pill" to={l.path}>{l.city}</Link>)}
            <span className="mk-pill">All of India (remote)</span>
          </div>
        </div>
      </section>
    </>
  );
}

export default function Services() {
  const { slug } = useParams();
  if (!slug) return <Overview />;
  const c = getServiceCategory(slug);
  if (!c) return <Navigate to="/services" replace />;
  return <Detail c={c} />;
}
