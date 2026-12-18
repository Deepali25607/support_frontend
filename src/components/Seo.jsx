import { useEffect } from 'react';
import { absUrl, DEFAULT_TITLE, DEFAULT_DESCRIPTION } from '../data/seo.js';
import { company } from '../data/company.js';

function upsertMeta(attr, key, content) {
  let el = document.head.querySelector(`meta[${attr}="${key}"]`);
  if (!content) { el?.remove(); return; }
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function upsertCanonical(href) {
  let el = document.head.querySelector('link[rel="canonical"]');
  if (!el) {
    el = document.createElement('link');
    el.setAttribute('rel', 'canonical');
    document.head.appendChild(el);
  }
  el.setAttribute('href', href);
}

function upsertJsonLd(data) {
  let el = document.getElementById('ld-json');
  if (!data) { el?.remove(); return; }
  if (!el) {
    el = document.createElement('script');
    el.type = 'application/ld+json';
    el.id = 'ld-json';
    document.head.appendChild(el);
  }
  el.textContent = JSON.stringify(data);
}

/**
 * Manages <title>, description, canonical, Open Graph and JSON-LD for the
 * current page. Updates the same tags the build-time prerender writes, so
 * there are never duplicates.
 */
export default function Seo({ title, description, path, jsonLd, noindex = false, type = 'website' }) {
  const ldString = jsonLd ? JSON.stringify(jsonLd) : '';
  useEffect(() => {
    const t = title || DEFAULT_TITLE;
    const d = description || DEFAULT_DESCRIPTION;
    const url = absUrl(path || window.location.pathname);
    document.title = t;
    upsertMeta('name', 'description', d);
    upsertMeta('name', 'robots', noindex ? 'noindex, nofollow' : 'index, follow, max-image-preview:large');
    upsertCanonical(url);
    upsertMeta('property', 'og:title', t);
    upsertMeta('property', 'og:description', d);
    upsertMeta('property', 'og:url', url);
    upsertMeta('property', 'og:type', type);
    upsertMeta('property', 'og:site_name', company.brandName);
    upsertMeta('property', 'og:locale', 'en_IN');
    upsertMeta('name', 'twitter:card', 'summary_large_image');
    upsertMeta('name', 'twitter:title', t);
    upsertMeta('name', 'twitter:description', d);
    upsertJsonLd(ldString ? JSON.parse(ldString) : null);
  }, [title, description, path, ldString, noindex, type]);
  return null;
}
