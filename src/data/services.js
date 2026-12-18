// Service catalogue. Used by /services, /services/:slug, location pages,
// structured data and the build-time prerender. Plain JS (no JSX).

export const serviceCategories = [
  {
    slug: 'custom-software-development',
    name: 'Custom Software Development',
    short: 'Business software built around how you actually work — ERP, CRM, billing, inventory, HR and industry systems.',
    title: 'Custom Software Development Company in India – ERP, CRM & Billing',
    metaDescription:
      'Affordable custom software development in India: ERP, CRM, billing, inventory, school, hospital, retail, restaurant, gym, society and HR/payroll software. Free requirement discussion.',
    intro:
      'Ready-made software forces your business to change its process to fit the product. Custom software works the other way round: we study how your team already works, then build only the modules you need — so you pay for features you use, not a long list you never open.',
    items: [
      'Custom Business Management Software',
      'ERP Software Development',
      'CRM Software Development',
      'Inventory Management Software',
      'Accounting and Billing Software (GST-ready)',
      'School and College Management ERP',
      'Hospital and Clinic Management Software',
      'Retail and Wholesale Management Software',
      'Restaurant Management Software',
      'Gym and Fitness Management Software',
      'Apartment and Society Management Software',
      'HR and Payroll Management Software',
      'ITSM and Workflow Management Solutions',
    ],
    whoFor: ['Retailers and wholesalers', 'Manufacturers and distributors', 'Schools, colleges and coaching centres', 'Hospitals, clinics and diagnostic labs', 'Restaurants, hotels and gyms', 'Housing societies and RWAs'],
    process: [
      'Free requirement discussion (phone, WhatsApp or video call)',
      'Written scope with module list, timeline and fixed quote',
      'Clickable prototype for approval before development',
      'Development in short milestones with demos you can test',
      'Data migration, staff training and go-live support',
      'Optional maintenance plan (AMC) after launch',
    ],
    faqs: [
      {
        q: 'How much does custom software cost in India?',
        a: 'For small businesses, a single-module application (for example billing or inventory) typically starts around ₹25,000–₹1,50,000. Multi-module ERP or CRM systems for growing businesses usually fall between ₹1,50,000 and ₹6,00,000. The final price depends on the number of modules, user roles, integrations, reports and hosting. We give a fixed written quote after a free requirement discussion.',
      },
      {
        q: 'How long does it take to build custom business software?',
        a: 'A focused single-module tool usually takes 2–6 weeks. A multi-module ERP or CRM usually takes 6–14 weeks. We deliver in milestones, so you can start using the first modules before the whole system is complete.',
      },
      {
        q: 'Will I own the source code?',
        a: 'Yes. For fully custom projects the source code and your data belong to you once the project is paid for. This is written into the agreement.',
      },
      {
        q: 'Can the software work with Tally, GST and existing Excel data?',
        a: 'Yes. We can import existing Excel/CSV data, generate GST-compliant invoices, and export data in formats your accountant uses. Direct Tally integration is scoped per project because it depends on your Tally version and setup.',
      },
      {
        q: 'Can the software be in Hindi or Bengali?',
        a: 'Yes. Screens, invoices and SMS/WhatsApp messages can be built in English, Hindi, Bengali or a mix, depending on who uses the system.',
      },
    ],
  },
  {
    slug: 'web-ecommerce-development',
    name: 'Web & E-commerce Development',
    short: 'Fast, mobile-first business websites, online stores and marketplaces that turn visitors into enquiries and orders.',
    title: 'Website & E-commerce Development Company in India – Affordable',
    metaDescription:
      'Business website, e-commerce store, B2B/B2C platform and multi-vendor marketplace development in India. Mobile-first, SEO-ready, with payment gateway and WhatsApp integration.',
    intro:
      'Your website is often the first thing a customer checks before calling you. We build fast, mobile-first websites and online stores with clear enquiry buttons, proper SEO foundations and an admin panel your team can actually use.',
    items: [
      'Business Website Development',
      'E-commerce Website Development',
      'Multi-vendor Marketplace Development',
      'B2B and B2C E-commerce Platforms',
      'Online Store Development',
      'Custom Admin Dashboards',
      'Website Redesign and Optimization',
    ],
    whoFor: ['Local shops going online', 'Manufacturers selling to dealers (B2B)', 'D2C brands', 'Service businesses that need enquiries', 'Businesses with an outdated or slow website'],
    process: [
      'Goal and competitor review',
      'Sitemap and page wireframes',
      'Design approval',
      'Development with SEO basics (titles, schema, sitemap, speed)',
      'Payment gateway, WhatsApp and analytics setup',
      'Launch, Google Search Console submission and handover',
    ],
    faqs: [
      {
        q: 'How much does a business website cost?',
        a: 'A professional business website typically starts around ₹25,000–₹60,000 depending on the number of pages, content writing and integrations. E-commerce stores start around ₹30,000 for a basic store, and multi-vendor marketplaces are quoted after scoping.',
      },
      {
        q: 'Do you provide domain, hosting and SSL?',
        a: 'We can set these up in your name so you stay the owner. Hosting is billed at actual cost or included in a maintenance plan — you will see the breakdown in the quote.',
      },
      {
        q: 'Will my website rank on Google?',
        a: 'Every site we build follows Google Search Essentials: fast loading, mobile-friendly, proper titles, structured data, sitemap and Search Console setup. Rankings depend on competition, content and reviews over time, so no honest agency can guarantee a position.',
      },
      {
        q: 'Can I update the website myself?',
        a: 'Yes. We provide an admin panel to edit text, images, products and blog posts without coding, and a short training session.',
      },
    ],
  },
  {
    slug: 'mobile-cloud-solutions',
    name: 'Mobile & Cloud Solutions',
    short: 'Android and iOS apps, SaaS products, cloud applications and API integrations that connect your systems.',
    title: 'Mobile App, SaaS & Cloud Application Development in India',
    metaDescription:
      'Android and iOS app development, SaaS application development, cloud business apps, API development and third-party software integration for Indian businesses and startups.',
    intro:
      "Whether you need a customer app, a field-staff app, or want to turn your idea into a subscription SaaS product, we build cloud-backed applications that work on low-cost phones and patchy networks — not just on a developer's laptop.",
    items: [
      'Android and iOS Application Development',
      'Custom Mobile Applications',
      'SaaS Application Development',
      'Cloud-based Business Applications',
      'API Development and Integration',
      'Third-party Software Integration (payments, SMS, WhatsApp, GST, logistics)',
    ],
    whoFor: ['Startups building an MVP', 'Businesses with field or delivery staff', 'Companies that need their systems to talk to each other', 'Founders turning a service into a SaaS product'],
    process: [
      'MVP scoping — what is essential for version 1',
      'UX wireframes and prototype',
      'Cross-platform or native build (we recommend based on budget)',
      'Cloud backend, admin panel and APIs',
      'Play Store / App Store publishing support',
      'Monitoring, updates and scaling',
    ],
    faqs: [
      {
        q: 'Should I build one app for Android and iOS or two separate apps?',
        a: 'For most small and medium businesses a single cross-platform app (one codebase for Android and iOS) costs less and is faster to maintain. Native apps make sense for heavy device features or very high performance needs.',
      },
      {
        q: 'What does an MVP for a SaaS idea cost?',
        a: 'A focused SaaS MVP with sign-up, subscriptions, one core workflow and an admin panel typically falls in the Business package range (₹1,50,000–₹6,00,000). We help you cut scope to the features that prove your idea first.',
      },
      {
        q: 'Can you integrate with software we already use?',
        a: 'Usually yes, if the other software offers an API or export. Common integrations include payment gateways, SMS, WhatsApp Business API, accounting exports, shipping/courier APIs and Google Workspace.',
      },
    ],
  },
  {
    slug: 'ai-automation',
    name: 'AI & Automation',
    short: 'AI chatbots, WhatsApp automation, workflow automation and AI reports that save your team hours every week.',
    title: 'AI Chatbot, WhatsApp Automation & Business Process Automation – India',
    metaDescription:
      'AI-powered business applications, AI chatbots, WhatsApp Business automation, workflow automation and AI reporting for small and medium businesses in India.',
    intro:
      'Many repetitive tasks — answering the same enquiries, sending payment reminders, copying data between sheets, preparing daily reports — can be automated reliably. We start with one painful process, automate it, measure the time saved, and then expand.',
    items: [
      'AI-powered Business Applications',
      'Business Process Automation',
      'AI Chatbots for websites',
      'WhatsApp Business Automation',
      'AI-powered Reporting and Analytics',
      'Workflow Automation',
      'Custom AI Integrations',
    ],
    whoFor: ['Businesses receiving many repeat enquiries', 'Teams doing manual data entry', 'Owners who want daily reports without asking staff', 'Clinics, schools and service businesses sending reminders'],
    process: [
      'Pick one high-effort process to automate first',
      'Map the current steps and decision rules',
      'Build and test the automation with real (anonymised) data',
      'Human review step where accuracy matters',
      'Measure time saved and errors reduced',
      'Expand to the next process',
    ],
    faqs: [
      {
        q: 'What can WhatsApp automation do for a small business?',
        a: "Common uses are instant replies to enquiries, order and appointment confirmations, payment and fee reminders, and sharing invoices or reports. It uses the official WhatsApp Business Platform, so messages follow WhatsApp's template and opt-in rules.",
      },
      {
        q: 'Is an AI chatbot accurate?',
        a: 'A chatbot is answered from your own approved information (services, prices, policies) and is set up to hand over to a human when it is unsure. We test it with real questions before launch and review conversations afterwards.',
      },
      {
        q: 'Is our business data safe with AI tools?',
        a: 'We use business-grade AI APIs, send only the data required for the task, and avoid sending personal or financial data where it is not needed. Data-handling choices are documented for you before go-live.',
      },
    ],
  },
];

export function getServiceCategory(slug) {
  return serviceCategories.find((s) => s.slug === slug);
}
