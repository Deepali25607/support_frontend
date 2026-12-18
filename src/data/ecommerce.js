// E-commerce development pages: features, packages, case studies, industry
// and solution (location/topic) landing pages. Shared by the React pages and
// the build-time prerender, so the HTML crawlers see matches what users see.
//
// HONESTY RULES FOR THIS FILE
// - Feature `status: 'live'` = verified in the source code of stores we built
//   and run (Redlook, Dhulagarh Sabzi Mandi / Farm Fresh). Everything else is
//   'on-request' and must be described as something we build to order.
// - No invented statistics, testimonials or revenue claims in case studies.
// - Location pages describe service areas; they never claim a local office.
// - ⚠ OWNER TO CONFIRM: package prices and running-cost ranges below.

// ---------------------------------------------------------------------------
// Features
// ---------------------------------------------------------------------------
export const ecomFeatures = [
  { key: 'catalogue', name: 'Product catalogue management', text: 'Categories, product photos, size/colour variants, MRP and selling price, and stock quantity per product or variant.', status: 'live' },
  { key: 'cart', name: 'Shopping cart, wishlist & checkout', text: 'Cart, wishlist, saved delivery addresses and a short mobile-friendly checkout.', status: 'live' },
  { key: 'payments', name: 'UPI & payment gateway integration', text: 'Online payments through Razorpay (UPI, cards, net banking, wallets), plus cash on delivery.', status: 'live' },
  { key: 'login', name: 'Customer registration & OTP login', text: 'Customers sign up and log in with a one-time password, and can see their orders, invoices and addresses.', status: 'live' },
  { key: 'b2b', name: 'B2B and B2C customers', text: 'Retail (B2C) customers by default; admin-approved business (B2B) accounts with GSTIN, credit limits, a credit ledger and payment reminders.', status: 'live' },
  { key: 'coupons', name: 'Discounts & coupons', text: 'MRP vs selling price discounts and coupon codes with redemption tracking.', status: 'live' },
  { key: 'gst', name: 'GST invoices', text: 'Downloadable PDF invoices for every order, with the buyer\u2019s GSTIN on B2B invoices.', status: 'live' },
  { key: 'orders', name: 'Order & customer management', text: 'Admin dashboard for orders, customers, cancellations and return requests, with customer reports.', status: 'live' },
  { key: 'delivery', name: 'Delivery management', text: 'Delivery slots and charges, GPS-pinned customer addresses for riders, and proof-of-delivery photos.', status: 'live' },
  { key: 'reports', name: 'Sales reports & Excel export', text: 'Sales, customer and receivables reports with Excel export for your accountant.', status: 'live' },
  { key: 'languages', name: 'Hindi, Bengali & English', text: 'Store screens in English, Hindi and Bengali, switchable by the customer.', status: 'live' },
  { key: 'android', name: 'Android shopping app', text: 'An Android app built from the same store, shared as an APK download or published on Google Play.', status: 'live' },
  { key: 'whatsapp', name: 'WhatsApp chat button', text: 'A WhatsApp support number customers can tap to chat with you.', status: 'live' },
  { key: 'domain', name: 'Your own domain with HTTPS', text: 'The store runs on your own domain name with a free SSL certificate.', status: 'live' },
  { key: 'ios', name: 'iOS (iPhone) app', text: 'An iPhone app from the same codebase, published under your Apple Developer account.', status: 'on-request' },
  { key: 'wholesale-pricing', name: 'Wholesale price lists', text: 'Separate price lists or quantity-slab pricing for wholesale buyers.', status: 'on-request' },
  { key: 'inventory-accounting', name: 'Inventory, purchase & accounting', text: 'Purchase entries, supplier ledgers, stock movement and GST accounts, connected to the store.', status: 'on-request' },
  { key: 'whatsapp-api', name: 'Automatic WhatsApp order updates', text: 'Order confirmations and delivery updates sent through the WhatsApp Business API.', status: 'on-request' },
  { key: 'marketplace', name: 'Multi-vendor marketplace', text: 'Vendor onboarding, vendor dashboards, commissions and payouts.', status: 'on-request' },
  { key: 'seo-pages', name: 'SEO-ready product pages', text: 'Server-rendered product pages with structured data and a sitemap so products can appear in Google.', status: 'on-request' },
];

export const featureByKey = Object.fromEntries(ecomFeatures.map((f) => [f.key, f]));

/** The five parts of the integrated platform we promote. */
export const integratedPlatform = [
  { name: 'Business website', text: 'Your brand, products and contact details on your own domain.' },
  { name: 'E-commerce store & app', text: 'Online ordering on the web and on Android, with UPI and COD.' },
  { name: 'Accounting & billing', text: 'GST invoices for every order and a credit ledger for business customers.' },
  { name: 'Inventory management', text: 'Stock per product and variant, with full purchase and stock accounting available.' },
  { name: 'Order & customer management', text: 'One dashboard for orders, deliveries, returns, customers and reports.' },
];

// ---------------------------------------------------------------------------
// Packages and running costs (⚠ OWNER TO CONFIRM)
// ---------------------------------------------------------------------------
export const ecomPackages = [
  {
    id: 'basic',
    name: 'Basic E-Commerce Website',
    for: 'Small shops starting online',
    priceFrom: 30000,
    priceTo: 60000,
    timeline: '3 – 4 weeks',
    includes: ['Mobile-friendly store on your domain', 'Product catalogue with photos and categories', 'Cart, checkout, UPI/Razorpay and COD', 'OTP customer login', 'Order dashboard', '1 month free support'],
  },
  {
    id: 'standard',
    name: 'Standard E-Commerce Application',
    for: 'Growing retail stores',
    priceFrom: 60000,
    priceTo: 150000,
    timeline: '4 – 8 weeks',
    featured: true,
    includes: ['Everything in Basic', 'Variants, coupons, reviews and wishlist', 'GST invoices', 'Delivery slots and charges', 'Sales reports and Excel export', 'Hindi/Bengali/English screens', '2 months free support'],
  },
  {
    id: 'advanced-erp',
    name: 'Advanced E-Commerce with ERP',
    for: 'Wholesalers, distributors and B2B sellers',
    priceFrom: 150000,
    priceTo: 350000,
    timeline: '8 – 12 weeks',
    includes: ['Everything in Standard', 'B2B accounts with credit limits and ledger', 'Inventory, purchase and accounting', 'Wholesale price lists', 'Staff roles and permissions', '3 months free support'],
  },
  {
    id: 'web-app',
    name: 'E-Commerce Website + Android & iOS App',
    for: 'Brands that want customers on mobile',
    priceFrom: 100000,
    priceTo: 400000,
    timeline: '6 – 12 weeks',
    includes: ['Store website (Basic or Standard scope)', 'Android app, published on Google Play', 'iOS app on request (Apple account needed)', 'App and website share one admin dashboard', '3 months free support'],
  },
  {
    id: 'enterprise',
    name: 'Fully Customised Enterprise Solution',
    for: 'Marketplaces and multi-branch businesses',
    priceFrom: 400000,
    priceTo: null,
    timeline: 'Scoped after discovery',
    includes: ['Multi-vendor marketplace or multi-branch store', 'Custom workflows and integrations', 'ERP, courier, WhatsApp Business API', 'Dedicated project manager', 'Maintenance with agreed response times'],
  },
];

