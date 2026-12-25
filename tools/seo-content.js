'use strict';
// Content for the search-engine pages. Edit here, then run: node tools/build-seo.js

exports.SITE = 'https://kayronglobaltech.com';

// Titles and descriptions for the existing pages.
exports.pages = {
  'index.html': {
    title: 'Software & Web Development Company in Ghana | Kayron Global Tech',
    description: 'Kayron Global Tech Services is a software, website and mobile app development company in Saboba, Northern Region, Ghana, also offering digital marketing, ICT training and hosting.'
  },
  'about.html': {
    title: 'About Us | Kayron Global Tech Services, Saboba, Ghana',
    description: 'Meet Kayron Global Tech Services, a Ghanaian technology company building software, websites and digital solutions for schools, churches, NGOs, hospitals and businesses.'
  },
  'services.html': {
    title: 'IT Services in Ghana: Software, Websites, Marketing & Training | Kayron',
    description: 'Custom software, website and mobile app development, digital marketing and branding, ICT consultancy and training, and cloud hosting from Kayron Global Tech in Ghana.'
  },
  'products.html': {
    title: 'Business Software for Ghana: School, Church, Hotel, POS & More | Kayron',
    description: 'Ready-made software from Kayron: ChurchPlus, KENDRA school management, ShopFlow POS, MINDI hotel management, AVIEL accounting, AYRON hospital system, AI Workforce and more.'
  },
  'portfolio.html': {
    title: 'Our Work: Software & Website Projects in Ghana | Kayron Global Tech',
    description: 'School management systems, NGO websites, clinic software and business platforms built by Kayron Global Tech Services for clients across Ghana.'
  },
  'contact.html': {
    title: 'Contact Kayron Global Tech Services | Saboba, Northern Region, Ghana',
    description: 'Talk to Kayron Global Tech Services about software, a website, a mobile app or digital marketing. Call 053 992 6867 or 055 674 0151 (WhatsApp) or email info@kayronglobaltech.com.'
  }
};

