// Post-build step: writes a static HTML file per public route so search
// engines and AI crawlers (most of which do not run JavaScript) receive the
// real page content, title, description, canonical URL and JSON-LD.
// Also generates sitemap.xml, robots.txt and llms.txt.
//
// The static markup lives inside <div id="root">; React's createRoot()
// replaces it as soon as the app boots, so users see the normal SPA.
// Titles, descriptions and JSON-LD come from the same builders the React
// pages use (src/data/seo.js), so crawlers and users always get the same tags.
//
// Runs automatically as part of `npm run build`.
//
// Env:
//   SITE_URL            canonical origin (default https://nexussoftlab.com)
//   PRERENDER_API_URL   where to fetch products/blog/case studies/docs
//                       (default: SITE_URL, whose /api is proxied to the backend)
//   PRERENDER_STRICT=1  fail the build if the API can't be reached
//   PRERENDER_EXCLUDE   comma-separated paths to leave out (trailing * = prefix)

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { SITE_URL, company } from '../src/data/company.js';
import {
  staticRoutes, absUrl, graph, organizationLd, breadcrumbLd, articleLd,
  softwareAppLd, productTitle, clipDescription, docLd, docTitle,
} from '../src/data/seo.js';
import { serviceCategories } from '../src/data/services.js';
import { locations } from '../src/data/locations.js';
import { guides } from '../src/data/guides.js';
import {
  solutionPages, industries, industryPath, ecomCaseStudies, ecomPackages, ecomCosts, ecomPricingNotes,
  ecomFeatures, featureByKey, integratedPlatform, ECOM_HUB, ECOM_PRICING, ECOM_PORTFOLIO,
} from '../src/data/ecommerce.js';
import { packages, pricingNotes, packagePriceLabel } from '../src/data/packages.js';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = path.join(root, 'dist');
const template = fs.readFileSync(path.join(dist, 'index.html'), 'utf8');
// dist/index.html is overwritten with the prerendered home page, so running
// this script twice on one build would use that page as the template and copy
// the home page's canonical URL and JSON-LD onto every page.
if (!template.includes('<div id="root"></div>') || template.includes('rel="canonical"')) {
  console.error('prerender: dist/index.html is already prerendered. Run `npm run build` (vite build + prerender) instead of re-running this script.');
  process.exit(1);
}