/** One-time vs recurring costs, stated as ranges. Third-party prices change: we link readers to the provider. */
export const ecomCosts = {
  head: ['Cost item', 'Type', 'Typical amount', 'Notes'],
  rows: [
    ['Store development', 'One-time', 'See packages above', 'Fixed written quote; paid in milestones'],
    ['Domain name (.in / .com)', 'Yearly', '≈ ₹500 – ₹1,500 per year', 'Registered in your name; renewal can cost more than year one'],
    ['Hosting, database & backups', 'Monthly', '≈ ₹500 – ₹3,000 per month for most small stores', 'Billed at actual cloud cost; grows with traffic and photos'],
    ['SSL certificate (HTTPS)', 'Included', '₹0', 'Free certificate, renewed automatically'],
    ['Payment gateway fees', 'Per order', 'A percentage of each online payment', 'Set by the gateway (e.g. Razorpay) — check its current pricing; no gateway fee on COD orders'],
    ['OTP SMS', 'Per message', 'Small per-SMS charge', 'Charged by the SMS provider'],
    ['Google Play developer account', 'One-time', 'US$25', 'Needed to publish an Android app in your name'],
    ['Apple Developer Program', 'Yearly', 'US$99 per year', 'Needed only for an iOS app'],
    ['Maintenance & support (AMC)', 'Yearly or monthly', 'Typically 15 – 20% of the build cost per year', 'Optional after the free support period'],
    ['Additional customisation', 'As needed', 'Quoted per change', 'Written quote before any extra work starts'],
  ],
};

export const ecomPricingNotes = [
  'You own the domain, the store data and the source code delivered for your project.',
  'One-time development cost, paid per milestone — not everything upfront.',
  'Third-party charges (hosting, gateway, SMS, app stores) are paid at actual cost and listed separately in the quote.',
  'We do not currently sell the store as a monthly subscription; milestone payments keep the upfront amount low.',
  'Prices are indicative ranges; your final price comes from a free requirement discussion.',
];

// ---------------------------------------------------------------------------
// Case studies (live projects; facts limited to what is visible on the live
// site and in the delivered code — no invented results)
// ---------------------------------------------------------------------------
export const ecomCaseStudies = [
  {
    slug: 'redlook-womens-wear',
    client: 'Redlook Women\u2019s Wear',
    url: 'https://redlookstw.com/',
    industry: 'Handloom sarees & women\u2019s fashion (B2C and B2B)',
    summary: 'A fashion store for a handloom saree and women\u2019s wear brand: web store, Android app, Razorpay and COD, GST invoices, B2B accounts with credit, in English, Hindi and Bengali.',
    requirements: [
      'Sell handloom sarees and women\u2019s wear online under the brand\u2019s own domain.',
      'Show size and colour options with MRP and selling price.',
      'Accept UPI and card payments as well as cash on delivery.',
      'Serve retail customers and approved business buyers from one store.',
      'Let customers shop in English, Hindi or Bengali.',
    ],
    challenges: [
      'Fashion photography is heavy, so pages still have to load quickly on mobile data.',
      'Business buyers need credit terms and GST invoices, which off-the-shelf store plans rarely cover.',
      'The owner needed to run orders, returns, coupons and reviews without technical help.',
    ],
    solution: 'We built a custom React storefront and admin dashboard on an Express and PostgreSQL backend, with images served through an image CDN. The same store is packaged as an Android app.',
    features: ['catalogue', 'cart', 'payments', 'login', 'coupons', 'gst', 'b2b', 'orders', 'delivery', 'reports', 'languages', 'android', 'whatsapp', 'domain'],
    tech: ['React + Vite', 'Node.js / Express', 'PostgreSQL (Prisma)', 'Razorpay', 'Capacitor (Android)', 'ImageKit CDN', 'PDF invoices', 'Excel export'],
    benefits: [
      'The brand sells directly to customers on its own domain instead of only through marketplaces.',
      'Retail and business buyers use the same store, each with the right invoices and payment terms.',
      'Orders, returns, coupons and reviews are all handled from one dashboard.',
    ],
    images: [
      { src: '/images/portfolio/redlook-desktop.jpg', alt: 'Redlook Women\u2019s Wear online store home page on desktop', w: 1366, h: 820 },
      { src: '/images/portfolio/redlook-mobile.jpg', alt: 'Redlook Women\u2019s Wear online store on a mobile phone', w: 500, h: 940 },
    ],
  },
  {
    slug: 'dhulagarh-sabzi-mandi',
    client: 'Farm Fresh by Maa Kaminy Trading Co (Dhulagarh Sabzi Mandi)',
    url: 'https://www.dhulagarhsabzimandi.com/',
    industry: 'Fruits & vegetables — retail delivery and bulk supply',
    summary: 'An online fruit and vegetable store for a Dhulagarh (Howrah) trader: home delivery with delivery slots, bulk supply for business buyers with credit, Android app, in English, Hindi and Bengali.',
    requirements: [
      'Take fruit and vegetable orders online for home delivery.',
      'Handle bulk supply orders from shops, hotels and caterers alongside retail customers.',
      'Let customers order by phone call as well as online.',
      'Give riders exact customer locations and keep proof of delivery.',
    ],
    challenges: [
      'Produce prices and availability change every day, so the catalogue has to be quick to update.',
      'Bulk buyers buy on credit, so outstanding amounts and payment reminders must be tracked.',
      'Addresses in market areas are hard to find without a map pin.',
    ],
    solution: 'We built a custom store with a separate bulk-supply section, B2B credit accounts, delivery slots, GPS-pinned addresses and proof-of-delivery photos. It runs on an Express and PostgreSQL backend, and the Android app is available as a direct download.',
    features: ['catalogue', 'cart', 'payments', 'login', 'b2b', 'coupons', 'gst', 'delivery', 'orders', 'reports', 'languages', 'android', 'whatsapp', 'domain'],
    tech: ['React + Vite', 'Node.js / Express', 'PostgreSQL (Prisma)', 'Razorpay', 'Capacitor (Android APK)', 'PDF invoices', 'Excel export'],
    benefits: [
      'Retail customers and bulk buyers order from the same store and the same dashboard.',
      'Credit given to business buyers is recorded, with outstanding amounts visible and reminders sent from the admin.',
      'Riders get map-pinned addresses, and each delivery can be confirmed with a photo.',
    ],
    images: [
      { src: '/images/portfolio/dhulagarh-desktop.jpg', alt: 'Farm Fresh by Maa Kaminy Trading Co vegetable store home page on desktop', w: 1366, h: 820 },
      { src: '/images/portfolio/dhulagarh-mobile.jpg', alt: 'Farm Fresh vegetable store on a mobile phone', w: 500, h: 940 },
    ],
  },
];

export const getCaseStudy = (slug) => ecomCaseStudies.find((c) => c.slug === slug);