// Service landing pages. "id" matches the section id on services.html.
exports.services = [
  {
    id: 'software', file: 'custom-software-development-ghana.html',
    name: 'Custom Software Development',
    title: 'Custom Software Development Company in Ghana | Kayron Global Tech',
    description: 'Custom software, management systems and IT solutions built in Ghana for schools, churches, NGOs, hospitals, hotels and businesses. Talk to Kayron Global Tech Services.',
    eyebrow: 'SOFTWARE DEVELOPMENT · GHANA',
    h1: 'Custom software development<br><em>in Ghana.</em>',
    lead: 'We design and build software around the way your organisation actually works, from a single workflow tool to a full management system used across many branches.',
    body: `
<h2>Software that fits your work, not the other way round</h2>
<p>Off-the-shelf software often forces an organisation to change how it works. We start the other way: we learn your processes, your reports, your approvals and the people who will use the system every day, then build software that fits them. The result is a system your staff actually use, with the records, payments and reports you need in one place.</p>
<p>Kayron Global Tech Services is based in Saboba in Ghana's Northern Region and builds for organisations across Ghana and beyond. Our systems handle Ghanaian realities by default: Mobile Money payments, PAYE and SSNIT, SMS and WhatsApp notifications, and unreliable connections.</p>
<h2>What we build</h2>
<ul>
<li><strong>School management systems</strong>: admissions, student records, fees and Mobile Money payments, attendance, report cards, payroll and parent portals.</li>
<li><strong>Church and NGO management</strong>: members, giving, programmes, beneficiaries, monitoring and evaluation, procurement and donor reporting.</li>
<li><strong>Hospital and clinic systems</strong>: patient records, OPD, pharmacy, laboratory, billing and insurance claims.</li>
<li><strong>Business systems</strong>: point of sale, stock, accounting, invoicing, HR and project management.</li>
<li><strong>Integrations</strong>: connecting your systems to Mobile Money, SMS, email, Google Drive and other services.</li>
</ul>
<h2>How a project runs</h2>
<ol>
<li><strong>Discovery.</strong> We meet your team, map how work is done today and agree what the system must do.</li>
<li><strong>Design.</strong> You see the screens and the flow before we write code, so changes are cheap.</li>
<li><strong>Build and test.</strong> We build in stages and show you working software as we go.</li>
<li><strong>Launch and training.</strong> We move your data across, train your staff and go live.</li>
<li><strong>Support.</strong> We host, back up, monitor and improve the system after launch.</li>
</ol>
<h2>Recent work</h2>
<p>We built the school management system for <strong>Kings Gate International School</strong>, a management system for <strong>His Grace Academy, Saboba</strong>, and our own products such as <a href="kendra-school-management.html">KENDRA</a>, <a href="churchplus.html">ChurchPlus</a>, <a href="ayron-hospital-management.html">AYRON</a> and <a href="zentava-oims.html">ZENTAVA OIMS</a>. See more on our <a href="portfolio.html">work page</a>.</p>`,
    faq: [
      ['How much does custom software cost in Ghana?', 'It depends on what the system needs to do. A small workflow tool costs far less than a multi-branch management system. Tell us what you need and we will give you a clear quote, often with the option to start from one of our ready-made products to save cost.'],
      ['How long does it take?', 'Small systems can be ready in a few weeks; larger systems are delivered in stages over a few months, so you can start using the first parts early.'],
      ['Do you support the software after launch?', 'Yes. We offer hosting, backups, monitoring, updates and staff support after launch.']
    ]
  },
  {
    id: 'web-mobile', file: 'website-mobile-app-development-ghana.html',
    name: 'Website & Mobile App Development',
    title: 'Website & Mobile App Development in Ghana | Kayron Global Tech',
    description: 'Professional websites, web applications and mobile apps for businesses, schools, churches and NGOs in Ghana. Fast, mobile-friendly and easy to update.',
    eyebrow: 'WEB & MOBILE · GHANA',
    h1: 'Website and mobile app development<br><em>in Ghana.</em>',
    lead: 'Fast, mobile-friendly websites and apps that help your organisation look professional, reach more people and serve them online.',
    body: `
<h2>Websites built to be found and used</h2>
<p>Most visitors in Ghana arrive on a phone, often on a slow connection. We build websites that load quickly, read well on small screens and are set up from the start for Google search, link sharing on WhatsApp and Facebook, and easy updates by your own team.</p>
<h2>What we build</h2>
<ul>
<li><strong>Business and organisation websites</strong> with your services, team, gallery, news and contact forms that send enquiries straight to your email.</li>
<li><strong>NGO and church websites</strong> with programmes, impact stories, resources, events and online giving or donations.</li>
<li><strong>Content management</strong> so your staff can add news, pages and documents without calling a developer.</li>
<li><strong>Web applications</strong> such as portals, booking systems, marketplaces and dashboards.</li>
<li><strong>Mobile apps</strong> that install on Android and iPhone, including apps that keep working offline.</li>
</ul>
<h2>Every website includes</h2>
<ul>
<li>Mobile-first, responsive design</li>
<li>Search engine setup: titles, descriptions, sitemap and Google Search Console</li>
<li>Your own domain, SSL certificate and business email on request</li>
<li>Contact and enquiry forms</li>
<li>Training for your staff and support after launch</li>
</ul>
<h2>Recent work</h2>
<p>We built the website and content management system for <strong>Holistic Development Organisation (HOLIDO)</strong> in Tamale and the website for <strong>NCRI-Ghana</strong>, as well as web platforms such as <a href="nestora-rental-marketplace.html">NESTORA</a>. See more on our <a href="portfolio.html">work page</a>.</p>`,
    faq: [
      ['How much does a website cost in Ghana?', 'A simple business website costs much less than a web application or a site with online payments. Contact us with what you need and we will send a clear quote.'],
      ['Can I update the website myself?', 'Yes. We can include a content management system so your team can add news, pages, photos and documents without a developer.'],
      ['Do you provide hosting and a domain?', 'Yes. We can register your domain, host the website and set up business email on your own domain.']
    ]
  },
  {
    id: 'marketing', file: 'digital-marketing-branding-ghana.html',
    name: 'Digital Marketing & Branding',
    title: 'Digital Marketing & Branding Agency in Ghana | Kayron Global Tech',
    description: 'Brand identity, logo design, social media content, digital campaigns and search visibility for businesses and organisations in Ghana.',
    eyebrow: 'MARKETING & BRANDING · GHANA',
    h1: 'Digital marketing and branding<br><em>in Ghana.</em>',
    lead: 'Clear brand identities and digital communication that help the right people find you, trust you and get in touch.',
    body: `
<h2>Look professional everywhere people meet you</h2>
<p>Your logo, your colours, your Facebook page, your website and your WhatsApp messages should all tell the same story. We help you shape a clear brand and then use it consistently across every channel, so customers, donors and partners recognise you and trust what they see.</p>
<h2>What we do</h2>
<ul>
<li><strong>Brand identity</strong>: logo, colours, typography and simple brand guidelines.</li>
<li><strong>Digital marketing strategy</strong>: who you want to reach, where they are online and what to say.</li>
<li><strong>Social media content</strong>: posts, graphics and campaign support for Facebook, Instagram, LinkedIn, TikTok and WhatsApp.</li>
<li><strong>Search visibility</strong>: Google Business Profile setup, website search optimisation and online directory listings.</li>
<li><strong>Digital presence</strong>: websites, link-preview images and email signatures that match your brand.</li>
</ul>
<h2>Who we work with</h2>
<p>Businesses launching or rebranding, schools recruiting new pupils, churches growing their reach, and NGOs telling the story of their impact to donors and communities.</p>`,
    faq: [
      ['Can you help my business show up on Google?', 'Yes. We set up and optimise your Google Business Profile, improve your website for search and list you in relevant online directories.'],
      ['Do you manage social media pages?', 'We create content and support campaigns, and can train your staff to run your pages day to day.']
    ]
  },
  {
    id: 'consultancy', file: 'ict-consultancy-training-ghana.html',
    name: 'ICT Consultancy & Training',
    title: 'ICT Consultancy & Training in Ghana | Kayron Global Tech Services',
    description: 'ICT needs assessments, technology advice, digital skills training and ICT capacity building for organisations, schools and NGOs in Ghana.',
    eyebrow: 'ICT CONSULTANCY & TRAINING · GHANA',
    h1: 'ICT consultancy and training<br><em>in Ghana.</em>',
    lead: 'Independent advice on which technology to adopt, and practical training so your people can use it with confidence.',
    body: `
<h2>Make better technology decisions</h2>
<p>Buying the wrong system is expensive, and so is buying the right one and never using it properly. We help organisations work out what they actually need, compare the options honestly, and plan how to adopt new technology without disrupting their work.</p>
<h2>Consultancy</h2>
<ul>
<li><strong>ICT needs assessments</strong>: a clear picture of your current systems, gaps and priorities.</li>
<li><strong>Technology advisory</strong>: choosing software, hardware, hosting and cloud services that fit your budget.</li>
<li><strong>Digital transformation planning</strong>: moving paper processes and spreadsheets into proper systems, step by step.</li>
<li><strong>Data protection guidance</strong>: handling personal data responsibly, including under Ghana's Data Protection Act.</li>
</ul>
<h2>Training</h2>
<ul>
<li><strong>Digital skills</strong> for staff: email, office tools, online safety and working in the cloud.</li>
<li><strong>System user training</strong> for new software, delivered on site or online.</li>
<li><strong>ICT capacity development</strong> for schools, NGOs and community organisations.</li>
</ul>
<p>Training institutions can also run courses, assessments and certificates on <a href="portia-skillbridge.html">PORTIA SkillBridge</a>, our skills and training platform.</p>`,
    faq: [
      ['Do you train staff on site?', 'Yes. We train on site or online, and can tailor training to your own systems.'],
      ['Can you assess our current ICT setup?', 'Yes. Our ICT needs assessment gives you a clear report of your current systems, risks and recommended next steps.']
    ]
  },
  {
    id: 'hosting', file: 'cloud-hosting-support-ghana.html',
    name: 'Cloud Hosting, Maintenance & Support',
    title: 'Website Hosting, Maintenance & IT Support in Ghana | Kayron Global Tech',
    description: 'Cloud hosting, backups, monitoring, updates and support for websites and systems in Ghana, plus Kayron Host for domains, hosting and business email.',
    eyebrow: 'HOSTING & SUPPORT · GHANA',
    h1: 'Cloud hosting, maintenance<br><em>and support.</em>',
    lead: 'We keep your website or system online, secure and up to date after launch, so you can focus on your work.',
    body: `
<h2>Your system, looked after</h2>
<p>A website or system is only useful if it stays online, safe and current. We take care of the technical side after launch: hosting, backups, security updates and help for your staff when something is not working.</p>
<h2>What is included</h2>
<ul>
<li><strong>Cloud hosting and deployment</strong> on reliable infrastructure with HTTPS.</li>
<li><strong>Automatic backups and restore</strong>, including off-site copies.</li>
<li><strong>Monitoring, updates and security fixes</strong> so problems are caught early.</li>
<li><strong>Staff support</strong> by phone, WhatsApp and email from a Ghana-based team.</li>
</ul>
<h2>Prefer to run it yourself?</h2>
<p><a href="kayron-host.html">Kayron Host</a>, our self-service platform for web hosting, domains and business email, is launching soon with hosting plans from GHS 35 a month.</p>`,
    faq: [
      ['Can you host a website you did not build?', 'Usually, yes. Tell us how the site is built and we will advise on moving it.'],
      ['Do you register domains?', 'Yes. We can register a domain for you, and Kayron Host will let you search and register domains yourself.']
    ]
  }
];

