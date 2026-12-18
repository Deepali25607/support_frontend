// Long-form guides for people researching software decisions, structured
// answer-first so search engines and AI assistants can quote them. Keep
// facts verifiable; describe competitor products fairly and send readers to
// the vendor for current pricing.

export const guides = [
  {
    slug: 'custom-software-development-cost-india',
    title: 'How Much Does Custom Software Development Cost in India? (2027 Guide)',
    metaDescription:
      'Realistic custom software development costs in India for websites, billing, ERP, CRM, mobile apps and SaaS — what drives the price and how small businesses can reduce it.',
    published: '2026-12-18',
    updated: '2026-12-18',
    summary:
      'In India, a business website typically costs ₹25,000–₹60,000, a single-module business application (billing, inventory, appointments) ₹25,000–₹1,50,000, a multi-module ERP/CRM or cross-platform app ₹1,50,000–₹6,00,000, and multi-branch ERP, marketplaces or multi-tenant SaaS usually start above ₹6,00,000. The biggest cost drivers are the number of modules, user roles, integrations and custom reports.',
    sections: [
      {
        h: 'Typical price ranges by project type',
        table: {
          head: ['Project type', 'Typical range (INR)', 'Typical timeline'],
          rows: [
            ['Business website (5–10 pages)', '₹25,000 – ₹60,000', '2 – 4 weeks'],
            ['E-commerce store', '₹60,000 – ₹2,50,000', '4 – 8 weeks'],
            ['Single-module software (billing, inventory, fees)', '₹25,000 – ₹1,50,000', '2 – 6 weeks'],
            ['Multi-module ERP or CRM', '₹1,50,000 – ₹6,00,000', '6 – 14 weeks'],
            ['Cross-platform mobile app with admin panel', '₹1,50,000 – ₹5,00,000', '6 – 12 weeks'],
            ['SaaS MVP', '₹2,00,000 – ₹6,00,000', '8 – 14 weeks'],
            ['Multi-branch ERP, marketplace, multi-tenant SaaS', '₹6,00,000+', 'Scoped after discovery'],
          ],
        },
        p: ['These are typical ranges for small and mid-sized Indian businesses working with a small or mid-sized development company. Large agencies and international vendors often quote several times more for the same scope.'],
      },
      {
        h: 'What actually drives the cost',
        list: [
          'Number of modules — billing, stock, purchase, HR, CRM and reports are each real work.',
          'User roles and permissions — owner, manager, cashier and accountant each need different screens.',
          'Integrations — payment gateways, WhatsApp Business API, SMS, GST e-invoicing, courier APIs, Tally exports.',
          'Custom reports and dashboards — every report needs to be designed, built and tested.',
          'Platforms — web only, or web plus Android and iOS.',
          'Data migration — importing years of Excel or old software data takes cleaning and checking.',
          'Hosting and running costs — cloud server, backups, domain, SMS and WhatsApp message charges.',
        ],
      },
      {
        h: 'Costs people forget to budget for',
        list: [
          'Annual maintenance (AMC): typically 15–20% of the build cost per year for bug fixes, updates and small changes.',
          'Hosting: from a few hundred to a few thousand rupees per month for most SMEs, depending on users and data.',
          'Third-party charges: WhatsApp conversation fees, SMS, payment gateway transaction fees.',
          'Staff training time and a short period of running old and new systems side by side.',
        ],
      },
      {
        h: 'How small businesses can reduce the cost',
        list: [
          'Start with the one process that hurts most; add modules later.',
          'Write down your current process (even on paper) before the first meeting.',
          'Choose cross-platform mobile development instead of two separate native apps.',
          'Reuse standard modules (login, invoicing, reports) rather than paying to reinvent them.',
          'Ask for a fixed quote per milestone, and insist on owning the source code.',
        ],
      },
      {
        h: 'Fixed price or hourly?',
        p: ['For small businesses with a clear scope, a fixed price per milestone is usually safer: you know the total before work starts. Hourly (time-and-material) billing suits projects where requirements will change a lot, such as early-stage startup products. Whichever model you choose, get a written scope listing every module, screen and report.'],
      },
    ],
    faqs: [
      { q: 'What is the cheapest way to get custom software for a small business?', a: 'Start with a single-module application that solves your biggest problem — for example billing with stock — and expand later. This keeps the first investment typically within ₹25,000–₹1,50,000.' },
      { q: 'Is custom software more expensive than ready-made software?', a: 'Upfront, usually yes. Over 3–5 years it can cost less if ready-made software would require many paid users, add-ons or workarounds. Compare the total cost over the period you expect to use it.' },
      { q: 'Do I need to pay everything upfront?', a: 'No. Most reputable developers work with an advance followed by milestone payments linked to working, demonstrated features.' },
    ],
  },
  {
    slug: 'custom-software-vs-ready-made-software',
    title: 'Custom Software vs Ready-made Software: Which Is Right for Your Business?',
    metaDescription:
      'A practical comparison of custom software and ready-made (off-the-shelf) software for Indian SMEs — cost, fit, ownership, speed and when each is the better choice.',
    published: '2026-12-18',
    updated: '2026-12-18',
    summary:
      'Choose ready-made software when your process is standard (basic accounting, simple invoicing) and you need it working this week. Choose custom software when your workflow is specific to your business, you are paying for many users or add-ons you do not use, or you need several tools to work as one system. Many businesses combine both: ready-made accounting plus a custom system for operations.',
    sections: [
      {
        h: 'Side-by-side comparison',
        table: {
          head: ['Factor', 'Ready-made software', 'Custom software'],
          rows: [
            ['Upfront cost', 'Low (subscription or licence)', 'Higher (one-time build)'],
            ['Long-term cost', 'Grows with users, add-ons and price changes', 'Mostly hosting and maintenance'],
            ['Fit to your process', 'You adapt to the software', 'Software adapts to you'],
            ['Time to start', 'Days', 'Weeks to months'],
            ['Ownership', 'You rent access', 'You own the code and data'],
            ['Changes and new features', 'Depend on the vendor roadmap', 'Built when you need them'],
            ['Integration', 'Limited to vendor-supported connectors', 'Built for your exact tools'],
          ],
        },
      },
      {
        h: 'When ready-made software is the better choice',
        list: [
          'Your process is standard, for example basic GST accounting or simple invoicing.',
          'You need something working immediately.',
          'Your budget is very small and the free or entry plan covers your needs.',
          'You have no plans to change or extend the workflow.',
        ],
      },
      {
        h: 'When custom software is the better choice',
        list: [
          'Your workflow is unusual: mandi commissions, job-work challans, credit/udhaar rules, special pricing.',
          'You are paying for many user licences or add-ons, and the yearly bill keeps growing.',
          'Staff maintain Excel sheets alongside the software because it does not cover everything.',
          'You need several tools (billing, CRM, WhatsApp, website orders) to work as one system.',
          'You want to own your software and data, or build a product you can sell to others.',
        ],
      },
      {
        h: 'A practical middle path',
        p: ['Many small businesses do best with a hybrid: keep a trusted ready-made accounting tool for the books, and build a small custom system for operations — orders, stock, field staff, customer follow-ups — that exports cleanly to the accounting software. This keeps the custom part small and affordable.'],
      },
    ],
    faqs: [
      { q: 'Is custom software only for large companies?', a: 'No. Small businesses often benefit most because ready-made tools are built for an average business. A focused custom tool for one process can be affordable and pays back through time saved.' },
      { q: 'Can I switch from ready-made to custom software later?', a: 'Yes. Export your data (customers, items, balances) from the current software; a developer can import it into the new system.' },
    ],
  },
  {
    slug: 'custom-erp-vs-zoho-vs-odoo',
    title: 'Custom ERP vs Zoho vs Odoo: An Honest Comparison for Indian SMEs',
    metaDescription:
      'Compare a custom-built ERP with Zoho and Odoo for small and mid-sized Indian businesses — fit, customisation, cost model, ownership and when to choose each.',
    published: '2026-12-18',
    updated: '2026-12-18',
    summary:
      "Zoho suits businesses that want a ready, cloud-based suite with standard processes and predictable per-user subscriptions. Odoo suits businesses that want a modular, open-source ERP and have budget for an implementation partner to configure or extend it. A custom ERP suits businesses whose workflow does not fit either without heavy workarounds, or who want to own the software outright. Always check Zoho and Odoo's official websites for current pricing.",
    sections: [
      {
        h: 'Quick comparison',
        table: {
          head: ['', 'Zoho (e.g. Zoho Books, Inventory, One)', 'Odoo (Community / Enterprise)', 'Custom ERP'],
          rows: [
            ['Model', 'Cloud SaaS subscription', 'Open-source Community edition; paid Enterprise edition', 'Built for you, one-time cost plus maintenance'],
            ['Pricing pattern', 'Per organisation / per user, recurring', 'Enterprise is per user, recurring; implementation extra', 'Upfront build plus hosting and AMC'],
            ['Setup speed', 'Fast for standard processes', 'Moderate; usually needs a partner', 'Weeks to months'],
            ['Customisation', 'Configuration, custom fields, scripting within limits', 'Deep, through Python modules (developer needed)', 'Unlimited — built to your process'],
            ['Indian GST support', 'Yes', 'Yes, through Indian localisation', 'Built in as required'],
            ['Ownership', 'Subscription access', 'Community code is open-source; Enterprise is licensed', 'You own the code and data'],
            ['Best for', 'Standard processes, quick start', 'Modular ERP with in-house or partner developers', 'Unique workflows, cost control at scale'],
          ],
        },
      },
      {
        h: 'Choose Zoho if…',
        list: [
          'Your processes are fairly standard: sales, purchase, inventory and accounting.',
          'You prefer a monthly subscription to an upfront investment.',
          'You want a mature cloud product with mobile apps from day one.',
        ],
      },
      {
        h: 'Choose Odoo if…',
        list: [
          'You want many integrated modules (manufacturing, inventory, accounting, CRM) in one platform.',
          'You have budget for an implementation partner or developers familiar with Odoo.',
          'You are comfortable maintaining customisations across Odoo version upgrades.',
        ],
      },
      {
        h: 'Choose a custom ERP if…',
        list: [
          'Your workflow is specific — trading on credit, mandi commissions, job work, multi-godown rules — and needs workarounds in packaged ERPs.',
          'Per-user subscription costs would grow significantly as your team grows.',
          'You need tight integration with your own website, mobile app or WhatsApp flows.',
          'You want complete ownership of the code and data.',
        ],
      },
      {
        h: 'Questions to ask before deciding',
        list: [
          'What will the total cost be over 3 and 5 years, including users, add-ons, implementation and maintenance?',
          'Which of our processes need workarounds in the packaged product?',
          'Who will make changes when our process changes, and how quickly?',
          'Can we export all our data in a usable format if we leave?',
        ],
      },
    ],
    faqs: [
      { q: 'Is a custom ERP cheaper than Zoho or Odoo?', a: 'Not always. For a small team with standard processes, a subscription product is usually cheaper. A custom ERP becomes cost-effective when you have many users, unique workflows, or would otherwise pay for an expensive implementation and add-ons.' },
      { q: 'Can a custom ERP integrate with Zoho Books or Tally?', a: 'Often yes. Many businesses keep their accounting in Zoho Books or Tally and use a custom system for operations, with data exported or synced to the accounting software.' },
    ],
  },
  {
    slug: 'affordable-software-for-small-businesses-india',
    title: 'Best Affordable Software Solutions for Small Businesses in India',
    metaDescription:
      'Which software should a small Indian business adopt first? A practical, budget-friendly roadmap: billing, stock, WhatsApp, website, CRM and automation — and when to go custom.',
    published: '2026-12-18',
    updated: '2026-12-18',
    summary:
      'Most small Indian businesses get the best return by digitising in this order: (1) GST billing with stock, (2) customer and credit ledger, (3) WhatsApp for reminders and enquiries, (4) a mobile-friendly website with a Google Business Profile, (5) a simple CRM for follow-ups, then (6) automation and reports. Start with free or low-cost ready-made tools where they fit, and build custom software only for the parts that are unique to your business.',
    sections: [
      {
        h: 'A step-by-step digitisation roadmap',
        list: [
          'Billing and stock: fast GST invoices, stock levels and low-stock alerts. This is the base for everything else.',
          'Customer and credit ledger: who owes what, with reminders. Directly improves cash flow.',
          'WhatsApp Business: catalogue, quick replies and payment reminders. Automate later with the WhatsApp Business Platform.',
          'Website and Google Business Profile: so nearby customers can find, call and message you.',
          'CRM: track enquiries and follow-ups so leads are not lost.',
          'Automation and reports: daily sales, outstanding and stock summaries sent to the owner automatically.',
        ],
      },
      {
        h: 'Recommended solutions by business type',
        table: {
          head: ['Business type', 'Start with', 'Add next'],
          rows: [
            ['Retail / kirana', 'Billing + stock', 'Credit ledger, WhatsApp reminders'],
            ['Wholesale / distribution', 'Billing + party ledger + multi-godown stock', 'Salesman order app, route-wise collection'],
            ['School / coaching', 'Fee collection + attendance', 'Parent app or WhatsApp updates, results'],
            ['Clinic / lab', 'Registration + appointments', 'Reports on WhatsApp, pharmacy stock'],
            ['Restaurant', 'POS billing + KOT', 'Inventory, online orders'],
            ['Gym', 'Membership + renewals', 'Attendance, WhatsApp renewal reminders'],
            ['Housing society', 'Maintenance billing + payments', 'Visitor and complaint management'],
          ],
        },
      },
      {
        h: 'When ready-made tools are enough',
        p: ['If your process is standard and a low-cost subscription app covers it, use it. Custom software makes sense when you find yourself keeping extra Excel sheets, paying for many add-ons, or forcing your process to fit the app.'],
      },
      {
        h: 'How to keep costs low',
        list: [
          'Digitise one process at a time and measure the benefit.',
          'Prefer web apps that run on any device over separate apps for each platform.',
          'Ask for a fixed quote, milestone payments and ownership of your data.',
          'Budget for maintenance from day one (roughly 15–20% of build cost per year for custom software).',
        ],
      },
    ],
    faqs: [
      { q: 'What software does every small business in India need?', a: 'At minimum: GST-compliant billing with stock, a customer/credit ledger, and WhatsApp Business. A website and Google Business Profile come next for visibility.' },
      { q: 'Can a small business afford custom software?', a: 'Yes, if you start small. A single-module tool typically costs ₹25,000–₹1,50,000 and can be extended later.' },
    ],
  },
];

export function getGuide(slug) {
  return guides.find((g) => g.slug === slug);
}
