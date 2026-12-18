// SEO metadata + structured data shared by the React app (components/Seo.jsx)
// and the build-time prerender (scripts/prerender.mjs). Plain JS only, so
// runtime tags and prerendered tags are always identical.

import { SITE_URL, company } from './company.js';
import { serviceCategories } from './services.js';
import { locations } from './locations.js';
import { guides } from './guides.js';

export const DEFAULT_TITLE = `${company.brandName} – Affordable Custom Software Development Company in India`;
export const DEFAULT_DESCRIPTION =
  'Affordable custom software development: ERP, CRM, billing, inventory, websites, e-commerce, mobile apps and AI automation for businesses in Ballia, Kolkata, Delhi NCR and across India. Free consultation.';

export const absUrl = (path = '/') => `${SITE_URL}${path === '/' ? '/' : path}`;

const ORG_ID = `${SITE_URL}/#organization`;

function filled(obj) {
  return Object.fromEntries(Object.entries(obj).filter(([, v]) => v !== '' && v != null && !(Array.isArray(v) && !v.length)));
}

/** Trim text to a meta-description length on a word boundary. */
export function clipDescription(s = '', n = 158) {
  const t = String(s).replace(/\s+/g, ' ').trim();
  return t.length > n ? `${t.slice(0, n - 1).replace(/\s+\S*$/, '')}…` : t;
}

export function organizationLd() {
  const org = filled({
    '@type': 'Organization',
    '@id': ORG_ID,
    name: company.legalName,
    legalName: company.legalName,
    alternateName: company.brandName,
    url: `${SITE_URL}/`,
    logo: `${SITE_URL}/favicon.svg`,
    description: company.shortDescription,
    foundingDate: company.incorporated,
    email: company.email,
    telephone: company.phone,
    sameAs: Object.values(company.social).filter(Boolean),
    areaServed: company.areaServed.map((name) => ({ '@type': 'Place', name })),
    knowsAbout: ['Custom software development', 'ERP software', 'CRM software', 'Billing software', 'E-commerce development', 'Mobile app development', 'SaaS development', 'Business process automation', 'AI chatbots', 'WhatsApp Business automation'],
  });
  if (company.address.streetAddress) org.address = { '@type': 'PostalAddress', ...filled(company.address) };
  return org;
}

/** LocalBusiness is only emitted when a real street address is configured. */
export function localBusinessLd() {
  if (!company.address.streetAddress) return null;
  return filled({
    '@type': 'ProfessionalService',
    '@id': `${SITE_URL}/#localbusiness`,
    name: company.legalName,
    url: `${SITE_URL}/`,
    telephone: company.phone,
    email: company.email,
    address: { '@type': 'PostalAddress', ...filled(company.address) },
    parentOrganization: { '@id': ORG_ID },
    areaServed: company.areaServed,
  });
}

export function websiteLd() {
  return { '@type': 'WebSite', '@id': `${SITE_URL}/#website`, url: `${SITE_URL}/`, name: company.brandName, publisher: { '@id': ORG_ID }, inLanguage: 'en-IN' };
}

export function breadcrumbLd(trail) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: trail.map((t, i) => ({ '@type': 'ListItem', position: i + 1, name: t.name, item: absUrl(t.path) })),
  };
}

export function faqLd(faqs) {
  if (!faqs?.length) return null;
  return {
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
  };
}

export function serviceLd({ name, description, path, areaServed, serviceType }) {
  return {
    '@type': 'Service',
    name,
    serviceType: serviceType || name,
    description,
    url: absUrl(path),
    provider: { '@id': ORG_ID },
    areaServed: (areaServed || company.areaServed).map((n) => ({ '@type': 'Place', name: n })),
  };
}

export function articleLd(g, path) {
  return filled({
    '@type': 'Article',
    headline: g.title,
    description: g.metaDescription,
    datePublished: g.published,
    dateModified: g.updated || g.published,
    mainEntityOfPage: absUrl(path),
    author: { '@id': ORG_ID },
    publisher: { '@id': ORG_ID },
    inLanguage: 'en-IN',
  });
}

const PERIOD_UNIT = { yr: 'ANN', year: 'ANN', yearly: 'ANN', mo: 'MON', month: 'MON', monthly: 'MON' };

export function productTitle(p) {
  return `${p.name} – ${p.category || p.tagline} | ${company.brandName}`;
}

/** Product page entity. Offers only for plans with a numeric INR price. */
export function softwareAppLd(p, path) {
  const offers = (p.plans || [])
    .filter((pl) => typeof pl.price === 'number')
    .map((pl) => {
      const unit = PERIOD_UNIT[String(pl.period || '').toLowerCase()];
      return {
        '@type': 'Offer',
        name: `${p.name} ${pl.name}`,
        price: pl.price,
        priceCurrency: 'INR',
        ...(pl.users ? { description: pl.users } : {}),
        ...(unit ? { priceSpecification: { '@type': 'UnitPriceSpecification', price: pl.price, priceCurrency: 'INR', referenceQuantity: { '@type': 'QuantitativeValue', value: 1, unitCode: unit } } } : {}),
        url: absUrl(path),
        seller: { '@id': ORG_ID },
      };
    });
  return {
    '@type': 'SoftwareApplication',
    name: p.name,
    description: p.description || p.tagline,
    applicationCategory: 'BusinessApplication',
    operatingSystem: 'Web',
    url: absUrl(path),
    publisher: { '@id': ORG_ID },
    ...(p.highlights?.length ? { featureList: p.highlights } : {}),
    ...(offers.length ? { offers } : {}),
  };
}

export function docTitle(d) {
  return `${d.title} | Docs | ${company.brandName}`;
}