// Product landing pages. "anchor" is the card id on products.html (added if missing).
exports.products = [
  { anchor: 'ai-workforce', file: 'ai-workforce.html', name: 'AI Workforce', category: 'BusinessApplication', price: '450', trial: '14-day free trial',
    url: 'https://ai-workforce.kayronglobaltech.com', shot: 'aiworkforce',
    title: 'AI Workforce: AI Employees for Your Business | Kayron Global Tech',
    description: 'AI Workforce gives your business a team of AI employees for finance, marketing, customer service, HR and operations. 14-day free trial, plans from GHS 450 a month.',
    tagline: 'AI employees for your business.',
    who: 'Businesses that want more hands without more hiring.',
    about: 'AI Workforce gives you a team of AI employees in a private workspace: a Team Coordinator plus specialists in finance, marketing, customer service, HR, operations, projects, research and technology. Give it a job in plain words, and it splits the work among the right specialists and returns one combined draft for you to approve.',
    features: ['A Team Coordinator and specialists across finance, marketing, customer service, HR, operations, projects, research and technology', 'Learns from your documents and Google Drive', 'Approvals and analytics so you stay in control', 'Kombian, the built-in help assistant', 'Works on phones and computers, in light and dark mode'],
    pricing: '14-day free trial; plans from GHS 450 a month.' },
  { anchor: 'churchplus', file: 'churchplus.html', name: 'ChurchPlus', category: 'BusinessApplication', price: '100', trial: '14-day free trial',
    url: 'https://churchplus.kayronglobaltech.com', shot: 'churchplus',
    title: 'ChurchPlus: Church Management Software in Ghana | Kayron Global Tech',
    description: 'ChurchPlus church management software: members, attendance, giving and receipts, accounts, events and SMS/WhatsApp messaging. 14-day free trial, from GHS 100 a month.',
    tagline: 'Church management software.',
    who: 'Churches of every size, from one assembly to a denomination with many branches.',
    about: 'ChurchPlus brings church administration into one secure place: members and families, first-timers and follow-up, attendance, giving and receipts, double-entry accounts, events, sermons, prayer, counselling and children\'s ministry, with SMS, WhatsApp and email messaging.',
    features: ['Member and family records, first-timer follow-up and attendance', 'Tithes, offerings and giving with receipts', 'Double-entry church accounts', 'Events, sermons, prayer requests and counselling', 'Member portal and a public website for each church', 'Strict privacy for counselling, prayer and children\'s records', 'SMS, WhatsApp and email messaging', 'Installs as an app on phones and computers'],
    pricing: '14-day free trial; plans from GHS 100 a month.' },
  { anchor: 'projectsphere', file: 'projectsphere.html', name: 'Laari ProjectSphere', category: 'BusinessApplication', price: '99', trial: '14-day free trial',
    url: 'https://projectsphere.kayronglobaltech.com', shot: 'projectsphere',
    title: 'Laari ProjectSphere: Project Management & M&E Software | Kayron',
    description: 'Project and portfolio management for NGOs, businesses and government: Gantt charts, budgets, monitoring and evaluation and live dashboards. From GHS 99 a month.',
    tagline: 'Project, portfolio and M&E management.',
    who: 'NGOs, businesses, government agencies and consultants.',
    about: 'Laari ProjectSphere is project and portfolio management in one secure workspace: plans, tasks and milestones with Gantt charts, budgets and expenditure with approvals, monitoring and evaluation with indicators and field visits, and live dashboards for leadership.',
    features: ['Gantt charts, dependencies and work breakdown', 'Budgets, expenditure approvals and variance analysis in multiple currencies', 'Monitoring and evaluation with indicators and field visits', 'Live dashboards for leadership', 'Roles from Executive Director to Field Officer, plus a read-only Auditor'],
    pricing: '14-day free trial; plans from GHS 99 a month.' },
  { anchor: 'portia-skillbridge', file: 'portia-skillbridge.html', name: 'PORTIA SkillBridge', category: 'EducationalApplication', price: '150', trial: '14-day free trial',
    url: 'https://portia.kayronglobaltech.com', shot: 'portia',
    title: 'PORTIA SkillBridge: Skills Training & Certification Platform | Kayron',
    description: 'Online courses, exams, practical assessments, digital certificates, apprenticeships and job placement for training institutions and employers. From GHS 150 a month.',
    tagline: 'Skills development, from the first lesson to the first job.',
    who: 'Training institutions, vocational centres, NGOs, schools and employers.',
    about: 'PORTIA SkillBridge supports skills development from the first lesson to the first job: courses and video lessons, quizzes and exams, practical assessments and competency profiles, verifiable digital certificates, apprenticeships, vacancies and placement records.',
    features: ['Courses, video lessons, quizzes and exams', 'Practical assessments and competency profiles', 'Verifiable digital certificates', 'Apprenticeships, vacancies and placement records', 'Monitoring and evaluation reports in PDF and Excel', 'Plans for organisations and for individual learners and trainers'],
    pricing: '14-day free trial; plans from GHS 150 a month. Pay yearly and get 2 months free.' },
  { anchor: 'shopflow', file: 'shopflow.html', name: 'ShopFlow', category: 'BusinessApplication', price: '99', trial: '14-day free trial',
    url: 'https://shopflow.kayronglobaltech.com', shot: 'shopflow',
    title: 'ShopFlow: POS & Shop Management Software in Ghana | Kayron',
    description: 'ShopFlow point of sale and shop management: barcode scanning, receipts, Mobile Money, stock, suppliers, credit and reports. 14-day free trial, from GHS 99 a month.',
    tagline: 'Point of sale and shop management.',
    who: 'Shops, mini marts, pharmacies and retail businesses.',
    about: 'ShopFlow is shop management and point of sale in the browser. Sell with barcode scanning and printed receipts, take Cash, Mobile Money, card or bank transfer, and keep stock, purchases, suppliers, customer credit, expenses, cashier shifts and financial statements in order.',
    features: ['Barcode and QR scanning with a scanner or phone camera', 'Printed receipts', 'Cash, Mobile Money, card and bank transfer', 'Stock, purchases and suppliers', 'Customer credit, expenses and cashier shifts', 'Financial statements', 'Administrator, Manager and Cashier roles'],
    pricing: '14-day free trial; plans from GHS 99 a month. Pay yearly and get 2 months free.' },
  { anchor: 'kayron-host', file: 'kayron-host.html', name: 'Kayron Host', category: 'WebApplication', price: '35', trial: 'Launching soon',
    url: '', shot: 'kayronhost',
    title: 'Kayron Host: Web Hosting, Domains & Business Email | Kayron Global Tech',
    description: 'Web hosting with free SSL, domain registration and business email, payable by card or Mobile Money. Launching soon, hosting plans from GHS 35 a month.',
    tagline: 'Web hosting, domains and business email.',
    who: 'Businesses, schools, churches and NGOs that need a home online.',
    about: 'Kayron Host offers web hosting, domains and business email for businesses anywhere in the world: hosting with free SSL and one-click WordPress, domain search and registration, mailboxes on your own domain and a simple control panel. See prices in your currency and pay by card or Mobile Money.',
    features: ['Hosting with free SSL and one-click WordPress', 'Domain search and registration', 'Business email on your own domain', 'Simple control panel', 'Pay by card or Mobile Money', 'Help from a Ghana-based support team'],
    pricing: 'Launching soon; hosting plans from GHS 35 a month. Pay yearly and get 2 months free.' },
  { anchor: 'zentava-oims', file: 'zentava-oims.html', name: 'ZENTAVA OIMS', category: 'BusinessApplication', price: '350', trial: '14-day free trial',
    url: 'https://zentava.kayronglobaltech.com', shot: 'oims',
    title: 'ZENTAVA OIMS: Organisation & NGO Management Software | Kayron',
    description: 'Office information management for NGOs, schools, churches and public offices: programmes, MEAL, beneficiaries, budgets, procurement, assets and reports. 14-day free trial, from GHS 350 a month.',
    tagline: 'Office information management.',
    who: 'NGOs, schools, churches, businesses and public offices.',
    about: 'ZENTAVA OIMS is office information management for transparent, accountable organisations: programmes and projects, workplans, MEAL, beneficiaries, budgets, procurement, assets, meetings and reports, with each organisation\'s data kept separate. It has been load-tested with 60 organisations and 16,000 beneficiaries, with encrypted nightly off-site backups.',
    features: ['Programmes, projects and results frameworks', 'Beneficiary register and MEAL dashboards', 'Budgets, procurement rules and asset register', 'Meetings, calendar and automatic reminders', 'Encrypted nightly off-site backups'],
    pricing: '14-day free trial; plans from GHS 350 a month.' },
  { anchor: 'mindi', file: 'mindi-hotel-management.html', name: 'MINDI', category: 'BusinessApplication', price: '450', trial: '14-day free trial',
    url: 'https://mindi.kayronglobaltech.com', shot: 'mindi',
    title: 'MINDI: Hotel Management Software in Ghana | Kayron Global Tech',
    description: 'MINDI hotel management: reservations, front desk, housekeeping, events, restaurant and bar, billing with Ghana taxes and reports. English and French. 14-day free trial, from GHS 450 a month.',
    tagline: 'Hotel management software.',
    who: 'Hotels, guest houses and hotel groups.',
    about: 'MINDI is hotel management for one property or many: reservations and front desk, guest relations, events and conferences, housekeeping, billing with Ghana taxes, restaurant and bar, stock, staff rotas and reports.',
    features: ['Reservations, front desk and guest CRM', 'Events and conferences', 'Housekeeping', 'Billing with Ghana taxes', 'Restaurant, bar and inventory', 'Staff rotas and reports', 'Cedi, dollar, euro, CFA and naira pricing', 'English and French; installs as an app'],
    pricing: '14-day free trial; plans from GHS 450 a month. Pay yearly and get 2 months free.' },
  { anchor: 'aviel', file: 'aviel-accounting.html', name: 'AVIEL', category: 'FinanceApplication', trial: '30-day free trial',
    url: 'https://aviel.kayronglobaltech.com', shot: 'aviel',
    title: 'AVIEL: Accounting & Payroll Software for Ghana | Kayron Global Tech',
    description: 'AVIEL online accounting: double-entry books, invoicing, payroll with Ghana PAYE and SSNIT, and Mobile Money. Presets for 25+ countries. 30-day free trial.',
    tagline: 'Accounting, invoicing and payroll.',
    who: 'Growing businesses, in Ghana and beyond.',
    about: 'AVIEL is double-entry accounting, invoicing, payroll and Mobile Money in the browser. Choose a country and AVIEL sets the currency, tax codes and payroll rules; Ghana PAYE and SSNIT are built in.',
    features: ['Double-entry accounting', 'Quotes, invoices, receipts and statements', 'Payroll with Ghana PAYE and SSNIT built in', 'Mobile Money', 'Presets for more than 25 countries', 'Works online, on a phone or on one shop computer'],
    pricing: '30-day free trial.' },
  { anchor: 'kendra', file: 'kendra-school-management.html', name: 'KENDRA', category: 'EducationalApplication', trial: '30-day free trial',
    url: 'https://kendra.kayronglobaltech.com', shot: 'kendra', deck: 'kendra-pitch.html',
    title: 'KENDRA: School Management Software in Ghana | Kayron Global Tech',
    description: 'KENDRA school management system, Crèche to SHS 3: admissions, pupil records, fees and Mobile Money, attendance, BECE and WASSCE report cards, payroll and a parent portal. 30-day free trial.',
    tagline: 'School management software.',
    who: 'Schools of every size.',
    about: 'KENDRA is school management on subscription for basic, junior and senior high schools (Crèche to SHS 3): pupil records and admissions, fees, receipts and Mobile Money, attendance, report cards with BECE and WASSCE grades, staff and payroll, with a portal for parents and pupils. Each school has its own separate database, backed up every day, and the system works in English and French and installs as an app.',
    features: ['Crèche to SHS 3: primary, JHS and Senior High', 'Admissions, pupil records and photo ID', 'Fees, invoices, receipts and Mobile Money', 'Report cards with BECE and WASSCE grades and aggregates', 'Staff, payroll, leave, library and inventory', 'Parent and pupil portal with SMS and email messages', 'English and French, light and dark mode', 'Installs as an app; invite other schools with a share link', 'Parent–teacher messages, lesson plans and assignments', 'Automatic fee reminders and results by SMS or WhatsApp', 'Automatic Ghana PAYE, end-of-year promotion and two-step sign-in', 'ID cards, BECE results analysis and the computer laboratory', 'Works offline and syncs when the internet returns', 'Each school has its own separate database, backed up daily'],
    pricing: '30-day free trial; plans priced by number of pupils.' },
  { anchor: 'nestora', file: 'nestora-rental-marketplace.html', name: 'NESTORA', category: 'WebApplication',
    url: 'https://nestora.kayronglobaltech.com', shot: 'nestora',
    title: 'NESTORA: Rental Property Marketplace in Ghana | Kayron Global Tech',
    description: 'NESTORA rental marketplace for Ghana: verified listings with the full move-in cost, enquiries, inspections, tenancies and dashboards for tenants, landlords and agents.',
    tagline: 'Rental property marketplace.',
    who: 'Tenants, landlords, agents and property companies.',
    about: 'NESTORA is a rental property marketplace and management platform launching in Ghana. Tenants, landlords, agents and companies each get their own dashboard, every listing shows the full move-in cost, and the platform handles verification, enquiries, inspections, tenancies and payment records.',
    features: ['Transparent rent and full move-in costs', 'Verification centre and fraud reports', 'Enquiries, inspections and tenancies', 'Payment records', 'Dashboards for tenants, landlords, agents and companies'] },
  { anchor: 'ayron', file: 'ayron-hospital-management.html', name: 'AYRON', category: 'MedicalApplication',
    url: 'https://ayron.kayronglobaltech.com', shot: 'ayron',
    title: 'AYRON: Hospital Management System in Ghana | Kayron Global Tech',
    description: 'AYRON hospital management information system: patient records, OPD, admissions, pharmacy, laboratory, radiology, maternity, billing and insurance claims.',
    tagline: 'Hospital management information system.',
    who: 'Hospitals, clinics and multi-facility health providers.',
    about: 'AYRON is a modular hospital information system for one or many facilities: patient records, OPD and consultations, admissions, pharmacy, laboratory, radiology, emergency, theatre, maternity, billing and insurance claims, with role-based access and a full audit trail.',
    features: ['Patient records, OPD and consultations', 'Admissions, emergency, theatre and maternity', 'Pharmacy, laboratory and radiology', 'Billing and insurance claims', 'One or many facilities', 'Role-based access and full audit trail', 'Installs as an app on phones and computers'] }
];
