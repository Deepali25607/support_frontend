import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Cpu, Sparkles, Shield, Layers, Rocket, Quote, Play } from 'lucide-react';
import HolographicCard from '../components/HolographicCard.jsx';
import Reveal from '../components/Reveal.jsx';
import Counter from '../components/Counter.jsx';
import { stats } from '../data/products.js';
import { serviceCategories } from '../data/services.js';
import { locations } from '../data/locations.js';
import { guides } from '../data/guides.js';
import { packages, packagePriceLabel } from '../data/packages.js';
import { ecomPackages, ecomCaseStudies } from '../data/ecommerce.js';
import './Marketing.css';
import { useProducts } from '../context/ProductsContext.jsx';
import { useSiteContent } from '../context/SiteContentContext.jsx';
import './Home.css';

export default function Home() {
  const { products } = useProducts();
  const { content } = useSiteContent();
  const heroEyebrow = content['hero.eyebrow'];
  const heroTitleLead = content['hero.title.lead'];
  const heroTitleTail = content['hero.title.tail'];
  const heroSubtitle = content['hero.subtitle'];
  const heroPills = content['hero.pills'] || [];
  // Only show logos/testimonials entered in Admin → Site Content (never demo data).
  const clientLogos = content['clients.logos'] || [];
  const testimonials = content.testimonials || [];
  const statsData = content.stats?.length ? content.stats : stats;

  return (
    <>
      {/* HERO */}
      <section className="hero">
        <div className="hero__bg" aria-hidden="true">
          <div className="hero__orb hero__orb--1" />
          <div className="hero__orb hero__orb--2" />
          <div className="hero__orb hero__orb--3" />
          <div className="hero__scan" />
        </div>

        <div className="container hero__inner">
          <motion.div
            className="hero__copy"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          >
            <span className="eyebrow">{heroEyebrow}</span>
            <h1 className="hero__title">
              <span className="gradient-text">{heroTitleLead}</span><br />
              <span className="hero__title-mark">{heroTitleTail}</span>
            </h1>
            <p className="hero__sub">{heroSubtitle}</p>
            <div className="hero__cta">
              <Link to="/contact" className="btn btn--primary btn--lg">
                <span>Get a Free Consultation</span>
                <ArrowRight size={18} />
              </Link>
              <Link to="/services" className="btn btn--ghost btn--lg">
                <Play size={16} /> <span>Explore Services</span>
              </Link>
            </div>

            <div className="hero__pills">
              {heroPills.map((p, i) => (
                <motion.span
                  key={p}
                  className="pill"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.6 + i * 0.08 }}
                >{p}</motion.span>
              ))}
            </div>
          </motion.div>

          <motion.div
            className="hero__visual"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
          >
            <div className="orbit">
              <div className="orbit__core">
                <span className="mono">NEXUS</span>
                <span className="orbit__core-sub">control&nbsp;plane</span>
              </div>
              <div className="orbit__ring orbit__ring--1" />
              <div className="orbit__ring orbit__ring--2" />
              <div className="orbit__ring orbit__ring--3" />
              {[
                { label: 'School ERP', a: 0 },
                { label: 'Hospital', a: 60 },
                { label: 'CRM', a: 120 },
                { label: 'Commerce', a: 180 },
                { label: 'POS', a: 240 },
                { label: 'Apartment', a: 300 },
              ].map((s, i) => (
                <div
                  key={s.label}
                  className="orbit__node"
                  style={{ '--angle': `${s.a}deg`, '--i': i }}
                >
                  <span>{s.label}</span>
                </div>
              ))}
              <svg className="orbit__lines" viewBox="0 0 400 400" aria-hidden="true">
                <defs>
                  <linearGradient id="lg" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#00f0ff" stopOpacity="0.7" />
                    <stop offset="100%" stopColor="#b537ff" stopOpacity="0.7" />
                  </linearGradient>
                </defs>
                {[40, 90, 140, 180].map((r, i) => (
                  <circle key={r} cx="200" cy="200" r={r} fill="none" stroke="url(#lg)" strokeOpacity={0.25 - i * 0.04} />
                ))}
              </svg>
            </div>
          </motion.div>
        </div>

        {/* Stats strip */}
        <div className="container">
          <div className="stats glass">
            {statsData.map((s) => (
              <div key={s.label} className="stats__item">
                <div className="stats__value mono">
                  <Counter to={s.value} suffix={s.suffix} />
                </div>
                <div className="stats__label">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CLIENTS MARQUEE */}
      {clientLogos.length > 0 && <section className="clients">
        <div className="container">
          <Reveal>
            <p className="clients__title mono">Trusted by forward-thinking teams across industries</p>
          </Reveal>
          <div className="marquee">
            <div className="marquee__track">
              {[...clientLogos, ...clientLogos].map((c, i) => (
                <span key={i} className="marquee__logo mono">{c}</span>
              ))}
            </div>
          </div>
        </div>
      </section>}

      {/* SERVICES */}
      <section className="section">
        <div className="container">
          <Reveal>
            <div className="section__head">
              <span className="eyebrow">// What we build</span>
              <h2>Software designed around <span className="gradient-text">your business</span></h2>
              <p className="section__lead">Not the other way around. Pay only for the features you need, add more as you grow.</p>
            </div>
          </Reveal>
          <div className="mk-grid">
            {serviceCategories.map((c) => (
              <Link key={c.slug} to={`/services/${c.slug}`} className="mk-card glass">
                <h3>{c.name}</h3>
                <p>{c.short}</p>
                <span className="mk-card__link">Explore <ArrowRight size={14} /></span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* E-COMMERCE */}
      <section className="section">
        <div className="container">
          <div className="ecom-banner glass">
            <div>
              <span className="eyebrow">// Affordable e-commerce</span>
              <h2>Start your own online business <span className="gradient-text">without heavy investment</span></h2>
              <p className="section__lead">Custom e-commerce website and Android app with UPI and COD, GST invoices, B2B credit accounts and Hindi/Bengali screens, from {packagePriceLabel(ecomPackages[0]).split(' – ')[0]}. See the live stores we run before you decide.</p>
              <div className="mk-hero__ctas">
                <Link to="/affordable-ecommerce-development" className="btn btn--primary">Explore e-commerce <ArrowRight size={14} /></Link>
                <Link to="/ecommerce-pricing" className="btn btn--ghost">E-commerce pricing</Link>
              </div>
            </div>
            <Link to={`/ecommerce-portfolio/${ecomCaseStudies[0].slug}`} className="ecom-shot" aria-label={`Case study: ${ecomCaseStudies[0].client}`}>
              <img src={ecomCaseStudies[0].images[0].src} alt={ecomCaseStudies[0].images[0].alt} width={ecomCaseStudies[0].images[0].w} height={ecomCaseStudies[0].images[0].h} loading="lazy" decoding="async" />
            </Link>
          </div>
        </div>
      </section>

      {/* PRICING TEASER */}
      <section className="section section--alt">
        <div className="container">
          <Reveal>
            <div className="section__head">
              <span className="eyebrow">// Transparent pricing</span>
              <h2>Enterprise-level solutions <span className="gradient-text">without enterprise-level costs</span></h2>
              <p className="section__lead">Free requirement discussion, fixed written quote, milestone payments and no hidden development charges.</p>
            </div>
          </Reveal>
          <div className="pkg-grid">
            {packages.map((p) => (
              <div key={p.id} className={`pkg glass ${p.featured ? 'is-featured' : ''}`}>
                <h3>{p.name}</h3>
                <span className="pkg__for">{p.for}</span>
                <span className="pkg__price">{packagePriceLabel(p)}</span>
                <span className="pkg__time">{p.timeline}</span>
              </div>
            ))}
          </div>
          <p style={{ textAlign: 'center', marginTop: '1.5rem' }}><Link to="/pricing" className="btn btn--ghost">See what each package includes <ArrowRight size={14} /></Link></p>
        </div>
      </section>

      {/* LOCATIONS */}
      <section className="section">
        <div className="container">
          <Reveal>
            <div className="section__head">
              <span className="eyebrow">// Where we work</span>
              <h2>Serving <span className="gradient-text">Ballia, Kolkata & Delhi NCR</span></h2>
              <p className="section__lead">And businesses across India, remotely.</p>
            </div>
          </Reveal>
          <div className="mk-grid">
            {locations.map((l) => (
              <Link key={l.slug} to={l.path} className="mk-card glass">
                <h3>Software development in {l.city}</h3>
                <p>{l.popular.slice(0, 4).join(' · ')}</p>
                <span className="mk-card__link">Learn more <ArrowRight size={14} /></span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURED PRODUCTS */}
      <section className="section">
        <div className="container">
          <Reveal>
            <div className="section__head">
              <span className="eyebrow">// Product Suite</span>
              <h2>Ready-to-customise <span className="gradient-text">software products</span></h2>
              <p className="section__lead">Want to go live faster? Start from one of our ready modules and we customise it to your process — usually quicker and cheaper than building from scratch.</p>
            </div>
          </Reveal>

          <div className="cards-grid">
            {products.map((p, i) => <HolographicCard key={p.id} product={p} index={i} />)}
          </div>
        </div>
      </section>

      {/* WHY US */}
      <section className="section section--alt">
        <div className="container why">
          <Reveal>
            <span className="eyebrow">// Why NexusSoftLab</span>
            <h2>Affordable custom software. <span className="gradient-text">Built to last.</span></h2>
          </Reveal>
          <div className="why__grid">
            {[
              { icon: Sparkles, title: 'Affordable by design', text: 'Pay only for the modules you need. Start small, add features as your business grows — no paying for a bloated product.' },
              { icon: Shield, title: 'Transparent pricing', text: 'Fixed written quote, milestone payments and third-party costs shown separately. No hidden development charges.' },
              { icon: Layers, title: 'Built around your process', text: 'We study how your team works today — credit rules, godowns, fee structures — and build the software to match.' },
              { icon: Cpu, title: 'AI & automation included', text: 'WhatsApp reminders, auto-reports and chatbots where they save real time — not as a gimmick.' },
              { icon: Rocket, title: 'You own it', text: 'For custom projects you own the source code and your data. No lock-in.' },
              { icon: Cpu, title: 'Local language support', text: 'Screens, invoices and messages in English, Hindi or Bengali, with training your staff can follow.' },
            ].map((w, i) => (
              <Reveal key={w.title} delay={i * 0.08}>
                <div className="why__card glass">
                  <span className="why__icon"><w.icon size={20} /></span>
                  <h3>{w.title}</h3>
                  <p>{w.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS — only real ones from Admin → Site Content */}
      {testimonials.length > 0 && <section className="section">
        <div className="container">
          <Reveal>
            <div className="section__head">
              <span className="eyebrow">// Customer Stories</span>
              <h2>Loved by operators. <span className="gradient-text">Trusted by leaders.</span></h2>
            </div>
          </Reveal>
          <div className="testimonials">
            {testimonials.map((t, i) => (
              <Reveal key={`${t.name || 'testimonial'}-${i}`} delay={i * 0.08}>
                <article className="t-card glass" style={{ '--accent': t.accent }}>
                  <Quote size={22} className="t-card__quote" />
                  <p>{t.quote}</p>
                  <footer>
                    <div className="t-card__avatar">{(t.name || '?').split(' ').map(n => n[0]).join('')}</div>
                    <div>
                      <strong>{t.name}</strong>
                      <span>{t.role}</span>
                    </div>
                  </footer>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>}

      {/* GUIDES */}
      <section className="section">
        <div className="container">
          <Reveal>
            <div className="section__head">
              <span className="eyebrow">// Guides</span>
              <h2>Researching software? <span className="gradient-text">Start here.</span></h2>
            </div>
          </Reveal>
          <div className="mk-grid">
            {guides.map((g) => (
              <Link key={g.slug} to={`/guides/${g.slug}`} className="mk-card glass">
                <h3>{g.title}</h3>
                <span className="mk-card__link">Read <ArrowRight size={14} /></span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section">
        <div className="container">
          <Reveal>
            <div className="cta glass">
              <div className="cta__bg" aria-hidden="true" />
              <div className="cta__copy">
                <span className="eyebrow">// Ready when you are</span>
                <h2>Still managing your business manually? Let us automate it.</h2>
                <p>Tell us how your business runs today. We'll suggest the simplest, most affordable solution and send a fixed quote — free, with no obligation.</p>
              </div>
              <div className="cta__actions">
                <Link to="/contact" className="btn btn--primary btn--lg">Get a Free Estimate <ArrowRight size={18} /></Link>
                <Link to="/demo" className="btn btn--ghost btn--lg">Book a Meeting</Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
