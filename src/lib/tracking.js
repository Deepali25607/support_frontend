// Lead attribution + analytics.
//
// - Captures UTM parameters / gclid / fbclid and the landing page once per
//   session, so every lead records where it came from.
// - Loads Google Tag Manager (VITE_GTM_ID) or GA4 (VITE_GA4_ID) only when the
//   env var is set at build time. Nothing loads otherwise.
// - track() pushes events to dataLayer (GTM) and gtag (GA4). Mark
//   'generate_lead' as a Key Event in GA4 / a conversion in Google Ads.

const KEY = 'nsl_attribution';
const PARAMS = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content', 'gclid', 'fbclid'];

export function captureAttribution() {
  if (typeof window === 'undefined') return;
  try {
    const url = new URL(window.location.href);
    const found = {};
    for (const p of PARAMS) {
      const v = url.searchParams.get(p);
      if (v) found[p] = v.slice(0, 200);
    }
    const existing = JSON.parse(sessionStorage.getItem(KEY) || 'null');
    if (!existing || Object.keys(found).length) {
      sessionStorage.setItem(KEY, JSON.stringify({
        ...found,
        landingPage: url.pathname,
        referrer: document.referrer ? new URL(document.referrer).hostname : '',
        firstSeen: new Date().toISOString(),
      }));
    }
  } catch { /* storage blocked — ignore */ }
}

export function getAttribution() {
  try {
    return { ...(JSON.parse(sessionStorage.getItem(KEY) || 'null') || {}), pageAtSubmit: window.location.pathname };
  } catch {
    return {};
  }
}

export function track(event, params = {}) {
  if (typeof window === 'undefined') return;
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({ event, ...params });
  if (typeof window.gtag === 'function') window.gtag('event', event, params);
}

let loaded = false;
export function initAnalytics() {
  if (loaded || typeof document === 'undefined') return;
  loaded = true;
  const gtm = import.meta.env.VITE_GTM_ID;
  const ga4 = import.meta.env.VITE_GA4_ID;
  window.dataLayer = window.dataLayer || [];
  if (gtm) {
    window.dataLayer.push({ 'gtm.start': Date.now(), event: 'gtm.js' });
    const s = document.createElement('script');
    s.async = true;
    s.src = `https://www.googletagmanager.com/gtm.js?id=${encodeURIComponent(gtm)}`;
    document.head.appendChild(s);
  } else if (ga4) {
    const s = document.createElement('script');
    s.async = true;
    s.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(ga4)}`;
    document.head.appendChild(s);
    window.gtag = function gtag() { window.dataLayer.push(arguments); };
    window.gtag('js', new Date());
    // SPA: page_view is sent manually on route change (see trackPageView).
    window.gtag('config', ga4, { send_page_view: false });
  }
}

export function trackPageView(path) {
  track('page_view', { page_path: path, page_location: window.location.href, page_title: document.title });
}
