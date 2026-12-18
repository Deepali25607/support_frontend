import { Link } from 'react-router-dom';
import { ArrowRight, Target, Heart, Globe, Award } from 'lucide-react';
import Reveal from '../components/Reveal.jsx';
import Counter from '../components/Counter.jsx';
import './About.css';

const values = [
  { icon: Target, title: 'Outcomes over output', text: 'We ship software our customers love using — measured by impact, not lines of code.' },
  { icon: Heart, title: 'Customer obsession', text: 'Every roadmap decision starts with a real conversation with a real user. We listen, then build.' },
  { icon: Globe, title: 'Affordable for real businesses', text: 'Priced for startups, MSMEs and local businesses — not just large enterprises. Transparent quotes, no hidden charges.' },
  { icon: Award, title: 'Engineering craft', text: 'Clean code, modern architectures, deep test coverage. Excellence is non-negotiable.' },
];

// Keep this list factual — add milestones only as they actually happen.
const milestones = [
  { year: 'Dec 2026', title: 'Incorporated', desc: 'NEXUSSOFTLAB PRIVATE LIMITED registered on 7 December 2026 to make custom software affordable for Indian businesses.' },
  { year: '2027', title: 'Focus regions', desc: 'Serving businesses in Ballia, Kolkata and Delhi NCR, and clients across India remotely.' },
];

export default function About() {
  return (
    <>
      <section className="section">
        <div className="container">
          <Reveal>
            <div className="page-head about-head">
              <span className="eyebrow">// About NEXUSSOFTLAB</span>
              <h1>Custom software that <span className="gradient-text">every business can afford</span>.</h1>
              <p className="page-head__lead">NEXUSSOFTLAB PRIVATE LIMITED is an Indian IT services and software development company. We build ERP, CRM, billing, inventory, websites, mobile apps and AI automation for businesses that cannot justify expensive enterprise software or large agencies — from a single shop in Ballia to a growing distributor in Kolkata or a startup in Noida.</p>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="about-stats glass">
              {[
                { v: 13, suffix: '+', l: 'Business Software Types' },
                { v: 3, suffix: '', l: 'Focus Regions' },
                { v: 4, suffix: '', l: 'Service Categories' },
                { v: 0, suffix: '', l: 'Hidden Charges' },
              ].map((s) => (
                <div key={s.l} className="about-stat">
                  <span className="about-stat__v"><Counter to={s.v} suffix={s.suffix} /></span>
                  <span className="about-stat__l">{s.l}</span>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section section--alt">
        <div className="container">
          <Reveal>
            <div className="section__head">
              <span className="eyebrow">// Values</span>
              <h2>How we <span className="gradient-text">work</span></h2>
            </div>
          </Reveal>
          <div className="values-grid">
            {values.map((v, i) => (
              <Reveal key={v.title} delay={i * 0.08}>
                <div className="value-card glass">
                  <span className="value-card__icon"><v.icon size={20} /></span>
                  <h3>{v.title}</h3>
                  <p>{v.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <Reveal>
            <div className="section__head">
              <span className="eyebrow">// Journey</span>
              <h2>Built one milestone at a time</h2>
            </div>
          </Reveal>
          <div className="timeline">
            <span className="timeline__line" />
            {milestones.map((m, i) => (
              <Reveal key={m.year} delay={i * 0.08}>
                <div className={`milestone ${i % 2 === 0 ? 'milestone--l' : 'milestone--r'}`}>
                  <div className="milestone__card glass">
                    <span className="mono milestone__year">{m.year}</span>
                    <h3>{m.title}</h3>
                    <p>{m.desc}</p>
                  </div>
                  <span className="milestone__dot" />
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <Reveal>
            <div className="cta glass">
              <div className="cta__bg" aria-hidden="true" />
              <div className="cta__copy">
                <span className="eyebrow">// Build with us</span>
                <h2>Want to see how we'd solve <span className="gradient-text">your</span> problem?</h2>
                <p>Book a free 30-minute requirement discussion. We'll understand your process, suggest the simplest solution and send a fixed written quote.</p>
              </div>
              <div className="cta__actions">
                <Link to="/demo" className="btn btn--primary btn--lg">Book a Demo <ArrowRight size={18} /></Link>
                <Link to="/contact" className="btn btn--ghost btn--lg">Contact Us</Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