export function docLd(d, path) {
  const published = d.publishedAt || d.createdAt;
  return filled({
    '@type': 'TechArticle',
    headline: d.title,
    description: clipDescription(d.body || ''),
    datePublished: published,
    dateModified: d.updatedAt || published,
    articleSection: d.section,
    about: d.productLabel,
    mainEntityOfPage: absUrl(path),
    author: { '@id': ORG_ID },
    publisher: { '@id': ORG_ID },
    inLanguage: 'en-IN',
  });
}

export function graph(...nodes) {
  return { '@context': 'https://schema.org', '@graph': nodes.filter(Boolean) };
}

const home = { name: 'Home', path: '/' };

/**
 * Every indexable static route with its metadata. API-backed routes (blog
 * posts, products, case studies, docs) set their own tags at runtime; the
 * prerender adds those it can fetch at build time.
 */
export function staticRoutes() {
  const routes = [
    {
      path: '/',
      title: DEFAULT_TITLE,
      description: DEFAULT_DESCRIPTION,
      priority: 1.0,
      ld: graph(organizationLd(), websiteLd(), localBusinessLd()),
    },
    {
      path: '/services',
      title: `Software Development Services – ERP, CRM, Web, Apps & AI | ${company.brandName}`,
      description: 'Custom software, ERP, CRM, billing, websites, e-commerce, Android/iOS apps, SaaS, API integration, AI chatbots and WhatsApp automation at affordable prices in India.',
      priority: 0.9,
      ld: graph(organizationLd(), breadcrumbLd([home, { name: 'Services', path: '/services' }]),
        ...serviceCategories.map((s) => serviceLd({ name: s.name, description: s.short, path: `/services/${s.slug}` }))),
    },
    ...serviceCategories.map((s) => ({
      path: `/services/${s.slug}`,
      title: `${s.title} | ${company.brandName}`,
      description: s.metaDescription,
      priority: 0.8,
      ld: graph(
        organizationLd(),
        breadcrumbLd([home, { name: 'Services', path: '/services' }, { name: s.name, path: `/services/${s.slug}` }]),
        serviceLd({ name: s.name, description: s.metaDescription, path: `/services/${s.slug}` }),
        faqLd(s.faqs),
      ),
    })),
    ...locations.map((l) => ({
      path: l.path,
      title: `${l.title} | ${company.brandName}`,
      description: l.metaDescription,
      priority: 0.9,
      ld: graph(
        organizationLd(),
        breadcrumbLd([home, { name: `Software Development in ${l.city}`, path: l.path }]),
        serviceLd({ name: `Custom software development in ${l.city}`, serviceType: 'Custom software development', description: l.metaDescription, path: l.path, areaServed: l.areaServed }),
        faqLd(l.faqs),
      ),
    })),
    {
      path: '/guides',
      title: `Software Buying Guides for Indian Businesses | ${company.brandName}`,
      description: 'Honest guides on custom software cost in India, custom vs ready-made software, custom ERP vs Zoho vs Odoo, and affordable software for small businesses.',
      priority: 0.7,
    },
    ...guides.map((g) => ({
      path: `/guides/${g.slug}`,
      title: `${g.title} | ${company.brandName}`,
      description: g.metaDescription,
      priority: 0.7,
      lastmod: g.updated,
      ogType: 'article',
      ld: graph(organizationLd(), breadcrumbLd([home, { name: 'Guides', path: '/guides' }, { name: g.title, path: `/guides/${g.slug}` }]), articleLd(g, `/guides/${g.slug}`), faqLd(g.faqs)),
    })),
    {
      path: '/pricing',
      title: `Affordable Custom Software Pricing – Starter, Business, Enterprise | ${company.brandName}`,
      description: 'Transparent custom software pricing in India: Starter, Business and Enterprise packages, milestone payments, no hidden development charges. Free requirement discussion.',
      priority: 0.8,
    },
    { path: '/about', title: `About ${company.legalName}`, description: company.shortDescription, priority: 0.6 },
    { path: '/contact', title: `Contact Us – Free Software Consultation | ${company.brandName}`, description: 'Request a free consultation or software estimate. Tell us about your business and we will reply within one business day.', priority: 0.7 },
    { path: '/custom', title: `Request a Custom Software Build | ${company.brandName}`, description: 'Share your project requirements and get a fixed written quote for your custom software, website or app.', priority: 0.7 },
    { path: '/products', title: `Ready-to-customise Software Products | ${company.brandName}`, description: 'Ready-made business software products — ERP, e-commerce and more — that you can deploy quickly and customise to your process.', priority: 0.7 },
    { path: '/demo', title: `Book a Free Demo or Meeting | ${company.brandName}`, description: 'Book a free online demo or requirement meeting for ERP, CRM, billing and custom software.', priority: 0.5 },
    { path: '/portfolio', title: `Portfolio & Case Studies | ${company.brandName}`, description: 'Software projects and case studies by NEXUSSOFTLAB.', priority: 0.5 },
    { path: '/blog', title: `Technology Insights Blog | ${company.brandName}`, description: 'Practical articles on business software, automation and digital growth for Indian businesses.', priority: 0.5 },
    { path: '/docs', title: `Documentation | ${company.brandName}`, description: 'Product documentation and help articles.', priority: 0.3 },
    { path: '/privacy', title: `Privacy Policy | ${company.brandName}`, description: `How ${company.legalName} collects and uses enquiry data.`, priority: 0.2 },
  ];
  // Default JSON-LD (organization + breadcrumb) for routes without their own.
  return routes.map((r) => ({
    ld: r.path === '/' ? undefined : graph(organizationLd(), breadcrumbLd([home, { name: r.title.split(' | ')[0], path: r.path }])),
    ...r,
  }));
}

export const NOINDEX_PREFIXES = ['/admin', '/portal', '/login', '/signup'];