const esc = (s = '') => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const ul = (items) => `<ul>${items.map((i) => `<li>${esc(i)}</li>`).join('')}</ul>`;
const a = (href, text) => `<a href="${esc(href)}">${esc(text)}</a>`;
const faqs = (list) => (list?.length ? `<h2>Frequently asked questions</h2>${list.map((f) => `<h3>${esc(f.q)}</h3><p>${esc(f.a)}</p>`).join('')}` : '');
const table = (t) => `<table><thead><tr>${t.head.map((h) => `<th>${esc(h)}</th>`).join('')}</tr></thead><tbody>${t.rows.map((r) => `<tr>${r.map((c) => `<td>${esc(c)}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
const isoDate = (d) => (d ? new Date(d).toISOString().slice(0, 10) : undefined);
const clip = clipDescription;
const inr = (n) => `₹${Number(n).toLocaleString('en-IN')}`;

// ---------------------------------------------------------------------------
// API-backed content. The public endpoints only return published items.
// If the API is unreachable the build still succeeds — those pages just fall
// back to client-side rendering (unless PRERENDER_STRICT=1).
// ---------------------------------------------------------------------------
const API_URL = (process.env.PRERENDER_API_URL || SITE_URL).replace(/\/$/, '');
const STRICT = process.env.PRERENDER_STRICT === '1';

async function fetchList(endpoint, key = 'slug') {
  try {
    const res = await fetch(`${API_URL}${endpoint}`, { signal: AbortSignal.timeout(15000), headers: { Accept: 'application/json' } });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const json = await res.json();
    if (!Array.isArray(json.data)) throw new Error('unexpected response shape');
    // Defence in depth: never prerender drafts even if the API returns them.
    return json.data.filter((x) => x.published !== false && x[key]);
  } catch (err) {
    const msg = `prerender: could not fetch ${API_URL}${endpoint} (${err.message}) — skipping these pages`;
    if (STRICT) throw new Error(msg);
    console.warn(`⚠ ${msg}`);
    return [];
  }
}

const EXCLUDE = (process.env.PRERENDER_EXCLUDE || '').split(',').map((s) => s.trim()).filter(Boolean);
const excluded = (p) => EXCLUDE.some((e) => (e.endsWith('*') ? p.startsWith(e.slice(0, -1)) : p === e));

const [rawProducts, rawPosts, rawCases, rawDocs] = await Promise.all([
  fetchList('/api/products', 'id'),
  fetchList('/api/blog'),
  fetchList('/api/case-studies'),
  fetchList('/api/docs'),
]);
// Excluded items are dropped everywhere (own page, index pages, sitemap).
const products = rawProducts.filter((x) => !excluded(`/products/${x.id}`));
const posts = rawPosts.filter((x) => !excluded(`/blog/${x.slug}`));
const caseStudies = rawCases.filter((x) => !excluded(`/portfolio/${x.slug}`));
const docs = rawDocs.filter((x) => !excluded(`/docs/${x.slug}`));

// Mirrors the paragraph/list rules in src/pages/BlogPost.jsx.
function postBodyHtml(body = '') {
  return body.split(/\n{2,}/).map((para) => {
    const first = para.split('\n')[0];
    if (/^\d\.\s/.test(first) || /^—\s/.test(first)) {
      const items = para.split('\n').filter(Boolean);
      const tag = /^\d\./.test(items[0]) ? 'ol' : 'ul';
      return `<${tag}>${items.map((it) => `<li>${esc(it.replace(/^(\d\.\s|—\s)/, ''))}</li>`).join('')}</${tag}>`;
    }
    return `<p>${esc(para)}</p>`;
  }).join('');
}

// Mirrors src/pages/DocsArticle.jsx (a list needs at least two lines).
function docBodyHtml(body = '') {
  return body.split(/\n{2,}/).map((para) => {
    const lines = para.split('\n').filter(Boolean);
    if (lines.length > 1 && (/^\d\.\s/.test(lines[0]) || /^—\s/.test(lines[0]))) {
      const tag = /^\d\./.test(lines[0]) ? 'ol' : 'ul';
      return `<${tag}>${lines.map((it) => `<li>${esc(it.replace(/^(\d\.\s|—\s)/, ''))}</li>`).join('')}</${tag}>`;
    }
    return `<p>${esc(para)}</p>`;
  }).join('');
}

function productRoutes() {
  return products.map((p) => {
    const routePath = `/products/${p.id}`;
    const plans = (p.plans || []).map((pl) => {
      const price = typeof pl.price === 'number' ? `${inr(pl.price)}${pl.period ? ` / ${esc(pl.period)}` : ''}` : esc(pl.price);
      return `<li><strong>${esc(pl.name)}</strong>: ${price}${pl.users ? ` · ${esc(pl.users)}` : ''}</li>`;
    }).join('');
    const others = products.filter((o) => o.id !== p.id);
    return {
      path: routePath,
      title: productTitle(p),
      description: clip(p.description || p.tagline || ''),
      priority: 0.7,
      lastmod: isoDate(p.updatedAt || p.createdAt),
      ld: graph(organizationLd(), breadcrumbLd([{ name: 'Home', path: '/' }, { name: 'Products', path: '/products' }, { name: p.name, path: routePath }]), softwareAppLd(p, routePath)),
      html: `<article><p>${a('/products', 'Products')}${p.category ? ` · ${esc(p.category)}` : ''}</p>
        <h1>${esc(p.name)}</h1>
        ${p.tagline ? `<p><strong>${esc(p.tagline)}</strong></p>` : ''}
        ${p.description ? `<p>${esc(p.description)}</p>` : ''}
        ${p.highlights?.length ? `<h2>Features</h2>${ul(p.highlights)}` : ''}
        ${plans ? `<h2>Plans &amp; pricing</h2><ul>${plans}</ul><p>${a('/pricing', 'Compare all plans')} · ${a('/custom', 'Need it customised? Request a custom build')}</p>` : ''}
        ${p.tech?.length ? `<h2>Technology</h2><p>${p.tech.map(esc).join(', ')}</p>` : ''}
        ${p.demoUrl ? `<p><a href="${esc(p.demoUrl)}" rel="noopener">Open the live demo</a></p>` : ''}
        ${others.length ? `<h2>Other products</h2><ul>${others.map((o) => `<li>${a(`/products/${o.id}`, `${o.name} – ${o.tagline || o.category || ''}`)}</li>`).join('')}</ul>` : ''}
      </article>`,
    };
  });
}

function blogRoutes() {
  return posts.map((p) => {
    const routePath = `/blog/${p.slug}`;
    const published = p.publishedAt || p.createdAt;
    const more = posts.filter((o) => o.slug !== p.slug).slice(0, 3);
    return {
      path: routePath,
      title: `${p.title} | ${company.brandName}`,
      description: clip(p.excerpt || p.body || ''),
      priority: 0.6,
      lastmod: isoDate(p.updatedAt || published),
      ogType: 'article',
      ld: graph(
        organizationLd(),
        breadcrumbLd([{ name: 'Home', path: '/' }, { name: 'Blog', path: '/blog' }, { name: p.title, path: routePath }]),
        articleLd({ title: p.title, metaDescription: clip(p.excerpt || ''), published, updated: p.updatedAt || published }, routePath),
      ),
      html: `<article><p>${a('/blog', 'Blog')}${p.category ? ` · ${esc(p.category)}` : ''}</p>
        <h1>${esc(p.title)}</h1>
        ${p.excerpt ? `<p><strong>${esc(p.excerpt)}</strong></p>` : ''}
        <p>${published ? `<time datetime="${esc(published)}">${isoDate(published)}</time>` : ''}${p.authorName ? ` · ${esc(p.authorName)}` : ''}${p.readingTime ? ` · ${p.readingTime} min read` : ''}</p>
        ${postBodyHtml(p.body)}
        ${p.tags?.length ? `<p>Tags: ${p.tags.map(esc).join(', ')}</p>` : ''}
        ${more.length ? `<h2>More from the blog</h2><ul>${more.map((o) => `<li>${a(`/blog/${o.slug}`, o.title)}</li>`).join('')}</ul>` : ''}
      </article>`,
    };
  });
}

function caseStudyRoutes() {
  return caseStudies.map((c) => {
    const routePath = `/portfolio/${c.slug}`;
    return {
      path: routePath,
      title: `${c.client} – Case Study | ${company.brandName}`,
      description: clip(c.summary || ''),
      priority: 0.6,
      lastmod: isoDate(c.updatedAt || c.publishedAt || c.createdAt),
      ld: graph(organizationLd(), breadcrumbLd([{ name: 'Home', path: '/' }, { name: 'Portfolio', path: '/portfolio' }, { name: c.client, path: routePath }])),
      html: `<article><p>${a('/portfolio', 'Portfolio')}${c.industry ? ` · ${esc(c.industry)}` : ''}</p>
        <h1>${esc(c.client)}</h1>
        <p>${esc(c.summary)}</p>
        ${c.product ? `<p>Solution: ${c.productId ? a(`/products/${c.productId}`, c.product) : esc(c.product)}</p>` : ''}
        ${c.stats?.length ? `<ul>${c.stats.map((s) => `<li><strong>${esc(s.value)}</strong> ${esc(s.label)}</li>`).join('')}</ul>` : ''}
        ${c.challenge ? `<h2>The challenge</h2><p>${esc(c.challenge)}</p>` : ''}
        ${c.solution ? `<h2>The solution</h2><p>${esc(c.solution)}</p>` : ''}
        ${c.outcomes?.length ? `<h2>Outcomes</h2>${ul(c.outcomes)}` : ''}
        ${c.tech?.length ? `<h2>Technology</h2><p>${c.tech.map(esc).join(', ')}</p>` : ''}
      </article>`,
    };
  });
}

function docRoutes() {
  return docs.map((d) => {
    const routePath = `/docs/${d.slug}`;
    const related = docs.filter((o) => o.id !== d.id && o.product === d.product).slice(0, 4);
    return {
      path: routePath,
      title: docTitle(d),
      description: clip(d.body || ''),
      priority: 0.4,
      lastmod: isoDate(d.updatedAt || d.publishedAt || d.createdAt),
      ogType: 'article',
      ld: graph(organizationLd(), breadcrumbLd([{ name: 'Home', path: '/' }, { name: 'Docs', path: '/docs' }, { name: d.title, path: routePath }]), docLd(d, routePath)),
      html: `<article><p>${a('/docs', 'Docs')}${d.productLabel ? ` · ${esc(d.productLabel)}` : ''}${d.section ? ` · ${esc(d.section)}` : ''}</p>
        <h1>${esc(d.title)}</h1>
        <p>${d.readingTime ? `${d.readingTime} min read · ` : ''}${d.updatedAt ? `Updated <time datetime="${esc(d.updatedAt)}">${isoDate(d.updatedAt)}</time>` : ''}</p>
        ${docBodyHtml(d.body)}
        ${related.length ? `<h2>More in ${esc(d.productLabel || 'this section')}</h2><ul>${related.map((o) => `<li>${a(`/docs/${o.slug}`, o.title)}</li>`).join('')}</ul>` : ''}
        <p>Didn't find what you needed? ${a('/contact', 'Contact us')}.</p>
      </article>`,
    };
  });
}

// ---------------------------------------------------------------------------
// Page body + head
// ---------------------------------------------------------------------------
const siteNav = `<nav aria-label="Site">${[
  ['/', 'Home'], ['/services', 'Services'], [ECOM_HUB, 'E-commerce development'], [ECOM_PRICING, 'E-commerce pricing'], ['/pricing', 'Pricing'], ['/guides', 'Guides'],
  ...locations.map((l) => [l.path, `Software company in ${l.city}`]),
  ['/products', 'Products'], ['/blog', 'Blog'], ['/about', 'About'], ['/contact', 'Contact'],
].map(([h, t]) => a(h, t)).join(' · ')}</nav>`;

const contactLine = () => {
  const bits = [];
  if (company.phone) bits.push(`Phone: ${esc(company.phone)}`);
  if (company.email) bits.push(`Email: ${esc(company.email)}`);
  return `<p>${bits.length ? `${bits.join(' · ')} · ` : ''}${a('/contact', 'Request a free consultation')}</p>`;
};

// ---- e-commerce page bodies (mirror pages/Ecommerce.jsx) ----
const ecomPkgList = () => ecomPackages.map((k) => `<h3>${esc(k.name)}</h3><p>${esc(k.for)} · ${esc(packagePriceLabel(k))} · ${esc(k.timeline)}</p>${ul(k.includes)}`).join('');
const ecomFeatureList = (keys) => `<ul>${(keys ? keys.map((k) => featureByKey[k]) : ecomFeatures).map((f) => `<li><strong>${esc(f.name)}</strong>: ${esc(f.text)} (${f.status === 'live' ? 'running in our live stores' : 'built to order'})</li>`).join('')}</ul>`;
const ecomCaseLinks = () => `<ul>${ecomCaseStudies.map((c) => `<li>${a(`${ECOM_PORTFOLIO}/${c.slug}`, c.client)}: ${esc(c.summary)}</li>`).join('')}</ul>`;
const ecomIndex = () => `<h2>E-commerce by industry</h2><ul>${industries.map((i) => `<li>${a(industryPath(i), `E-commerce for ${i.name.toLowerCase()}`)}</li>`).join('')}</ul>
  <h2>E-commerce solutions and locations</h2><ul>${solutionPages.map((p) => `<li>${a(p.path, p.name)}</li>`).join('')}</ul>`;
const img = (i) => `<img src="${i.src}" alt="${esc(i.alt)}" width="${i.w}" height="${i.h}" loading="lazy" />`;

function ecomBody(p) {
  const sol = solutionPages.find((x) => x.path === p);
  if (sol) {
    return `<h1>${esc(sol.h1)}</h1><p>${esc(sol.intro)}</p>
      ${sol.areaServed ? `<p><strong>Areas we serve:</strong> ${esc(sol.areaServed.join(', '))}. We work remotely by phone, WhatsApp and video call.</p>` : ''}
      <h2>${esc(sol.blocksHeading)}</h2>${sol.blocks.map((b) => `<h3>${esc(b.title)}</h3><p>${esc(b.text)}</p>`).join('')}
      <h2>One platform: website, store, billing, stock and orders</h2><ol>${integratedPlatform.map((x) => `<li><strong>${esc(x.name)}</strong>: ${esc(x.text)}</li>`).join('')}</ol>
      <h2>Features</h2>${ecomFeatureList(sol.featureKeys)}
      <h2>Pricing</h2>${ecomPkgList()}<p>${a(ECOM_PRICING, 'Full e-commerce pricing and running costs')}</p>
      <h2>Live e-commerce projects</h2>${ecomCaseLinks()}${faqs(sol.faqs)}${ecomIndex()}`;
  }
  const ind = industries.find((i) => industryPath(i) === p);
  if (ind) {
    const pkg = ecomPackages.find((k) => k.id === ind.pkg);
    return `<h1>${esc(ind.title.split(' – ')[0])}</h1><p>${esc(ind.intro)}</p>
      <h2>Challenges</h2>${ul(ind.challenges)}<h2>How we solve them</h2>${ul(ind.solutions)}
      <h2>Store features</h2>${ecomFeatureList(ind.features)}
      <h2>Pricing</h2><p>Suggested starting package: ${esc(pkg.name)} (${esc(packagePriceLabel(pkg))}, ${esc(pkg.timeline)}). ${a(ECOM_PRICING, 'Compare all packages')}</p>
      <h2>Live e-commerce projects</h2>${ecomCaseLinks()}${faqs(ind.faqs)}${ecomIndex()}`;
  }
  if (p === ECOM_PRICING) {
    return `<h1>Affordable e-commerce development pricing</h1>${ecomPkgList()}<h2>How our pricing works</h2>${ul(ecomPricingNotes)}<h2>Running costs after launch</h2>${table(ecomCosts)}${ecomIndex()}`;
  }
  if (p === ECOM_PORTFOLIO) {
    return `<h1>Live e-commerce stores we have built</h1>${ecomCaseStudies.map((c) => `<h2>${a(`${ECOM_PORTFOLIO}/${c.slug}`, c.client)}</h2>${img(c.images[0])}<p>${esc(c.summary)}</p>`).join('')}`;
  }
  const c = ecomCaseStudies.find((x) => `${ECOM_PORTFOLIO}/${x.slug}` === p);
  if (c) {
    return `<article><h1>${esc(c.client)}: e-commerce case study</h1><p>${esc(c.industry)}</p><p><strong>Summary:</strong> ${esc(c.summary)}</p>
      <p><a href="${c.url}" rel="noopener">Visit the live store</a></p>${c.images.map(img).join('')}
      <h2>Business requirements</h2>${ul(c.requirements)}<h2>Challenges</h2>${ul(c.challenges)}
      <h2>Our customised solution</h2><p>${esc(c.solution)}</p>
      <h2>Application features</h2>${ecomFeatureList(c.features)}<h2>Technology</h2>${ul(c.tech)}
      <h2>What the business gets</h2>${ul(c.benefits)}</article>`;
  }
  return null;
}

function body(route) {
  const p = route.path;
  const svc = serviceCategories.find((s) => `/services/${s.slug}` === p);
  const loc = locations.find((l) => l.path === p);
  const guide = guides.find((g) => `/guides/${g.slug}` === p);
  let main;

  const ecom = ecomBody(p);
  if (route.html) {
    main = route.html;
  } else if (ecom) {
    main = ecom;
  } else if (p === '/') {
    main = `<h1>${esc(company.tagline)}</h1><p>${esc(company.shortDescription)}</p>
      <h2>Services</h2>${serviceCategories.map((s) => `<h3>${a(`/services/${s.slug}`, s.name)}</h3><p>${esc(s.short)}</p>`).join('')}
      <h2>Pricing</h2>${packages.map((k) => `<p><strong>${esc(k.name)}</strong> (${esc(k.for)}): ${esc(packagePriceLabel(k))}, ${esc(k.timeline)}</p>`).join('')}
      <h2>Start your own online business without heavy investment</h2><p>Affordable custom e-commerce websites and Android shopping apps. ${a(ECOM_HUB, 'E-commerce development')} · ${a(ECOM_PRICING, 'E-commerce pricing')}</p>
      <h2>Locations</h2><ul>${locations.map((l) => `<li>${a(l.path, `Software development company in ${l.city}`)}</li>`).join('')}</ul>
      <h2>Guides</h2><ul>${guides.map((g) => `<li>${a(`/guides/${g.slug}`, g.title)}</li>`).join('')}</ul>`;
  } else if (p === '/services') {
    main = `<h1>Affordable software development services</h1>${serviceCategories.map((s) => `<h2>${a(`/services/${s.slug}`, s.name)}</h2><p>${esc(s.short)}</p>${ul(s.items)}`).join('')}`;
  } else if (svc) {
    main = `<h1>${esc(svc.name)} at affordable prices</h1><p>${esc(svc.intro)}</p><h2>What we build</h2>${ul(svc.items)}
      <h2>Who this is for</h2>${ul(svc.whoFor)}<h2>How a project runs</h2><ol>${svc.process.map((x) => `<li>${esc(x)}</li>`).join('')}</ol>${faqs(svc.faqs)}`;
  } else if (loc) {
    main = `<h1>${esc(loc.h1)}</h1><p>${esc(loc.intro)}</p>
      <h2>Software for ${esc(loc.city)} businesses</h2>${loc.localNeeds.map((n) => `<h3>${esc(n.title)}</h3><p>${esc(n.text)}</p>`).join('')}
      <p><strong>Areas served:</strong> ${esc(loc.areaServed.join(', '))}</p><p>${esc(loc.howWeWork)}</p>
      <h2>Pricing</h2>${packages.map((k) => `<p><strong>${esc(k.name)}</strong>: ${esc(packagePriceLabel(k))}</p>`).join('')}
      ${faqs(loc.faqs)}`;
  } else if (p === '/guides') {
    main = `<h1>Software buying guides</h1>${guides.map((g) => `<h2>${a(`/guides/${g.slug}`, g.title)}</h2><p>${esc(g.metaDescription)}</p>`).join('')}`;
  } else if (guide) {
    main = `<article><h1>${esc(guide.title)}</h1><p>Updated <time datetime="${guide.updated}">${guide.updated}</time> · ${esc(company.legalName)}</p>
      <p><strong>Short answer:</strong> ${esc(guide.summary)}</p>
      ${guide.sections.map((s) => `<h2>${esc(s.h)}</h2>${(s.p || []).map((t) => `<p>${esc(t)}</p>`).join('')}${s.list ? ul(s.list) : ''}${s.table ? table(s.table) : ''}`).join('')}
      ${faqs(guide.faqs)}</article>`;
  } else if (p === '/pricing') {
    main = `<h1>Affordable custom software, transparent pricing</h1>${packages.map((k) => `<h2>${esc(k.name)} – ${esc(k.for)}</h2><p>${esc(packagePriceLabel(k))} · ${esc(k.timeline)}</p>${ul(k.examples)}`).join('')}
      <h2>How our pricing works</h2>${ul(pricingNotes)}`;
  } else if (p === '/products' && products.length) {
    main = `<h1>Ready-to-customise software products</h1><p>${esc(route.description)}</p>${products.map((x) => `<h2>${a(`/products/${x.id}`, x.name)}</h2><p>${esc(x.tagline || '')}${x.category ? ` · ${esc(x.category)}` : ''}</p>`).join('')}`;
  } else if (p === '/blog' && posts.length) {
    main = `<h1>Technology insights blog</h1><p>${esc(route.description)}</p>${posts.map((x) => `<h2>${a(`/blog/${x.slug}`, x.title)}</h2>${x.excerpt ? `<p>${esc(x.excerpt)}</p>` : ''}`).join('')}`;
  } else if (p === '/portfolio' && caseStudies.length) {
    main = `<h1>Portfolio &amp; case studies</h1><p>${esc(route.description)}</p>${caseStudies.map((x) => `<h2>${a(`/portfolio/${x.slug}`, x.client)}</h2><p>${esc(x.summary || '')}</p>`).join('')}`;
  } else if (p === '/docs' && docs.length) {
    const groups = {};
    for (const d of docs) (groups[d.productLabel || 'General'] ||= []).push(d);
    main = `<h1>Documentation</h1><p>${esc(route.description)}</p>${Object.entries(groups).map(([label, list]) => `<h2>${esc(label)}</h2><ul>${list.map((d) => `<li>${a(`/docs/${d.slug}`, d.title)}${d.section ? ` — ${esc(d.section)}` : ''}</li>`).join('')}</ul>`).join('')}`;
  } else {
    main = `<h1>${esc(route.title.split(' | ')[0])}</h1><p>${esc(route.description)}</p>`;
  }
  return `<div class="prerender">${siteNav}<main>${main}${contactLine()}</main><footer><p>© ${new Date().getFullYear()} ${esc(company.legalName)} · ${a('/privacy', 'Privacy Policy')}</p></footer></div>`;
}

function head(route) {
  const url = absUrl(route.path);
  return [
    `<title>${esc(route.title)}</title>`,
    `<meta name="description" content="${esc(route.description)}" />`,
    `<meta name="robots" content="index, follow, max-image-preview:large" />`,
    `<link rel="canonical" href="${url}" />`,
    `<meta property="og:title" content="${esc(route.title)}" />`,
    `<meta property="og:description" content="${esc(route.description)}" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:type" content="${route.ogType || 'website'}" />`,
    `<meta property="og:site_name" content="${esc(company.brandName)}" />`,
    `<meta property="og:locale" content="en_IN" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    route.ld ? `<script type="application/ld+json" id="ld-json">${JSON.stringify(route.ld).replace(/</g, '\\u003c')}</script>` : '',
  ].filter(Boolean).join('\n    ');
}

function render(route) {
  let html = template.replace(/<title>[\s\S]*?<\/title>/, '').replace(/<meta name="description"[^>]*>/, '');
  html = html.replace('</head>', `    ${head(route)}\n  </head>`);
  return html.replace('<div id="root"></div>', `<div id="root">${body(route)}</div>`);
}

// ---------------------------------------------------------------------------
// Write pages, sitemap, robots, llms.txt
// ---------------------------------------------------------------------------
const routes = [...staticRoutes(), ...productRoutes(), ...blogRoutes(), ...caseStudyRoutes(), ...docRoutes()].filter((r) => !excluded(r.path));
if (EXCLUDE.length) console.log(`prerender: excluding ${EXCLUDE.join(', ')}`);

for (const r of routes) {
  const file = r.path === '/' ? path.join(dist, 'index.html') : path.join(dist, r.path.slice(1), 'index.html');
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, render(r));
}

const today = new Date().toISOString().slice(0, 10);
fs.writeFileSync(path.join(dist, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${routes.map((r) => `  <url><loc>${absUrl(r.path)}</loc><lastmod>${r.lastmod || today}</lastmod><priority>${(r.priority ?? 0.5).toFixed(1)}</priority></url>`).join('\n')}
</urlset>
`);

// AI search crawlers are explicitly allowed (discoverability is the goal);
// private app areas are disallowed for everyone.
const privatePaths = ['/admin', '/portal', '/login', '/signup', '/api/'];
fs.writeFileSync(path.join(dist, 'robots.txt'), `# ${company.legalName}
User-agent: *
${privatePaths.map((p) => `Disallow: ${p}`).join('\n')}
Allow: /

# AI search & answer engines (allowed so the site can be found and cited)
User-agent: OAI-SearchBot
User-agent: ChatGPT-User
User-agent: GPTBot
User-agent: PerplexityBot
User-agent: Perplexity-User
User-agent: ClaudeBot
User-agent: Claude-SearchBot
User-agent: Google-Extended
User-agent: Applebot-Extended
User-agent: Bingbot
${privatePaths.map((p) => `Disallow: ${p}`).join('\n')}
Allow: /

Sitemap: ${SITE_URL}/sitemap.xml
`);

// llms.txt — an emerging (not yet standard) plain-text summary for LLM tools.
fs.writeFileSync(path.join(dist, 'llms.txt'), `# ${company.legalName}

> ${company.shortDescription}

Website: ${SITE_URL}/
Incorporated: ${company.incorporated}. Industry: ${company.industry}.
Primary regions: Ballia (Uttar Pradesh), Kolkata (West Bengal), Delhi NCR (Delhi, Noida, Greater Noida, Ghaziabad, Gurugram, Faridabad). Also serves clients across India remotely.

## Services
${serviceCategories.map((s) => `- [${s.name}](${absUrl(`/services/${s.slug}`)}): ${s.short}`).join('\n')}

## Pricing (indicative, fixed quote after free consultation)
${packages.map((k) => `- ${k.name} (${k.for}): ${packagePriceLabel(k)}; ${k.timeline}`).join('\n')}
- [Full pricing](${absUrl('/pricing')})

## Locations
${locations.map((l) => `- [Software development in ${l.city}](${absUrl(l.path)})`).join('\n')}

## E-commerce development (start your own online business without heavy investment)
Custom e-commerce websites and Android shopping apps with UPI/COD, OTP login, GST invoices, B2B credit accounts, delivery management and Hindi/Bengali/English screens.
${ecomPackages.map((k) => `- ${k.name} (${k.for}): ${packagePriceLabel(k)}; ${k.timeline}`).join('\n')}
- [E-commerce pricing and running costs](${absUrl(ECOM_PRICING)})
${solutionPages.map((p) => `- [${p.name}](${absUrl(p.path)})`).join('\n')}
${industries.map((i) => `- [E-commerce for ${i.name.toLowerCase()}](${absUrl(industryPath(i))})`).join('\n')}

## E-commerce case studies (live stores)
${ecomCaseStudies.map((c) => `- [${c.client}](${absUrl(`${ECOM_PORTFOLIO}/${c.slug}`)}): ${c.summary} Live: ${c.url}`).join('\n')}

## Guides
${guides.map((g) => `- [${g.title}](${absUrl(`/guides/${g.slug}`)}): ${g.summary}`).join('\n')}
${products.length ? `\n## Ready-made products\n${products.map((p) => `- [${p.name}](${absUrl(`/products/${p.id}`)}): ${p.tagline || p.category || ''}`).join('\n')}\n` : ''}
## Contact
- [Contact / free consultation](${absUrl('/contact')})
${company.phone ? `- Phone: ${company.phone}\n` : ''}${company.email ? `- Email: ${company.email}\n` : ''}`);

console.log(`prerender: ${routes.length} pages (${products.length} products, ${posts.length} blog posts, ${caseStudies.length} case studies, ${docs.length} docs from ${API_URL}), sitemap.xml, robots.txt, llms.txt → ${SITE_URL}`);