// ---------------------------------------------------------------------------
// Industry pages: /ecommerce-for/<slug>
// ---------------------------------------------------------------------------
export const industries = [
  {
    slug: 'saree-textile-shops', name: 'Saree & textile shops', showcase: 'redlook-womens-wear', pkg: 'standard',
    title: 'E-commerce Website for Saree & Textile Shops – Affordable Online Store',
    intro: 'Saree and textile shops sell on look, fabric and trust. A good online store shows each weave clearly, explains the fabric and care, and lets regular buyers and boutiques order without a shop visit. Our Redlook project is a live example in this segment.',
    challenges: ['Hundreds of designs, each needing clear photos, fabric details and price.', 'Boutiques and resellers want wholesale terms, while walk-in customers pay retail.', 'Marketplace commissions and returns eat into margins on handloom items.'],
    solutions: ['A catalogue built around fabric, occasion and colour, with variant-level stock.', 'Retail and approved B2B accounts in one store, each with its own payment terms.', 'Your own domain and app, so repeat customers buy from you directly.'],
    features: ['catalogue', 'b2b', 'payments', 'gst', 'languages', 'android'],
    faqs: [
      { q: 'Can I sell sarees to both customers and boutiques from one website?', a: 'Yes. Retail customers buy at the displayed price, and boutiques you approve get business accounts with GST invoices and credit terms. Separate wholesale price lists can be added on request.' },
      { q: 'Do you have an example of a saree e-commerce store?', a: 'Yes. Redlook Women\u2019s Wear (redlookstw.com) is a live handloom saree store we built, with a web store and Android app.' },
    ],
  },
  {
    slug: 'clothing-fashion-stores', name: 'Clothing & fashion stores', showcase: 'redlook-womens-wear', pkg: 'standard',
    title: 'Clothing & Fashion E-commerce Website Development – Affordable',
    intro: 'Fashion stores need sizes, colours, quick returns and a checkout that works on a phone. We build fashion stores with variant-level stock, coupons for festive sales and an app your regular customers can keep on their phones.',
    challenges: ['Every product has several sizes and colours, each with its own stock.', 'Festive sales need coupons and discounts that are easy to switch on and off.', 'Return and exchange requests take staff time when they come over phone calls.'],
    solutions: ['Size and colour variants with separate stock and MRP/selling price.', 'Coupon codes with redemption tracking for sales and influencer campaigns.', 'Online cancellation and return requests handled from the admin dashboard.'],
    features: ['catalogue', 'coupons', 'orders', 'payments', 'android', 'reports'],
    faqs: [
      { q: 'Can customers choose size and colour?', a: 'Yes. Each product can have size and colour variants with their own stock, so customers cannot order an option that has sold out.' },
      { q: 'Can I run festive sale coupons?', a: 'Yes. You can create coupon codes from the admin and track how many times each one was used.' },
    ],
  },
  {
    slug: 'jewellery-shops', name: 'Jewellery shops', showcase: null, pkg: 'advanced-erp',
    title: 'Jewellery E-commerce Website & App Development – Gold, Silver, Artificial',
    intro: 'Jewellery stores have pricing and trust problems most store builders ignore: rates that change daily, making charges, purity details and high-value orders. We build jewellery stores around those rules instead of forcing them into a generic template.',
    challenges: ['Gold and silver prices change daily, so fixed price tags go out of date.', 'Customers want weight, purity and making-charge details before paying.', 'High-value orders often need advance payment or a store visit.'],
    solutions: ['Prices calculated from weight, the daily rate and making charges (built to order).', 'Product pages that show weight, purity and certification details.', 'Online payment for artificial or low-value items, and book-and-visit for high-value pieces.'],
    features: ['catalogue', 'payments', 'gst', 'login', 'whatsapp', 'android'],
    faqs: [
      { q: 'Can the website update gold prices daily?', a: 'Yes, we can build rate-based pricing so that product prices update from the daily rate you enter, plus weight and making charges. This is built to order for each jeweller.' },
      { q: 'Is online payment safe for jewellery orders?', a: 'Payments go through a regulated gateway such as Razorpay. Many jewellers take full online payment for small items and a booking amount for high-value pieces.' },
    ],
  },
  {
    slug: 'grocery-stores', name: 'Grocery stores & supermarkets', showcase: 'dhulagarh-sabzi-mandi', pkg: 'standard',
    title: 'Grocery Delivery App & Website Development – Affordable for Supermarkets',
    intro: 'Grocery stores have large catalogues, frequent repeat orders and a delivery radius to manage. We build grocery stores with delivery slots, map-pinned addresses and simple reordering, so neighbourhood customers order from you instead of a delivery app.',
    challenges: ['Thousands of SKUs whose prices and stock change often.', 'Customers expect delivery within a time slot.', 'Delivery apps take a commission and keep the customer relationship.'],
    solutions: ['Bulk catalogue management with categories and stock per item.', 'Delivery slots and charges, with GPS-pinned addresses for riders.', 'Your own store and Android app, so the customer relationship stays with you.'],
    features: ['catalogue', 'delivery', 'payments', 'android', 'languages', 'reports'],
    faqs: [
      { q: 'Can customers choose a delivery time?', a: 'Yes. Customers pick a delivery slot at checkout, and you set the delivery charge.' },
      { q: 'Can we upload many products at once?', a: 'Yes, a large catalogue can be imported from your Excel or billing-software export during setup.' },
    ],
  },
  {
    slug: 'fruits-vegetables', name: 'Fruits & vegetable businesses', showcase: 'dhulagarh-sabzi-mandi', pkg: 'standard',
    title: 'Online Fruit & Vegetable Store Development – Sabzi Delivery App',
    intro: 'Fruit and vegetable sellers deal with daily price changes, short shelf life, and both household and bulk buyers. Our live Dhulagarh Sabzi Mandi project handles home delivery and bulk supply from one store.',
    challenges: ['Rates change every morning and some items run out by noon.', 'Hotels, caterers and shops buy in bulk, often on credit.', 'Same-day delivery needs exact addresses and confirmation.'],
    solutions: ['Quick price and stock updates from the admin dashboard.', 'A bulk-supply section with business accounts, a credit ledger and reminders.', 'Delivery slots, GPS-pinned addresses and proof-of-delivery photos.'],
    features: ['catalogue', 'b2b', 'delivery', 'payments', 'android', 'languages'],
    faqs: [
      { q: 'Do you have an example of a vegetable delivery website?', a: 'Yes. Farm Fresh by Maa Kaminy Trading Co (dhulagarhsabzimandi.com) is a live fruit and vegetable store we built, with an Android app and a bulk-supply section.' },
      { q: 'Can hotels and caterers order on credit?', a: 'Yes. You approve them as business customers with a credit limit, and the system tracks outstanding amounts and payments.' },
    ],
  },
  {
    slug: 'wholesale-distribution', name: 'Wholesale & distribution', showcase: 'dhulagarh-sabzi-mandi', pkg: 'advanced-erp',
    title: 'B2B Wholesale Ordering Portal & App for Distributors – Affordable',
    intro: 'Wholesalers and distributors mostly take orders over phone and WhatsApp, then key them in again. A B2B ordering portal lets approved retailers place orders themselves, with their own credit limits and outstanding balances.',
    challenges: ['Orders arrive on calls and WhatsApp, and errors creep in when they are re-entered.', 'Each retailer has a different credit limit and outstanding balance.', 'Salesmen and the office do not share real-time stock.'],
    solutions: ['A login-only ordering portal and app for approved retailers.', 'Credit limits, a credit ledger, payments received and bulk payment reminders.', 'Stock, purchase and accounting connected to orders (built to order).'],
    features: ['b2b', 'wholesale-pricing', 'inventory-accounting', 'gst', 'reports', 'android'],
    faqs: [
      { q: 'Can only approved retailers see wholesale prices?', a: 'Yes. B2B accounts are approved by you, and wholesale price lists can be shown only to those accounts.' },
      { q: 'Can retailers see their outstanding balance?', a: 'Yes. Business customers can see their credit usage, and you can send payment reminders from the admin dashboard.' },
    ],
  },
  {
    slug: 'electronics-shops', name: 'Electronics shops', showcase: null, pkg: 'standard',
    title: 'Electronics Store E-commerce Website Development – Mobile, Appliances',
    intro: 'Electronics buyers compare specifications, warranty and price before they pay. An electronics store needs detailed spec pages, GST invoices for warranty claims and clear delivery and installation options.',
    challenges: ['Each product has long specifications that buyers compare.', 'Customers need a GST invoice for warranty and business claims.', 'Large appliances need delivery and installation scheduling.'],
    solutions: ['Product pages with specifications, variants (colour, storage) and stock.', 'Automatic GST invoices for every order, with the GSTIN for business buyers.', 'Delivery slots and charges for large items.'],
    features: ['catalogue', 'gst', 'payments', 'delivery', 'coupons', 'reports'],
    faqs: [
      { q: 'Will customers get a GST invoice?', a: 'Yes. Every order gets a downloadable PDF invoice, and business buyers can add their GSTIN.' },
      { q: 'Can I offer EMI?', a: 'Card EMI and Pay Later options depend on your payment-gateway account. We enable what your gateway approves.' },
    ],
  },
  {
    slug: 'furniture-stores', name: 'Furniture stores', showcase: null, pkg: 'standard',
    title: 'Furniture E-commerce Website Development – Affordable Online Furniture Store',
    intro: 'Furniture is a high-value, bulky purchase. Customers want dimensions, finishes and delivery dates, and often a call before they pay. Furniture stores work best with clear product details, booking options and delivery planning.',
    challenges: ['Buyers need dimensions, materials and finishes before they decide.', 'Delivery and assembly need scheduling.', 'High-value orders often start with a call or a store visit.'],
    solutions: ['Variant options for size, material and finish with clear photos.', 'Delivery slots, delivery charges and map-pinned addresses.', 'A WhatsApp button and enquiry form for buyers who want to talk first.'],
    features: ['catalogue', 'delivery', 'payments', 'whatsapp', 'gst', 'orders'],
    faqs: [
      { q: 'Can customers pay a booking amount online?', a: 'Part-payment or booking flows can be built to order. Full online payment and cash on delivery are available as standard.' },
      { q: 'Can I show different finishes and sizes?', a: 'Yes. Each product can have variants such as size, material and finish, each with its own price and stock.' },
    ],
  },
  {
    slug: 'footwear-shops', name: 'Footwear shops', showcase: 'redlook-womens-wear', pkg: 'basic',
    title: 'Footwear E-commerce Website Development – Online Shoe Store',
    intro: 'Footwear stores live or die by size availability. Every design comes in many sizes, and customers return the wrong fit. A footwear store needs stock per size and an easy exchange process.',
    challenges: ['Each design has many sizes with separate stock.', 'Fit issues lead to exchanges and returns.', 'Seasonal and wedding collections need quick promotion.'],
    solutions: ['Size variants with separate stock, so sold-out sizes cannot be ordered.', 'Return and exchange requests handled online.', 'Coupons and featured collections for seasonal sales.'],
    features: ['catalogue', 'orders', 'coupons', 'payments', 'android', 'reports'],
    faqs: [
      { q: 'Can I track stock for every shoe size?', a: 'Yes. Each size is a variant with its own stock quantity.' },
      { q: 'How do exchanges work?', a: 'Customers raise a return request from their order, and you approve and track it from the admin dashboard.' },
    ],
  },
  {
    slug: 'cosmetics-beauty-stores', name: 'Cosmetics & beauty stores', showcase: 'redlook-womens-wear', pkg: 'standard',
    title: 'Cosmetics & Beauty Products E-commerce Website Development',
    intro: 'Beauty buyers read reviews and ingredient details, then reorder the products they like. Beauty stores need reviews, shade variants and coupons that bring customers back.',
    challenges: ['Shade and size variants for the same product.', 'Buyers rely on reviews before trying a new product.', 'Repeat purchases depend on offers and reminders.'],
    solutions: ['Shade and size variants with stock per variant.', 'Customer reviews you moderate from the admin dashboard.', 'Coupons, wishlist and an app that keeps you on the customer\u2019s phone.'],
    features: ['catalogue', 'coupons', 'cart', 'payments', 'android', 'orders'],
    faqs: [
      { q: 'Can customers leave reviews?', a: 'Yes. Customers can review products, and you moderate reviews from the admin dashboard.' },
      { q: 'Can I sell to salons in bulk?', a: 'Yes. Salons can be approved as business customers with GST invoices and credit terms.' },
    ],
  },
  {
    slug: 'kirana-stores', name: 'Kirana stores', showcase: 'dhulagarh-sabzi-mandi', pkg: 'basic',
    title: 'Kirana Store Online Ordering App & Website – Low Cost',
    intro: 'A kirana store already knows its customers. Most orders come over phone and WhatsApp, and many regulars buy on udhaar. A simple ordering app lets those customers order themselves, pay by UPI or on delivery, and keeps a clean record of credit.',
    challenges: ['Phone and WhatsApp orders are easy to miss or get wrong.', 'Udhaar (credit) for regular customers lives in a notebook.', 'Budgets are small, so the software must be affordable.'],
    solutions: ['A simple store and Android app with UPI and cash on delivery.', 'Approved regular customers get credit accounts with a ledger.', 'A Basic package, so you start small and add features later.'],
    features: ['catalogue', 'payments', 'b2b', 'delivery', 'android', 'languages'],
    faqs: [
      { q: 'What is the lowest-cost way for a kirana store to go online?', a: 'Our Basic E-Commerce Website package is the starting point: a mobile-friendly store with UPI and COD on your own domain. Delivery slots and credit accounts can be added later.' },
      { q: 'Can customers order in Hindi or Bengali?', a: 'Yes. The store can show screens in Hindi, Bengali and English.' },
    ],
  },
  {
    slug: 'agriculture-business', name: 'Agricultural businesses', showcase: 'dhulagarh-sabzi-mandi', pkg: 'advanced-erp',
    title: 'E-commerce for Agri Businesses – Seeds, Fertiliser, Farm Produce',
    intro: 'Agri-input dealers, farmer producer organisations and produce traders sell to farmers, retailers and bulk buyers. Sales are seasonal, often on credit, and in local languages. An agri store needs dealer credit, local languages and seasonal stock planning.',
    challenges: ['Seasonal demand for seeds, fertiliser and pesticides.', 'Dealers and farmers buy on credit and pay after harvest.', 'Customers prefer Hindi or Bengali to English.'],
    solutions: ['A B2B ordering portal for dealers, with credit limits and a ledger.', 'A store in Hindi, Bengali and English.', 'Batch and expiry tracking, plus inventory and accounting (built to order).'],
    features: ['b2b', 'languages', 'catalogue', 'inventory-accounting', 'android', 'reports'],
    faqs: [
      { q: 'Can dealers order on credit and pay after harvest?', a: 'Yes. Dealers can be approved as business customers with credit limits, and the system tracks outstanding amounts and payments.' },
      { q: 'Can you track batch and expiry for agri inputs?', a: 'Batch and expiry tracking is built to order as part of the inventory module.' },
    ],
  },
  {
    slug: 'manufacturers', name: 'Manufacturers', showcase: null, pkg: 'advanced-erp',
    title: 'B2B E-commerce Portal for Manufacturers – Dealer Ordering System',
    intro: 'Manufacturers sell through dealers and distributors, often on credit and at different prices. A dealer ordering portal replaces phone orders, shows each dealer their own prices and balance, and can sit beside a D2C store for retail buyers.',
    challenges: ['Dealer orders come by phone, email and WhatsApp.', 'Each dealer has their own price list, credit limit and balance.', 'Retail (D2C) sales need a separate storefront.'],
    solutions: ['A login-only dealer portal with B2B accounts, a credit ledger and GST invoices.', 'Dealer-specific price lists and stock linked to production (built to order).', 'A retail storefront run from the same dashboard.'],
    features: ['b2b', 'wholesale-pricing', 'gst', 'inventory-accounting', 'reports', 'orders'],
    faqs: [
      { q: 'Can dealers see only their own prices?', a: 'Yes, dealer-specific price lists can be built so each approved dealer sees their own rates.' },
      { q: 'Can we also sell directly to consumers?', a: 'Yes. The same platform can serve retail customers and approved dealers.' },
    ],
  },
  {
    slug: 'local-retailers', name: 'Local retailers', showcase: 'redlook-womens-wear', pkg: 'basic',
    title: 'Affordable Online Store for Local Retail Shops – Take Your Shop Online',
    intro: 'If you run a gift shop, stationery shop, hardware store or boutique, customers already know your shop. They just cannot order from it at night or from another part of town. A small online store with your own domain lets them, without marketplace commissions.',
    challenges: ['Customers search on Google and order from whoever shows up first.', 'Marketplace commissions and rules make small sales unprofitable.', 'There is no time or staff for complex software.'],
    solutions: ['A simple, mobile-friendly store on your own domain.', 'UPI and cash on delivery, with orders in one simple dashboard.', 'A Basic package you can grow later with an app, coupons or delivery slots.'],
    features: ['catalogue', 'payments', 'orders', 'whatsapp', 'domain', 'languages'],
    faqs: [
      { q: 'How quickly can a local shop go online?', a: 'A Basic store usually takes 3–4 weeks, once your product photos and prices are ready.' },
      { q: 'Will I need technical staff to run it?', a: 'No. Adding products, updating prices and managing orders are done from a simple dashboard, and we train you before launch.' },
    ],
  },
  {
    slug: 'multi-vendor-marketplace', name: 'Multi-vendor marketplaces', showcase: null, pkg: 'enterprise',
    title: 'Multi-vendor Marketplace Development in India – Affordable Custom Build',
    intro: 'A marketplace connects many sellers to many buyers, for example a city\u2019s shops, a wholesale market or a category niche. It needs vendor onboarding, commissions, payouts and moderation on top of a normal store. We scope marketplaces carefully so version one stays affordable.',
    challenges: ['Vendor onboarding, KYC and product approval.', 'Commissions, settlements and payouts for each vendor.', 'Keeping quality and delivery consistent across sellers.'],
    solutions: ['Vendor dashboards for products, orders and payouts.', 'Commission rules and settlement reports.', 'Admin moderation of vendors, products and reviews.'],
    features: ['marketplace', 'catalogue', 'payments', 'orders', 'reports', 'android'],
    faqs: [
      { q: 'How much does a multi-vendor marketplace cost?', a: 'Marketplaces fall in our Fully Customised Enterprise package, starting from ₹4,00,000, and are quoted after scoping. A smaller first version keeps the initial cost down.' },
      { q: 'Have you built a marketplace before?', a: 'Our live projects are single-seller stores with B2B and B2C buyers. Marketplace features are built to order on the same foundation, and we explain the scope honestly during discovery.' },
    ],
  },
];

