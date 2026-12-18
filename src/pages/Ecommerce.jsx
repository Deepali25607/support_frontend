// E-commerce landing pages: hub, topic and location pages, industry pages,
// e-commerce case studies and e-commerce pricing. Content lives in
// data/ecommerce.js; SEO tags come from data/seo.js via RouteSeo.
import { Link, Navigate, useLocation, useParams } from 'react-router-dom';
import { ArrowRight, Check, ExternalLink, Phone } from 'lucide-react';
import {
  ecomFeatures, featureByKey, integratedPlatform, ecomPackages, ecomCosts, ecomPricingNotes,
  ecomCaseStudies, getCaseStudy, industries, getIndustry, industryPath, getSolution,
  ecomLocations, ecomTopics, ECOM_HUB, ECOM_PRICING, ECOM_PORTFOLIO,
} from '../data/ecommerce.js';
import { packagePriceLabel } from '../data/packages.js';
import { guides } from '../data/guides.js';
import { company, isPlaceholderPhone } from '../data/company.js';
import { useSiteContent } from '../context/SiteContentContext.jsx';
import { track } from '../lib/tracking.js';
import LeadForm from '../components/LeadForm.jsx';
import FaqList from '../components/FaqList.jsx';
import './Marketing.css';

const ECOM_SERVICE = 'E-commerce Website Development';
const ecomGuides = guides.filter((g) => /ecommerce|shopping|online-store|shopify/.test(g.slug));

function useCallablePhone() {
  const { content } = useSiteContent();
  const phone = company.phone || content['support.phone'];
  return isPlaceholderPhone(phone) ? '' : phone;
}

function Crumbs({ trail }) {
  return (
    <nav className="mk-crumbs" aria-label="Breadcrumb">
      <Link to="/">Home</Link>
      {trail.map((t) => <span key={t.name}> / {t.path ? <Link to={t.path}>{t.name}</Link> : t.name}</span>)}
    </nav>
  );
}

function Hero({ trail, eyebrow, h1, intro, side, source }) {
  const phone = useCallablePhone();
  return (
    <section className="container mk-hero">
      <div>
        <Crumbs trail={trail} />
        <span className="eyebrow">// {eyebrow}</span>
        <h1>{h1}</h1>
        <p className="mk-hero__lead">{intro}</p>
        <div className="mk-hero__ctas">
          <a href="#estimate" className="btn btn--primary btn--lg">Get a free store estimate <ArrowRight size={16} /></a>
          <Link to={ECOM_PRICING} className="btn btn--ghost btn--lg">See e-commerce pricing</Link>
          {phone && (
            <a href={`tel:${phone.replace(/\s+/g, '')}`} className="btn btn--ghost btn--lg" onClick={() => track('call_click', { source })}>
              <Phone size={16} /> Call {phone}
            </a>
          )}
        </div>
      </div>
      {side}
    </section>
  );
}

function Shot({ cs, index = 0, caption, eager = false }) {
  const img = cs.images[index];
  return (
    <figure className="ecom-shot glass">
      <img src={img.src} alt={img.alt} width={img.w} height={img.h} loading={eager ? 'eager' : 'lazy'} decoding="async" />
      <figcaption>{caption || <>Live store we built: <Link to={`${ECOM_PORTFOLIO}/${cs.slug}`}>{cs.client}</Link></>}</figcaption>
    </figure>
  );
}

function PlatformStrip() {
  return (
    <section className="mk-section">
      <div className="container">
        <h2>One platform: website, store, billing, stock and orders</h2>
        <ol className="ecom-platform">
          {integratedPlatform.map((p) => <li key={p.name} className="glass"><strong>{p.name}</strong><span>{p.text}</span></li>)}
        </ol>
      </div>
    </section>
  );
}

