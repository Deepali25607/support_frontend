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
            ['E-commerce store', '₹30,000 – ₹2,50,000', '3 – 8 weeks'],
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
  {
    slug: 'ecommerce-website-cost-india',
    title: 'How Much Does an E-commerce Website Cost in India? (2027 Guide)',
    metaDescription:
      'E-commerce website cost in India: store, B2B portal and marketplace price ranges, plus the domain, hosting, gateway and maintenance costs most quotes leave out.',
    published: '2026-12-18',
    updated: '2026-12-18',
    summary:
      'A custom e-commerce website in India typically costs ₹30,000–₹60,000 for a basic store, ₹60,000–₹1,50,000 for a standard store with coupons, GST invoices and delivery slots, and ₹1,50,000–₹3,50,000 with B2B credit and ERP features. Multi-vendor marketplaces usually start above ₹4,00,000. On top of that, budget for your domain (around ₹500–₹1,500 a year), hosting (often ₹500–₹3,000 a month for a small store), payment-gateway fees on every online payment, and optional maintenance.',
    sections: [
      {
        h: 'E-commerce website price ranges in India',
        table: {
          head: ['Type of store', 'Typical one-time cost (INR)', 'Typical timeline'],
          rows: [
            ['Basic store (catalogue, cart, UPI/COD, order dashboard)', '₹30,000 – ₹60,000', '3 – 4 weeks'],
            ['Standard store (variants, coupons, GST invoices, delivery slots, reports)', '₹60,000 – ₹1,50,000', '4 – 8 weeks'],
            ['Store + B2B credit, inventory and accounting', '₹1,50,000 – ₹3,50,000', '8 – 12 weeks'],
            ['Store + Android (and iOS) app', '₹1,00,000 – ₹4,00,000', '6 – 12 weeks'],
            ['Multi-vendor marketplace or multi-branch platform', '₹4,00,000+', 'Scoped after discovery'],
          ],
        },
        p: ['These are the ranges NEXUSSOFTLAB quotes, and they are broadly in line with small and mid-sized Indian development companies. Freelancers can be cheaper for very simple stores. Large agencies usually charge more for the same scope.'],
      },
      {
        h: 'Running costs to budget for',
        list: [
          'Domain name: around ₹500–₹1,500 a year for .in or .com (renewals can cost more than the first year).',
          'Hosting, database and backups: often ₹500–₹3,000 a month for a small store, rising with traffic and product photos.',
          'Payment gateway: a percentage of each online payment, set by the gateway (check the provider\u2019s current pricing). Cash-on-delivery orders have no gateway fee.',
          'OTP SMS: a small charge per message from the SMS provider.',
          'App stores: US$25 one-time for Google Play, and US$99 a year for Apple if you want an iPhone app.',
          'Maintenance: typically 15–20% of the build cost per year, or a monthly support plan.',
        ],
      },
      {
        h: 'What makes an e-commerce website cost more',
        list: [
          'B2B features such as credit limits, wholesale price lists and GSTIN invoices.',
          'Number of products and variants to set up and import.',
          'Integrations: courier APIs, WhatsApp Business API, accounting software.',
          'Mobile apps in addition to the website.',
          'Multiple sellers (a marketplace) instead of a single store.',
        ],
      },
      {
        h: 'How to keep the cost down',
        list: [
          'Launch with your best-selling products rather than the full catalogue.',
          'Start with a website; add an app when you have repeat customers.',
          'Choose a developer who reuses proven store modules instead of building from scratch.',
          'Get a fixed written quote with milestone payments, and make sure you own the domain and data.',
        ],
      },
    ],
    faqs: [
      { q: 'What is the cheapest way to get an e-commerce website in India?', a: 'For a handful of products, a subscription store builder or a social-commerce tool is the cheapest way to start. For a store you own, with UPI, COD and GST invoices on your own domain, a basic custom store typically costs ₹30,000–₹60,000 plus running costs.' },
      { q: 'Are there monthly charges after the website is built?', a: 'Yes. Hosting, your domain renewal, payment-gateway fees and, if you choose it, a maintenance plan. A good quote lists these separately from the development cost.' },
      { q: 'How long does it take to build an e-commerce website?', a: 'Typically 3–4 weeks for a basic store and 4–8 weeks for a standard store, once product photos and prices are ready.' },
    ],
  },
  {
    slug: 'android-shopping-app-cost-india',
    title: 'What Does an Android Shopping App Cost in India?',
    metaDescription:
      'Android shopping app development cost in India, what drives it, Play Store fees, and how to save by building the app and website from one codebase.',
    published: '2026-12-18',
    updated: '2026-12-18',
    summary:
      'An Android shopping app with an admin dashboard typically costs ₹1,00,000–₹4,00,000 in India when it is built together with the store website, depending on features. Building the app from the same codebase as the website is the biggest saving, because products, orders and customers are managed once. Google Play charges a one-time US$25 developer registration fee.',
    sections: [
      {
        h: 'Typical cost by approach',
        table: {
          head: ['Approach', 'Typical cost (INR)', 'Notes'],
          rows: [
            ['App built from your store\u2019s codebase (hybrid)', '₹1,00,000 – ₹4,00,000 with the website', 'One backend and admin; iOS can follow from the same code'],
            ['Separate native Android app', 'Usually higher', 'Separate code to build and maintain'],
            ['App-builder subscription', 'Monthly fee', 'Quick to start, with limited customisation; fees continue'],
          ],
        },
      },
      {
        h: 'What drives the cost',
        list: ['Features: OTP login, cart, UPI/COD, order tracking, returns, coupons.', 'B2B features such as credit limits and business invoices.', 'Languages: Hindi, Bengali and English screens.', 'Publishing and store listing work, plus updates for new Android versions.'],
      },
      {
        h: 'Do you need an app at all?',
        p: ['Start with a mobile-friendly website, because Google search and shared WhatsApp links lead there. An app pays off when customers order repeatedly, for example groceries, vegetables, daily needs or B2B reorders. Before Play Store publication, an app can also be shared as a direct APK download.'],
      },
    ],
    faqs: [
      { q: 'How much does it cost to publish an app on Google Play?', a: 'Google Play charges a one-time US$25 registration fee for a developer account. The app should be published under your business\u2019s own account.' },
      { q: 'Can the same app work on iPhone?', a: 'Yes, if it is built as a hybrid app. iPhone publishing needs an Apple Developer Program membership (US$99 a year) and Apple\u2019s review.' },
    ],
  },
  {
    slug: 'start-online-store-low-investment',
    title: 'How to Start an Online Store in India With Minimum Investment',
    metaDescription:
      'A practical plan to take your shop online with minimum investment: what to launch first, real costs, payments, delivery and how to get your first online orders.',
    published: '2026-12-18',
    updated: '2026-12-18',
    summary:
      'Start with the customers and products you already have. Put your 20–50 best-selling products online with good photos, accept UPI and cash on delivery, deliver within an area you already cover, and announce the store to existing customers on WhatsApp and your Google Business Profile. A basic custom store costs about ₹30,000–₹60,000 plus small running costs. Add an app, coupons or B2B ordering only after orders start coming in.',
    sections: [
      {
        h: 'Step-by-step plan',
        list: [
          'Choose your first products: best-sellers with steady stock.',
          'Take clear photos against a plain background, and write the size, material and price.',
          'Decide your delivery area, delivery charge and whether you will offer COD.',
          'Register a domain in your own name and set up UPI payments through a payment gateway.',
          'Launch to existing customers on WhatsApp, at the counter (a QR code) and on your Google Business Profile.',
          'Review the sales report every week and add products that customers ask for.',
        ],
      },
      {
        h: 'Minimum budget',
        table: {
          head: ['Item', 'Approximate cost'],
          rows: [
            ['Basic custom store (one-time)', '₹30,000 – ₹60,000'],
            ['Domain', '₹500 – ₹1,500 per year'],
            ['Hosting', '₹500 – ₹3,000 per month for a small store'],
            ['Payment gateway', 'A percentage of each online payment'],
          ],
        },
      },
      {
        h: 'Mistakes that waste money',
        list: ['Building an app before the website has any orders.', 'Uploading the whole shop with poor photos.', 'Running paid ads before existing customers have been told about the store.', 'Letting a vendor register the domain in their own name.'],
      },
    ],
    faqs: [
      { q: 'How can I convert my physical shop into an online business?', a: 'Put your best-sellers online, set your delivery area and payment options (UPI and COD), tell existing customers on WhatsApp and Google Business Profile, then grow using sales data. Your shop becomes your warehouse and pickup point.' },
      { q: 'Can I start an online store without a big investment?', a: 'Yes. A basic store with UPI and COD on your own domain, launched to existing customers, keeps the first investment to roughly ₹30,000–₹60,000 plus small monthly running costs.' },
    ],
  },
  {
    slug: 'shopify-alternative-india',
    title: 'Affordable Shopify Alternative in India: Custom Store vs Subscription Platforms',
    metaDescription:
      'Is custom e-commerce better than Shopify or other subscription platforms for Indian small businesses? A fair comparison of cost, B2B, GST, languages and ownership.',
    published: '2026-12-18',
    updated: '2026-12-18',
    summary:
      'Subscription platforms such as Shopify are a good choice when you want to start quickly, your catalogue is simple and you sell retail only. A custom e-commerce store is usually the better-value alternative for Indian businesses that need B2B credit and GSTIN invoices, Hindi or Bengali screens, local delivery rules, accounting or inventory integration, or no recurring platform and app fees. Compare the total cost over three years, not just the first month.',
    sections: [
      {
        h: 'Side-by-side comparison',
        table: {
          head: ['Factor', 'Subscription platform', 'Custom store'],
          rows: [
            ['Upfront cost', 'Low', 'One-time development cost'],
            ['Recurring cost', 'Monthly plan + paid apps/themes (check the vendor\u2019s current pricing)', 'Hosting at cost + optional maintenance'],
            ['Time to launch', 'Days', 'Weeks'],
            ['B2B credit limits and ledger', 'Usually needs apps or a higher plan', 'Built in to your workflow'],
            ['Regional languages', 'Depends on theme and apps', 'Built as required (e.g. Hindi, Bengali)'],
            ['Accounting & inventory integration', 'Through third-party apps', 'Built to your process'],
            ['Ownership', 'Platform account and rules', 'Your domain, data and delivered code'],
          ],
        },
      },
      {
        h: 'When a subscription platform is the right choice',
        list: ['You are testing an idea with a few products.', 'Retail only, with no credit customers.', 'You need to be live this week.'],
      },
      {
        h: 'When a custom store is the better alternative',
        list: ['You sell to businesses on credit and need GSTIN invoices.', 'Your customers prefer Hindi or Bengali.', 'Your monthly platform and app fees are rising.', 'You want the store connected to your stock and accounts.'],
      },
    ],
    faqs: [
      { q: 'Which is the best affordable Shopify alternative for small businesses in India?', a: 'It depends on your needs. For quick retail stores, other subscription builders and open-source options such as WooCommerce are alternatives. For businesses needing B2B credit, regional languages and accounting integration, a custom store from a local developer is often better value over a few years.' },
      { q: 'Is custom e-commerce software better than subscription-based platforms?', a: 'It is better when your requirements are specific (B2B, languages, accounting, delivery rules) or recurring fees are high. It is not better for a quick, simple retail launch, which a subscription platform handles well.' },
    ],
  },
];

export function getGuide(slug) {
  return guides.find((g) => g.slug === slug);
}
