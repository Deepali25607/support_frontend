import { useEffect, useMemo } from 'react';
import { useLocation } from 'react-router-dom';
import Seo from './Seo.jsx';
import { staticRoutes, NOINDEX_PREFIXES } from '../data/seo.js';
import { trackPageView } from '../lib/tracking.js';

// Routes whose page component sets its own <Seo> (API-backed content).
const DYNAMIC = [/^\/blog\/.+/, /^\/products\/.+/, /^\/portfolio\/.+/, /^\/docs\/.+/];

/** Applies static per-route metadata and sends SPA page views. */
export default function RouteSeo() {
  const { pathname } = useLocation();
  const routes = useMemo(() => staticRoutes(), []);
  const path = pathname.length > 1 ? pathname.replace(/\/$/, '') : pathname;

  useEffect(() => {
    // Let the page's own Seo effect run first so the title is right.
    const id = setTimeout(() => trackPageView(path), 300);
    return () => clearTimeout(id);
  }, [path]);

  if (DYNAMIC.some((re) => re.test(path))) return null;
  const noindex = NOINDEX_PREFIXES.some((p) => path === p || path.startsWith(`${p}/`));
  const meta = routes.find((r) => r.path === path);
  if (noindex) return <Seo path={path} noindex title={meta?.title} />;
  if (!meta) return <Seo path={path} />;
  return <Seo path={meta.path} title={meta.title} description={meta.description} jsonLd={meta.ld} type={meta.ogType} />;
}