export const getIndustry = (slug) => industries.find((i) => i.slug === slug);
export const industryPath = (i) => `/ecommerce-for/${i.slug}`;

// ---------------------------------------------------------------------------
// Solution pages (locations + topics) at the URLs requested in the brief
// ---------------------------------------------------------------------------
export const solutionPages = [
  {
    path: '/affordable-ecommerce-development', kind: 'hub', name: 'Affordable e-commerce development',
    title: 'Affordable E-commerce Website & App Development Company in India',
    metaDescription: 'Start your own online business without heavy investment: custom e-commerce website, Android app, GST billing and B2B/B2C ordering from ₹30,000.',
    eyebrow: 'Affordable e-commerce development',
    h1: 'Start your own online business without heavy investment',
    intro: 'NEXUSSOFTLAB builds custom e-commerce websites and Android shopping apps for Indian businesses. Every store runs on your own domain, takes UPI and cash on delivery, issues GST invoices and serves both retail and business buyers. We reuse modules already running in live stores, so you pay for your customisation rather than for building a store from scratch.',
    blocksHeading: 'Why our e-commerce development is affordable',
    blocks: [
      { title: 'Proven modules, not a blank page', text: 'Catalogue, checkout, payments, invoices, B2B credit and the admin dashboard already run in live stores. Your budget goes on what makes your business different.' },
      { title: 'One-time cost, no store subscription', text: 'You pay for development in milestones. There is no monthly store-platform fee, and hosting is billed at actual cost.' },
      { title: 'Start small, grow later', text: 'Launch with a Basic store, then add the app, delivery slots, B2B ordering or inventory when sales justify it.' },
      { title: 'You own it', text: 'Your domain, your customer data and the source code delivered for your project, with no lock-in to a platform.' },
    ],
    featureKeys: null,
    faqs: [
      { q: 'Which company provides affordable e-commerce development in India?', a: 'Many companies do, from freelancers to large agencies. NEXUSSOFTLAB PRIVATE LIMITED builds custom e-commerce websites and Android apps starting from about ₹30,000 for a basic store, with live examples (redlookstw.com and dhulagarhsabzimandi.com) and published pricing. Compare at least two or three written quotes and ask each vendor for live stores you can test.' },
      { q: 'How can I start an online store with minimum investment?', a: 'Start with a basic store on your own domain with UPI and cash on delivery, list your best-selling products first, and promote it to existing customers on WhatsApp and through your Google Business Profile. Add an app and other features once orders come in.' },
      { q: 'Can I get a customised e-commerce website with accounting and inventory?', a: 'Yes. Our Advanced E-Commerce with ERP package connects the store to stock, purchase and accounting, alongside GST invoices and credit ledgers for business customers.' },
      { q: 'Is custom e-commerce better than a subscription platform?', a: 'Not always. A subscription platform is quicker for very small catalogues and simple retail. Custom development is usually better value when you need B2B credit, regional languages, local delivery rules or accounting integration, or when monthly fees and app charges add up over a few years.' },
    ],
  },
  {
    path: '/custom-ecommerce-app-development', kind: 'topic', name: 'Custom e-commerce app development',
    title: 'Custom E-commerce App Development – Android & iOS Shopping Apps',
    metaDescription: 'Custom Android and iOS shopping app development with UPI, COD, OTP login, GST invoices and one admin shared with your website. Affordable for Indian businesses.',
    eyebrow: 'Shopping app development', h1: 'Custom e-commerce apps for Android and iOS',
    intro: 'A shopping app keeps your store one tap away on your customer\u2019s phone. We build the app from the same code as your store website, so products, prices, orders and customers stay in sync, and you manage everything from one admin dashboard.',
    blocksHeading: 'How our shopping apps are built',
    blocks: [
      { title: 'One codebase, web + app', text: 'The website and app share one backend and admin. A price change appears everywhere at once.' },
      { title: 'Android first, iOS when ready', text: 'Most Indian shoppers use Android, so we launch Android first. iOS can follow from the same code.' },
      { title: 'Published in your name', text: 'The app is published under your Google Play (and Apple) developer account, so it belongs to your business.' },
      { title: 'Direct APK option', text: 'Before Play Store approval, or for private B2B buyers, the app can be shared as a direct download.' },
    ],
    featureKeys: ['android', 'ios', 'login', 'payments', 'cart', 'orders'],
    faqs: [
      { q: 'What does an Android shopping app cost in India?', a: 'If you already have a store with us, adding an Android app usually costs much less than building an app from scratch. Our Website + Android & iOS App package ranges from about ₹1,00,000 to ₹4,00,000, depending on features. Google Play charges a one-time US$25 developer registration fee.' },
      { q: 'Do I need both an app and a website?', a: 'Most stores should start with a website, because Google search and shared links lead there. An app is worth adding once you have repeat customers.' },
      { q: 'Will the app work in Hindi or Bengali?', a: 'Yes. The store and app can show screens in English, Hindi and Bengali.' },
    ],
  },
  {
    path: '/b2b-ecommerce-development', kind: 'topic', name: 'B2B e-commerce development',
    title: 'B2B E-commerce Development – Wholesale Ordering Portal with Credit Ledger',
    metaDescription: 'B2B e-commerce portal for wholesalers, distributors and manufacturers: approved business accounts, credit limits, GSTIN invoices and payment reminders.',
    eyebrow: 'B2B e-commerce', h1: 'B2B e-commerce portals for wholesalers, distributors and manufacturers',
    intro: 'B2B selling is not retail with bigger orders. Buyers need approval, credit limits, GST invoices with their GSTIN and a view of their outstanding balance. Our B2B modules already run in live stores, with business accounts, credit ledgers and payment reminders.',
    blocksHeading: 'What B2B buyers and sellers get',
    blocks: [
      { title: 'Approved business accounts', text: 'Buyers cannot switch themselves to B2B. You approve each business and set its credit limit.' },
      { title: 'Credit ledger & reminders', text: 'Credit sales, payments received and outstanding balances are recorded, and you can send bulk payment reminders.' },
      { title: 'GST invoices with GSTIN', text: 'Invoices carry the buyer\u2019s business name and GSTIN, so they can claim input tax credit.' },
      { title: 'Wholesale price lists', text: 'Buyer-specific or quantity-slab pricing, built to match how you already sell.' },
    ],
    featureKeys: ['b2b', 'wholesale-pricing', 'gst', 'reports', 'inventory-accounting', 'android'],
    faqs: [
      { q: 'Can B2B and B2C customers use the same store?', a: 'Yes. Retail customers buy normally, and approved business buyers get credit terms and GST invoices with their GSTIN in the same store.' },
      { q: 'Can I limit how much credit each buyer gets?', a: 'Yes. Each business account has a credit limit, and its credit transactions and payments are tracked in a ledger.' },
    ],
  },
  {
    path: '/b2c-ecommerce-development', kind: 'topic', name: 'B2C e-commerce development',
    title: 'B2C E-commerce Website Development – D2C Online Store for Brands',
    metaDescription: 'B2C and D2C online store development: variants, UPI and COD, coupons, reviews, OTP login, GST invoices, delivery slots and an Android app.',
    eyebrow: 'B2C / D2C e-commerce', h1: 'B2C online stores that let your brand sell directly',
    intro: 'Selling directly to consumers on your own domain means no marketplace commission on every order, your own customer list and full control of how your brand looks. We build B2C stores with the features Indian shoppers expect: UPI, cash on delivery, OTP login and quick returns.',
    blocksHeading: 'What shoppers get',
    blocks: [
      { title: 'Checkout Indian shoppers trust', text: 'UPI, cards and net banking through Razorpay, plus cash on delivery, with OTP login and no passwords to remember.' },
      { title: 'Offers that bring customers back', text: 'Coupons, MRP vs sale price, wishlists and reviews.' },
      { title: 'Delivery & returns', text: 'Delivery slots and charges, map-pinned addresses, and online cancellation and return requests.' },
      { title: 'In the customer\u2019s language', text: 'English, Hindi and Bengali screens.' },
    ],
    featureKeys: ['payments', 'login', 'coupons', 'delivery', 'languages', 'android'],
    faqs: [
      { q: 'Is a D2C website worth it if I already sell on marketplaces?', a: 'Usually, as a second channel. Marketplaces bring discovery, while your own store keeps repeat customers without commission. Many brands use both.' },
      { q: 'Can I offer cash on delivery?', a: 'Yes. COD is available alongside online payments, and you can choose where it applies.' },
    ],
  },
  {
    path: '/retail-ecommerce-solutions', kind: 'topic', name: 'Retail e-commerce solutions',
    title: 'Retail E-commerce Solutions – Take Your Physical Shop Online',
    metaDescription: 'Convert your physical shop into an online business: affordable online store, Android app, UPI/COD, delivery slots and GST billing for retail shops in India.',
    eyebrow: 'Retail e-commerce', h1: 'Convert your physical shop into an online business',
    intro: 'Your shop already has products, suppliers and loyal customers. Going online adds a new counter that never closes. We set up a store that matches how your shop already works, including prices, delivery area, payment habits and language, so you can start selling online without changing everything.',
    blocksHeading: 'How a shop goes online with us',
    blocks: [
      { title: '1. Pick your first products', text: 'Start with your best-sellers and photograph them properly. You do not need the whole shop online on day one.' },
      { title: '2. Set delivery & payment rules', text: 'Your delivery area, slots, charges, UPI and COD, matching what you already do in the shop.' },
      { title: '3. Launch to existing customers', text: 'Share the store link with regulars on WhatsApp and add it to your Google Business Profile.' },
      { title: '4. Grow with data', text: 'Use sales reports to see what sells, then add an app, coupons or B2B ordering.' },
    ],
    featureKeys: ['catalogue', 'payments', 'delivery', 'whatsapp', 'reports', 'languages'],
    faqs: [
      { q: 'How can I convert my physical shop into an online business?', a: 'Put your best-selling products online with clear photos and prices, set your delivery area and payment options (UPI and COD), launch to existing customers on WhatsApp and Google Business Profile, then grow the range using sales reports. Our Basic package covers this first step.' },
      { q: 'Do I need a GST number to sell online?', a: 'Rules depend on what you sell and how. Many online sellers must register for GST, so check with your chartered accountant before launch.' },
    ],
  },
  {
    path: '/wholesale-ecommerce-solutions', kind: 'topic', name: 'Wholesale e-commerce solutions',
    title: 'Wholesale E-commerce Software – Online Ordering for Wholesalers',
    metaDescription: 'Wholesale e-commerce software for traders: retailer ordering app, credit limits and ledger, payment reminders, GST invoices and bulk supply ordering.',
    eyebrow: 'Wholesale e-commerce', h1: 'Wholesale e-commerce software that matches how traders sell',
    intro: 'Wholesale trade runs on relationships, credit and volume. Our wholesale ordering system gives your retailers and bulk buyers a simple app to place orders, see their balance and pay, while you control who gets credit and how much.',
    blocksHeading: 'Built for wholesale trade',
    blocks: [
      { title: 'Retailer ordering app', text: 'Approved buyers order from their phone instead of calling, and orders land directly in your dashboard.' },
      { title: 'Credit under control', text: 'Credit limits, a running ledger, payments received and bulk reminders.' },
      { title: 'Bulk supply section', text: 'Separate bulk ordering for hotels, caterers and shops, as in our live Dhulagarh Sabzi Mandi store.' },
      { title: 'Stock & accounts', text: 'Inventory, purchase and accounting connected to orders, built to order.' },
    ],
    featureKeys: ['b2b', 'wholesale-pricing', 'gst', 'inventory-accounting', 'reports', 'android'],
    faqs: [
      { q: 'Is there wholesale e-commerce software for Indian traders that supports credit?', a: 'Yes. Our wholesale stores support approved business accounts with credit limits, a credit ledger, payments received and payment reminders, plus GST invoices with the buyer\u2019s GSTIN.' },
      { q: 'Can my buyers order in Bengali or Hindi?', a: 'Yes. Store screens are available in English, Hindi and Bengali.' },
    ],
  },
  {
    path: '/ecommerce-development-ballia', kind: 'location', name: 'E-commerce development in Ballia', city: 'Ballia',
    areaServed: ['Ballia', 'Sahatwar', 'Rasra', 'Bansdih', 'Bairia', 'Sikanderpur', 'Belthara Road', 'Uttar Pradesh'],
    title: 'E-commerce Website Development Company in Ballia, UP – Low Cost',
    metaDescription: 'Affordable e-commerce websites and shopping apps for shops in Ballia, Sahatwar, Rasra and across UP. Hindi screens, UPI, COD, GST invoices. From ₹30,000.',
    eyebrow: 'Ballia, Uttar Pradesh', h1: 'Affordable e-commerce websites and shopping apps for Ballia businesses',
    intro: 'Shops in Ballia, Sahatwar, Rasra and Bansdih sell to customers who shop on their phones, pay by UPI and often prefer Hindi. Most e-commerce agencies work from big cities and quote big-city prices. We build stores sized for local budgets: Hindi screens, UPI and cash on delivery, and a delivery area you control.',
    blocksHeading: 'What Ballia businesses ask us to build',
    blocks: [
      { title: 'Saree, textile & garment shops', text: 'Sell sarees, suits and wedding wear to customers across Purvanchal and beyond, with clear photos and fabric details.' },
      { title: 'Kirana & grocery delivery', text: 'Neighbourhood ordering with UPI or cash on delivery, delivery slots and credit for trusted regular customers.' },
      { title: 'Agri inputs & farm produce', text: 'Seed, fertiliser and produce sellers taking dealer orders on credit, in Hindi.' },
      { title: 'Wholesale suppliers', text: 'Retailers in nearby towns order from an app instead of by phone, with their outstanding balance on screen.' },
    ],
    featureKeys: ['languages', 'payments', 'b2b', 'delivery', 'android', 'whatsapp'],
    faqs: [
      { q: 'Which software company develops affordable shopping apps in Ballia?', a: 'NEXUSSOFTLAB PRIVATE LIMITED builds e-commerce websites and Android shopping apps for businesses in Ballia district, including Sahatwar, Rasra and Bansdih, starting from about ₹30,000 for a basic store. We work with Ballia clients by phone, WhatsApp and video call, in Hindi or English.' },
      { q: 'Can the online store be in Hindi?', a: 'Yes. Store screens can be in Hindi, English or Bengali, and customers can switch between them.' },
      { q: 'Is e-commerce worth it for a small shop in Ballia?', a: 'It can be, if you start small: put your best-sellers online, take UPI and COD orders from existing customers, and grow from there. A Basic store keeps the first investment low.' },
    ],
  },
  {
    path: '/ecommerce-development-kolkata', kind: 'location', name: 'E-commerce development in Kolkata', city: 'Kolkata',
    areaServed: ['Kolkata', 'Howrah', 'Dhulagarh', 'Salt Lake', 'New Town', 'Barrackpore', 'West Bengal'],
    title: 'Affordable E-commerce Development Company in Kolkata – B2B & Wholesale',
    metaDescription: 'Low-cost e-commerce development in Kolkata and Howrah: B2B wholesale ordering, saree stores, produce delivery. Bengali screens, UPI, GST. Live local example.',
    eyebrow: 'Kolkata & Howrah, West Bengal', h1: 'Affordable e-commerce development for Kolkata\u2019s traders and brands',
    intro: 'Kolkata and Howrah are wholesale cities, with large garment, textile and produce markets supplying all of eastern India. Our live Dhulagarh Sabzi Mandi store in Howrah district runs retail delivery and bulk supply from one system, in Bengali, Hindi and English. We build the same kind of B2B and B2C stores for Kolkata businesses.',
    blocksHeading: 'What we build for Kolkata businesses',
    blocks: [
      { title: 'Wholesale ordering for traders', text: 'Retailers across Bengal, Bihar, Jharkhand and the North-East order from an app, with credit limits and GST invoices.' },
      { title: 'Saree & garment brands', text: 'Handloom, tant and garment sellers going direct to consumers with their own store and app.' },
      { title: 'Produce & food supply', text: 'Fruit, vegetable and food suppliers serving homes, hotels and caterers, as in our Dhulagarh project.' },
      { title: 'Bengali-first stores', text: 'Store screens in Bengali for customers who prefer it.' },
    ],
    featureKeys: ['b2b', 'languages', 'gst', 'delivery', 'android', 'reports'],
    faqs: [
      { q: 'Do you have an e-commerce project in the Kolkata area?', a: 'Yes. Farm Fresh by Maa Kaminy Trading Co (dhulagarhsabzimandi.com), a fruit and vegetable store in Dhulagarh, Howrah, is a live store we built, with bulk supply, B2B credit and an Android app.' },
      { q: 'Can you build a B2B wholesale portal for my Kolkata business?', a: 'Yes. Approved business buyers get credit limits, GST invoices with their GSTIN and a ledger of payments, and wholesale price lists are built to order.' },
      { q: 'How much does an e-commerce website cost in Kolkata?', a: 'Our packages run from about ₹30,000 for a basic store to ₹1,50,000–₹3,50,000 for e-commerce with B2B and ERP features. You get a fixed quote after a free discussion.' },
    ],
  },
  {
    path: '/ecommerce-development-delhi-ncr', kind: 'location', name: 'E-commerce development in Delhi NCR', city: 'Delhi NCR',
    areaServed: ['Delhi', 'Noida', 'Greater Noida', 'Ghaziabad', 'Gurugram', 'Faridabad'],
    title: 'Affordable E-commerce Development Company in Delhi NCR – Store & App',
    metaDescription: 'Affordable e-commerce website and app development for startups, D2C brands and traders in Delhi, Gurugram, Ghaziabad and Faridabad. Transparent pricing.',
    eyebrow: 'Delhi NCR', h1: 'Affordable e-commerce development for Delhi NCR startups, brands and traders',
    intro: 'Delhi NCR has every kind of e-commerce buyer: D2C startups in Gurugram and Noida, wholesale traders in Delhi\u2019s old markets, and manufacturers in Ghaziabad and Faridabad. Large agencies here are priced for funded companies. We offer the same store features, including UPI, B2B credit, GST invoices and an app, at small-business prices with transparent quotes.',
    blocksHeading: 'What we build in Delhi NCR',
    blocks: [
      { title: 'D2C stores for startups', text: 'A lean first version with UPI, COD, coupons and reviews to test the market before spending more.' },
      { title: 'Wholesale & trade portals', text: 'B2B ordering with credit limits for Delhi\u2019s wholesale traders and their retailers.' },
      { title: 'Manufacturer dealer portals', text: 'Dealer ordering with GST invoices and outstanding tracking for units in Ghaziabad, Faridabad and Noida.' },
      { title: 'Marketplaces', text: 'Multi-vendor platforms scoped into an affordable first version.' },
    ],
    featureKeys: ['payments', 'coupons', 'b2b', 'gst', 'marketplace', 'android'],
    related: ['/ecommerce-development-noida', '/ecommerce-development-greater-noida'],
    faqs: [
      { q: 'Why are you cheaper than large Delhi or Gurugram agencies?', a: 'We reuse store modules already running in production (checkout, payments, invoices, B2B credit), keep overheads low and price per milestone. You pay mainly for your customisation.' },
      { q: 'Do you have an office in Delhi NCR?', a: 'We serve Delhi NCR clients remotely through calls, video meetings and shared project boards, with weekly demos. In-person meetings can be arranged when needed.' },
    ],
  },
  {
    path: '/ecommerce-development-noida', kind: 'location', name: 'E-commerce development in Noida', city: 'Noida',
    areaServed: ['Noida', 'Greater Noida', 'Ghaziabad', 'Delhi'],
    title: 'Low-cost E-commerce Website Development in Noida – Store & App',
    metaDescription: 'Low-cost e-commerce website and shopping app development in Noida for startups, D2C brands and retailers. UPI, COD, coupons, GST invoices, Android app. Fixed quote.',
    eyebrow: 'Noida, Uttar Pradesh', h1: 'Low-cost e-commerce website and app development in Noida',
    intro: 'Noida has a large startup and small-brand community, from home-grown D2C labels to retailers serving its residential sectors. Many need a working store quickly and cannot spend agency money before proving demand. We build lean, production-ready stores that grow as you do.',
    blocksHeading: 'Common Noida projects',
    blocks: [
      { title: 'D2C brand launch', text: 'Store, payments, coupons and reviews, with a clean path to add an app later.' },
      { title: 'Neighbourhood delivery', text: 'Grocery, bakery and essentials delivery to residential societies, with delivery slots and map-pinned addresses.' },
      { title: 'Corporate & bulk orders', text: 'Business accounts with GST invoices for companies ordering in bulk.' },
      { title: 'Rebuilds of slow stores', text: 'Moving off a costly or slow platform to a store you own.' },
    ],
    featureKeys: ['payments', 'coupons', 'delivery', 'gst', 'b2b', 'android'],
    faqs: [
      { q: 'How much does an e-commerce website cost in Noida?', a: 'With us, a basic store starts at about ₹30,000 and a standard store with coupons, GST invoices and delivery slots is about ₹60,000–₹1,50,000. Quotes are fixed after a free discussion.' },
      { q: 'Can you deliver within a few weeks?', a: 'A Basic store usually takes 3–4 weeks and a Standard store 4–8 weeks, once product data is ready.' },
    ],
  },
  {
    path: '/ecommerce-development-greater-noida', kind: 'location', name: 'E-commerce development in Greater Noida', city: 'Greater Noida',
    areaServed: ['Greater Noida', 'Greater Noida West', 'Noida', 'Dadri', 'Ghaziabad'],
    title: 'E-commerce App Development in Greater Noida – Affordable B2B & B2C',
    metaDescription: 'Affordable e-commerce apps and websites in Greater Noida for manufacturers, distributors and retailers: B2B dealer ordering, GST invoices, Android app.',
    eyebrow: 'Greater Noida, Uttar Pradesh', h1: 'Affordable e-commerce apps for Greater Noida manufacturers and retailers',
    intro: 'Greater Noida combines industrial units that sell to dealers across India with fast-growing residential areas in Greater Noida West. That means two kinds of e-commerce: B2B dealer ordering for manufacturers, and local delivery stores for retailers. We build both on the same proven foundation.',
    blocksHeading: 'Common Greater Noida projects',
    blocks: [
      { title: 'Dealer ordering for manufacturers', text: 'Dealers order online with credit limits, GST invoices and outstanding balances on screen.' },
      { title: 'Retail delivery for new residential areas', text: 'Local shops serving residential societies with delivery slots and UPI or COD.' },
      { title: 'Wholesale price lists', text: 'Dealer-specific or quantity-based pricing, built to order.' },
      { title: 'Inventory & accounts', text: 'Stock, purchase and accounting connected to orders, built to order.' },
    ],
    featureKeys: ['b2b', 'wholesale-pricing', 'gst', 'delivery', 'inventory-accounting', 'android'],
    faqs: [
      { q: 'Can a Greater Noida manufacturer take dealer orders online?', a: 'Yes. Dealers get approved B2B accounts with credit limits, GST invoices and a ledger, and dealer-specific pricing is built to order.' },
      { q: 'Do you also build stores for small retailers?', a: 'Yes. Our Basic store package suits local retailers, with UPI, cash on delivery and delivery slots.' },
    ],
  },
];

export const getSolution = (path) => solutionPages.find((s) => s.path === path);
export const ecomLocations = solutionPages.filter((s) => s.kind === 'location');
export const ecomTopics = solutionPages.filter((s) => s.kind === 'topic' || s.kind === 'hub');

export const ECOM_HUB = '/affordable-ecommerce-development';
export const ECOM_PRICING = '/ecommerce-pricing';
export const ECOM_PORTFOLIO = '/ecommerce-portfolio';
