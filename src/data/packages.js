// Custom-development pricing packages.
//
// ⚠ OWNER TO CONFIRM: indicative Indian-market ranges proposed during the
// marketing setup. Adjust them to what the company will really quote before
// promoting them in ads. The page states that the final price comes from a
// written quote.

export const packages = [
  {
    id: 'starter',
    name: 'Starter',
    for: 'Startups & small businesses',
    priceFrom: 25000,
    priceTo: 150000,
    timeline: '2 – 6 weeks',
    examples: [
      'Business website with enquiry & WhatsApp buttons',
      'Single-module software: billing, inventory, appointments or fees',
      'Up to 3 user roles',
      'Basic reports and Excel export',
      '1 month free support after launch',
    ],
  },
  {
    id: 'business',
    name: 'Business',
    for: 'Growing businesses',
    priceFrom: 150000,
    priceTo: 600000,
    timeline: '6 – 14 weeks',
    featured: true,
    examples: [
      'Multi-module ERP / CRM or e-commerce store',
      'Android/iOS app (cross-platform) or SaaS MVP',
      'Payment gateway, SMS & WhatsApp integration',
      'Role-based access and dashboards',
      'Data migration and staff training',
      '3 months free support after launch',
    ],
  },
  {
    id: 'enterprise',
    name: 'Enterprise',
    for: 'Advanced & customised requirements',
    priceFrom: 600000,
    priceTo: null,
    timeline: 'Scoped after discovery',
    examples: [
      'Multi-branch / multi-company ERP',
      'Marketplaces and multi-tenant SaaS',
      'AI-powered workflows and analytics',
      'Complex third-party integrations',
      'Dedicated project manager',
      'SLA-backed maintenance',
    ],
  },
];

export const pricingNotes = [
  'Free initial consultation and requirement discussion.',
  'Fixed written quote before development starts — no hidden development charges.',
  'Pay per milestone, not everything upfront.',
  'Pay only for the features your business needs; add modules later.',
  'Hosting, domain, SMS and WhatsApp charges are passed on at actual cost and shown separately.',
  'Optional annual maintenance (AMC), typically 15–20% of the build cost per year, or monthly support plans.',
];

export function formatINR(n) {
  if (n == null) return '';
  return `₹${Number(n).toLocaleString('en-IN')}`;
}

export function packagePriceLabel(p) {
  return p.priceTo ? `${formatINR(p.priceFrom)} – ${formatINR(p.priceTo)}` : `From ${formatINR(p.priceFrom)}`;
}