function FeatureGrid({ keys, heading = 'Features' }) {
  const list = keys ? keys.map((k) => featureByKey[k]).filter(Boolean) : ecomFeatures;
  return (
    <section className="mk-section">
      <div className="container">
        <h2>{heading}</h2>
        <div className="mk-grid">
          {list.map((f) => (
            <article key={f.key} className="mk-card glass">
              <h3>{f.name}</h3>
              <p>{f.text}</p>
              <span className={`ecom-tag ${f.status === 'live' ? 'is-live' : ''}`}>{f.status === 'live' ? 'Running in our live stores' : 'Built to order'}</span>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function PackageCards({ compact = false }) {
  return (
    <div className="pkg-grid">
      {ecomPackages.map((p) => (
        <article key={p.id} className={`pkg glass ${p.featured ? 'is-featured' : ''}`}>
          {p.featured && <span className="pkg__badge">Most chosen</span>}
          <h3>{p.name}</h3>
          <p className="pkg__for">{p.for}</p>
          <p className="pkg__price">{packagePriceLabel(p)}</p>
          <p className="pkg__time">{p.timeline}</p>
          {!compact && <ul>{p.includes.map((i) => <li key={i}>{i}</li>)}</ul>}
          <Link to={`/contact?package=ecom-${p.id}`} className="btn btn--ghost" onClick={() => track('pricing_cta_click', { package: `ecom-${p.id}` })}>
            Get a quote <ArrowRight size={14} />
          </Link>
        </article>
      ))}
    </div>
  );
}

function PricingTeaser() {
  return (
    <section className="mk-section">
      <div className="container">
        <h2>Transparent e-commerce pricing</h2>
        <PackageCards compact />
        <p style={{ marginTop: '1rem' }}>One-time development cost, paid in milestones. Domain, hosting and payment-gateway fees are separate and charged at actual cost. <Link to={ECOM_PRICING}>Full pricing and running costs →</Link></p>
      </div>
    </section>
  );
}

function CaseStudyCards() {
  return (
    <div className="mk-grid">
      {ecomCaseStudies.map((c) => (
        <Link key={c.slug} to={`${ECOM_PORTFOLIO}/${c.slug}`} className="mk-card glass ecom-case">
          <img src={c.images[0].src} alt={c.images[0].alt} width={c.images[0].w} height={c.images[0].h} loading="lazy" decoding="async" />
          <h3>{c.client}</h3>
          <p>{c.summary}</p>
          <span className="mk-card__link">Read case study <ArrowRight size={14} /></span>
        </Link>
      ))}
    </div>
  );
}

function LinkLists() {
  return (
    <section className="mk-section">
      <div className="container ecom-links">
        <div>
          <h2 className="mk-h2">E-commerce by industry</h2>
          <ul>{industries.map((i) => <li key={i.slug}><Link to={industryPath(i)}>E-commerce for {i.name.toLowerCase()}</Link></li>)}</ul>
        </div>
        <div>
          <h2 className="mk-h2">Solutions</h2>
          <ul>{ecomTopics.map((t) => <li key={t.path}><Link to={t.path}>{t.name}</Link></li>)}</ul>
          <h2 className="mk-h2" style={{ marginTop: '1.5rem' }}>Locations</h2>
          <ul>{ecomLocations.map((l) => <li key={l.path}><Link to={l.path}>{l.name}</Link></li>)}</ul>
        </div>
        <div>
          <h2 className="mk-h2">Guides</h2>
          <ul>{ecomGuides.map((g) => <li key={g.slug}><Link to={`/guides/${g.slug}`}>{g.title}</Link></li>)}</ul>
        </div>
      </div>
    </section>
  );
}

function FaqAndForm({ faqs, heading, city, source, formHeading }) {
  return (
    <section className="mk-section">
      <div className="container mk-two">
        <FaqList faqs={faqs} heading={heading} />
        <div id="estimate"><LeadForm city={city} defaultService={ECOM_SERVICE} source={source} heading={formHeading} /></div>
      </div>
    </section>
  );
}

// ---------------------------------------------------------------------------
// Hub, topic and location pages
// ---------------------------------------------------------------------------
export function EcomSolution() {
  const { pathname } = useLocation();
  const s = getSolution(pathname.replace(/\/$/, ''));
  if (!s) return <Navigate to={ECOM_HUB} replace />;
  const isHub = s.kind === 'hub';
  const showcase = ecomCaseStudies[s.city === 'Kolkata' ? 1 : 0];
  const trail = isHub ? [{ name: 'E-commerce development' }] : [{ name: 'E-commerce', path: ECOM_HUB }, { name: s.name }];

  return (
    <>
      <Hero
        trail={trail} eyebrow={s.eyebrow} h1={s.h1} intro={s.intro} source={`ecom-${s.path.slice(1)}`}
        side={(
          <div>
            <Shot cs={showcase} eager />
            {s.areaServed && <p className="ecom-areas"><strong>Areas we serve:</strong> {s.areaServed.join(', ')}. We work remotely by phone, WhatsApp and video call.</p>}
          </div>
        )}
      />

      <section className="mk-section">
        <div className="container">
          <h2>{s.blocksHeading}</h2>
          <div className="mk-grid">
            {s.blocks.map((b) => <article key={b.title} className="mk-card glass"><h3>{b.title}</h3><p>{b.text}</p></article>)}
          </div>
        </div>
      </section>

      <PlatformStrip />
      <FeatureGrid keys={s.featureKeys} heading={isHub ? 'Everything an Indian online store needs' : 'Key features'} />
      <PricingTeaser />

      <section className="mk-section">
        <div className="container">
          <h2>Live e-commerce projects</h2>
          <CaseStudyCards />
        </div>
      </section>

      {s.related && (
        <section className="mk-section"><div className="container">
          <p>Also see: {s.related.map((r, i) => { const o = getSolution(r); return <span key={r}>{i ? ' · ' : ''}<Link to={r}>{o.name}</Link></span>; })}</p>
        </div></section>
      )}

      <FaqAndForm
        faqs={s.faqs} heading={`${s.name}: FAQs`} city={s.city || ''} source={`ecom-${s.path.slice(1)}`}
        formHeading={s.city ? `Free e-commerce estimate for your ${s.city} business` : 'Get a free e-commerce estimate'}
      />
      <LinkLists />
    </>
  );
}

// ---------------------------------------------------------------------------
// Industry pages
// ---------------------------------------------------------------------------
export function EcomIndustry() {
  const { slug } = useParams();
  const ind = getIndustry(slug);
  if (!ind) return <Navigate to={ECOM_HUB} replace />;
  const cs = ind.showcase && getCaseStudy(ind.showcase);
  const pkg = ecomPackages.find((p) => p.id === ind.pkg);

  return (
    <>
      <Hero
        trail={[{ name: 'E-commerce', path: ECOM_HUB }, { name: ind.name }]}
        eyebrow={`E-commerce for ${ind.name.toLowerCase()}`} h1={ind.title.split(' – ')[0]} intro={ind.intro} source={`ecom-industry-${ind.slug}`}
        side={cs
          ? <Shot cs={cs} eager caption={<>Example of a live store we built: <Link to={`${ECOM_PORTFOLIO}/${cs.slug}`}>{cs.client}</Link> ({cs.industry.toLowerCase()})</>} />
          : (
            <div className="mk-card glass">
              <h2 className="mk-h2" style={{ fontSize: '1.15rem', marginBottom: 0 }}>Suggested starting package</h2>
              <p><strong>{pkg.name}</strong> · {packagePriceLabel(pkg)} · {pkg.timeline}</p>
              <p>We will show you our live stores in a free demo call and explain what we would build for your business.</p>
            </div>
          )}
      />

      <section className="mk-section">
        <div className="container mk-two">
          <div>
            <h2 className="mk-h2">Challenges for {ind.name.toLowerCase()}</h2>
            <ul className="ecom-list">{ind.challenges.map((c) => <li key={c}>{c}</li>)}</ul>
          </div>
          <div>
            <h2 className="mk-h2">How we solve them</h2>
            <ul className="ecom-list ecom-list--check">{ind.solutions.map((c) => <li key={c}><Check size={16} /> {c}</li>)}</ul>
          </div>
        </div>
      </section>

      <FeatureGrid keys={ind.features} heading={`Store features for ${ind.name.toLowerCase()}`} />

      <section className="mk-section">
        <div className="container">
          <h2>Pricing</h2>
          <p>Most {ind.name.toLowerCase()} start with the <strong>{pkg.name}</strong> package ({packagePriceLabel(pkg)}, {pkg.timeline}). <Link to={ECOM_PRICING}>Compare all packages and running costs →</Link></p>
        </div>
      </section>

      <FaqAndForm faqs={ind.faqs} heading={`E-commerce for ${ind.name.toLowerCase()}: FAQs`} source={`ecom-industry-${ind.slug}`} formHeading={`Free estimate for your ${ind.name.toLowerCase().replace(/s$/, '')} store`} />
      <LinkLists />
    </>
  );
}

// ---------------------------------------------------------------------------
// Case studies
// ---------------------------------------------------------------------------
export function EcomPortfolio() {
  return (
    <>
      <section className="container">
        <div className="page-head">
          <Crumbs trail={[{ name: 'E-commerce', path: ECOM_HUB }, { name: 'Projects' }]} />
          <span className="eyebrow">// E-commerce projects</span>
          <h1>Live e-commerce stores we have built</h1>
          <p className="page-head__lead">Real stores, running on their owners’ own domains. Open them, browse and test the checkout yourself.</p>
        </div>
        <div style={{ paddingBottom: '3rem' }}><CaseStudyCards /></div>
      </section>
      <LinkLists />
    </>
  );
}

export function EcomCaseStudy() {
  const { slug } = useParams();
  const c = getCaseStudy(slug);
  if (!c) return <Navigate to={ECOM_PORTFOLIO} replace />;
  return (
    <>
      <article className="container">
        <div className="guide">
          <Crumbs trail={[{ name: 'E-commerce', path: ECOM_HUB }, { name: 'Projects', path: ECOM_PORTFOLIO }, { name: c.client }]} />
          <h1>{c.client}: e-commerce case study</h1>
          <p className="guide__meta">{c.industry}</p>
          <div className="mk-answer glass"><strong>Summary</strong><p>{c.summary}</p></div>
          <p><a href={c.url} target="_blank" rel="noopener" className="btn btn--primary" onClick={() => track('case_study_live_click', { slug: c.slug })}>Visit the live store <ExternalLink size={14} /></a></p>
          <div className="ecom-shots">
            <Shot cs={c} index={0} caption="Desktop" eager />
            <Shot cs={c} index={1} caption="Mobile" eager />
          </div>
          <h2>Business requirements</h2>
          <ul>{c.requirements.map((t) => <li key={t}>{t}</li>)}</ul>
          <h2>Challenges</h2>
          <ul>{c.challenges.map((t) => <li key={t}>{t}</li>)}</ul>
          <h2>Our customised solution</h2>
          <p>{c.solution}</p>
          <h2>Application features</h2>
          <ul>{c.features.map((k) => <li key={k}><strong>{featureByKey[k].name}:</strong> {featureByKey[k].text}</li>)}</ul>
          <h2>Technology</h2>
          <div className="mk-pills">{c.tech.map((t) => <span key={t} className="mk-pill">{t}</span>)}</div>
          <h2>What the business gets</h2>
          <ul>{c.benefits.map((t) => <li key={t}>{t}</li>)}</ul>
          <div style={{ marginTop: '2.5rem' }}><LeadForm defaultService={ECOM_SERVICE} source={`ecom-case-${c.slug}`} heading="Want a store like this for your business?" /></div>
        </div>
      </article>
      <LinkLists />
    </>
  );
}

// ---------------------------------------------------------------------------
// Pricing
// ---------------------------------------------------------------------------
export function EcomPricing() {
  return (
    <>
      <section className="container">
        <div className="page-head">
          <Crumbs trail={[{ name: 'E-commerce', path: ECOM_HUB }, { name: 'Pricing' }]} />
          <span className="eyebrow">// E-commerce pricing</span>
          <h1>Affordable e-commerce development pricing</h1>
          <p className="page-head__lead">Five packages, from a basic online store to a fully customised platform. Every price is a one-time development cost, and every running cost is listed below. Nothing is hidden.</p>
        </div>
        <PackageCards />
        <div className="pkg-notes glass">
          <strong>How our pricing works</strong>
          <ul>{ecomPricingNotes.map((n) => <li key={n}>{n}</li>)}</ul>
        </div>
      </section>

      <section className="mk-section">
        <div className="container">
          <h2>Running costs after launch</h2>
          <div className="guide-table-wrap">
            <table className="guide-table">
              <thead><tr>{ecomCosts.head.map((h) => <th key={h} scope="col">{h}</th>)}</tr></thead>
              <tbody>{ecomCosts.rows.map((r) => <tr key={r[0]}>{r.map((c, i) => (i === 0 ? <th key={i} scope="row">{c}</th> : <td key={i}>{c}</td>))}</tr>)}</tbody>
            </table>
          </div>
        </div>
      </section>

      <FaqAndForm
        faqs={guides.find((g) => g.slug === 'ecommerce-website-cost-india')?.faqs || []}
        heading="E-commerce pricing: FAQs" source="ecom-pricing" formHeading="Get a fixed quote for your store"
      />
      <LinkLists />
    </>
  );
}
