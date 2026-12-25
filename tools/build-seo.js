'use strict';
// Builds the search-engine pages and tags. Safe to run again after editing tools/seo-content.js:
//   node tools/build-seo.js
const fs = require('node:fs');
const path = require('node:path');
const { SITE, pages, services, products } = require('./seo-content');

const ROOT = path.join(__dirname, '..');
const read = f => fs.readFileSync(path.join(ROOT, f), 'utf8');
const write = (f, s) => { const p = path.join(ROOT, f); let cur = null; try { cur = fs.readFileSync(p, 'utf8'); } catch {} if (cur !== s) fs.writeFileSync(p, s); };
const esc = s => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const strip = s => String(s).replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();
const today = '2026-12-25'; // update when page content changes

const ORG = {
  name: 'Kayron Global Tech Services',
  phone: '+233539926867', phoneShow: '+233 53 992 6867',
  whatsapp: '+233556740151', whatsappShow: '+233 55 674 0151',
  email: 'info@kayronglobaltech.com', street: 'Riladep, P.M.B', city: 'Saboba', region: 'Northern Region', country: 'GH',
  hours: 'Monday to Saturday, 8:30 am to 5:30 pm',
  facebook: 'https://www.facebook.com/profile.php?id=61596447551256'
};

// ---------- head helpers ----------
function setHead(html, { title, description, url }) {
  const t = esc(title), d = esc(description);
  html = html.replace(/<title>[\s\S]*?<\/title>/, `<title>${t}</title>`);
  html = html.replace(/<meta name="description" content="[^"]*">/, `<meta name="description" content="${d}">`);
  html = html.replace(/<meta property="og:title" content="[^"]*">/, `<meta property="og:title" content="${t}">`);
  html = html.replace(/<meta property="og:description" content="[^"]*">/, `<meta property="og:description" content="${d}">`);
  if (url) {
    html = html.replace(/<link rel="canonical" href="[^"]*">/, `<link rel="canonical" href="${url}">`);
    html = html.replace(/<meta property="og:url" content="[^"]*">/, `<meta property="og:url" content="${url}">`);
  }
  return html;
}
function setJsonLd(html, id, data) {
  const tag = `<script type="application/ld+json" data-seo="${id}">${JSON.stringify(data).replace(/</g, '\\u003c')}</script>`;
  const re = new RegExp(`<script type="application/ld\\+json" data-seo="${id}">[\\s\\S]*?</script>`);
  return re.test(html) ? html.replace(re, tag) : html.replace('</head>', `  ${tag}\n</head>`);
}
const pageUrl = f => f === 'index.html' ? SITE + '/' : `${SITE}/${f}`;

// Contact details written into the page itself (the script still refreshes them from assets/config.js).
const contactList = `<ul class="footer-contact" data-contact-details>`
  + `<li><span class="cd-label">Email</span><a href="mailto:${ORG.email}">${ORG.email}</a></li>`
  + `<li><span class="cd-label">Phone</span><a href="tel:${ORG.phone}">${ORG.phoneShow}</a></li>`
  + `<li><span class="cd-label">WhatsApp</span><a href="https://wa.me/${ORG.whatsapp.slice(1)}">${ORG.whatsappShow}</a></li>`
  + `<li><span class="cd-label">Address</span><span>Riladep, P.M.B, Saboba, Northern Region, Ghana</span></li></ul>`;
function staticContacts(html) {
  return html.replace(/<ul class="footer-contact" data-contact-details[^>]*>[\s\S]*?<\/ul>/, contactList);
}

// Footer links to the new pages, so every page links to them.
const footerSeo = `<nav class="footer-seo" aria-label="Services and products" data-seo="footer-links">`
  + `<div><b>Services</b>${services.map(s => `<a href="${s.file}">${esc(s.name)}</a>`).join('')}</div>`
  + `<div><b>Products</b>${products.map(p => `<a href="${p.file}">${esc(p.name)}</a>`).join('')}</div></nav>`;
function footerLinks(html) {
  html = html.replace(/<nav class="footer-seo"[\s\S]*?data-seo="footer-links">[\s\S]*?<\/nav>\n\s*/, '');
  return html.replace('<div class="footer-bottom">', footerSeo + '\n  <div class="footer-bottom">');
}

// ---------- structured data ----------
const orgLd = {
  '@context': 'https://schema.org',
  '@type': ['Organization', 'ProfessionalService'],
  '@id': SITE + '/#organization',
  name: ORG.name, alternateName: ['Kayron Global Tech', 'Kayron'],
  url: SITE + '/', logo: SITE + '/assets/brand/icon-512.png', image: SITE + '/assets/brand/share.jpg',
  slogan: 'Innovative Solutions for a Digital World',
  description: pages['index.html'].description,
  email: ORG.email, telephone: ORG.phone,
  address: { '@type': 'PostalAddress', streetAddress: ORG.street, addressLocality: ORG.city, addressRegion: ORG.region, addressCountry: ORG.country },
  openingHoursSpecification: [{ '@type': 'OpeningHoursSpecification', dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'], opens: '08:30', closes: '17:30' }],
  areaServed: [{ '@type': 'Country', name: 'Ghana' }, 'West Africa'],
  priceRange: 'GHS',
  founder: { '@type': 'Person', name: 'John Kombian', jobTitle: 'Founder & Chief Executive Officer', image: SITE + '/assets/team/john-kombian.jpg' },
  sameAs: [ORG.facebook],
  contactPoint: [{ '@type': 'ContactPoint', contactType: 'customer service', telephone: ORG.phone, email: ORG.email, areaServed: 'GH', availableLanguage: ['English'] }],
  knowsAbout: ['Custom software development', 'Website development', 'Mobile app development', 'Digital marketing', 'Branding', 'ICT consultancy', 'ICT training', 'Cloud hosting'],
  hasOfferCatalog: { '@type': 'OfferCatalog', name: 'Services', itemListElement: services.map(s => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: s.name, url: pageUrl(s.file) } })) }
};
const websiteLd = { '@context': 'https://schema.org', '@type': 'WebSite', '@id': SITE + '/#website', name: ORG.name, url: SITE + '/', publisher: { '@id': SITE + '/#organization' } };
const crumbs = (name, file) => ({ '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
  { '@type': 'ListItem', position: 1, name: 'Home', item: SITE + '/' },
  { '@type': 'ListItem', position: 2, name: file.parent[0], item: pageUrl(file.parent[1]) },
  { '@type': 'ListItem', position: 3, name, item: pageUrl(file.file) }] });
const faqLd = faq => ({ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) });

// ---------- old address -> official address ----------
const OLD = /https:\/\/kayron-global-tech\.onrender\.com/g;
for (const f of [...fs.readdirSync(ROOT).filter(f => f.endsWith('.html')), 'robots.txt']) {
  const s = read(f); if (OLD.test(s)) write(f, s.replace(OLD, SITE));
}

// ---------- existing pages ----------
const htmlFiles = fs.readdirSync(ROOT).filter(f => f.endsWith('.html'));
const generated = new Set([...services, ...products].map(x => x.file));
for (const f of htmlFiles) {
  if (f === 'admin.html' || generated.has(f)) continue;
  let html = read(f);
  if (pages[f]) html = setHead(html, { ...pages[f], url: pageUrl(f) });
  html = staticContacts(html);
  html = html.replace(/(<a href="https:\/\/www\.facebook\.com\/[^"]*") target="_blank" rel="noopener"/g, '$1');
  html = html.replace('We are based in Accra, Ghana.', 'We are based in Saboba, Northern Region, Ghana.');
  html = footerLinks(html);
  if (f === 'index.html') {
    html = setJsonLd(html, 'organization', orgLd);
    html = setJsonLd(html, 'website', websiteLd);
  }
  write(f, html);
}

// ---------- new pages, built from services.html ----------
const base = read('services.html');
const [headPart] = base.split('<main');
const footPart = base.slice(base.indexOf('</main>') + '</main>'.length);
function page({ file, title, description, ld, main }) {
  let head = setHead(headPart, { title, description, url: pageUrl(file) });
  head = head.replace(/<meta property="og:type" content="[^"]*">/, '<meta property="og:type" content="article">');
  head = head.replace(/\s*<script type="application\/ld\+json" data-seo="[^"]+">[\s\S]*?<\/script>/g, '');
  ld.forEach((d, i) => { head = setJsonLd(head, 'p' + i, d); });
  head = head.replace(' aria-current="page"', '');
  const foot = footPart.replace(' aria-current="page"', '');
  write(file, `${head}<main id="main" tabindex="-1" data-pn-main>\n${main}\n</main>${foot}`);
}
const cta = (h, text) => `<section class="ask"><div class="wrap ask-inner"><h2>${h}</h2><div><p>${text}</p><p class="actions"><a class="btn btn-orange" href="contact.html">Send us a message</a><a class="link" href="https://wa.me/${ORG.whatsapp.slice(1)}">WhatsApp 055 674 0151</a></p></div></div></section>`;
const related = (label, list) => `<nav class="related" aria-label="${label}"><h2>${label}</h2><ul>${list.map(x => `<li><a href="${x.file}">${esc(x.name)}</a></li>`).join('')}</ul></nav>`;
const faqHtml = faq => !faq || !faq.length ? '' : `<h2>Frequently asked questions</h2>\n<div class="faq">${faq.map(([q, a]) => `<details><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join('')}</div>`;
const contactLine = `<p class="contact-line">Call <a href="tel:${ORG.phone}">${ORG.phoneShow}</a>, WhatsApp <a href="https://wa.me/${ORG.whatsapp.slice(1)}">${ORG.whatsappShow}</a> or email <a href="mailto:${ORG.email}">${ORG.email}</a>. Our office in Saboba is open ${ORG.hours}.</p>`;

for (const s of services) {
  page({
    file: s.file, title: s.title, description: s.description,
    ld: [
      { '@context': 'https://schema.org', '@type': 'Service', name: s.name, serviceType: s.name, description: s.description, url: pageUrl(s.file),
        provider: { '@id': SITE + '/#organization', '@type': 'Organization', name: ORG.name, url: SITE + '/' }, areaServed: { '@type': 'Country', name: 'Ghana' } },
      crumbs(s.name, { ...s, parent: ['Services', 'services.html'] }),
      ...(s.faq ? [faqLd(s.faq)] : [])
    ],
    main: `<nav class="crumbs wrap" aria-label="Breadcrumb"><a href="services.html">All services</a></nav>
<section class="page-head wrap"><h1>${s.h1}</h1><p>${s.lead}</p><p class="actions"><a class="btn" href="contact.html">Ask for a quote</a><a class="link" href="portfolio.html">See our work</a></p></section>
<div class="wrap article-layout"><article class="prose">${s.body}
${faqHtml(s.faq)}
${contactLine}</article>
${related('Other services', services.filter(x => x !== s))}</div>
${cta('Ask us for a price', 'Describe the job in a few lines. We will come back with questions, then a clear quote.')}`
  });
}

for (const p of products) {
  const visit = p.url ? `<a class="btn" href="${p.url}">${p.trial ? 'Start your ' + esc(p.trial.toLowerCase()) : 'Open ' + esc(p.name)}</a>`
    : `<a class="btn" href="contact.html">Tell me when it opens</a>`;
  const app = { '@context': 'https://schema.org', '@type': 'SoftwareApplication', name: p.name, applicationCategory: p.category, operatingSystem: 'Web browser, Android, iOS, Windows, macOS',
    description: p.description, url: pageUrl(p.file), image: `${SITE}/assets/work/${p.shot}-desktop.webp`,
    publisher: { '@id': SITE + '/#organization', '@type': 'Organization', name: ORG.name, url: SITE + '/' } };
  if (p.price) app.offers = { '@type': 'Offer', price: p.price, priceCurrency: 'GHS', description: 'Starting price per month' };
  page({
    file: p.file, title: p.title, description: p.description,
    ld: [app, crumbs(p.name, { ...p, parent: ['Products', 'products.html'] })],
    main: `<nav class="crumbs wrap" aria-label="Breadcrumb"><a href="products.html">All software</a></nav>
<section class="page-head wrap"><h1>${esc(p.name)}</h1><p>${esc(p.tagline)} For ${esc(p.who.charAt(0).toLowerCase() + p.who.slice(1)).replace(/^ngos/i, 'NGOs')}</p><p class="actions">${visit}${p.deck ? `<a class="link" href="${p.deck}">See the presentation</a>` : ''}<a class="link" href="contact.html">Ask us a question</a></p></section>
<figure class="wrap big-shot"><img src="assets/work/${p.shot}-desktop.webp" alt="${esc(p.name)} on a computer screen" width="960" height="600" decoding="async"></figure>
<div class="wrap article-layout"><article class="prose">
<p class="intro">${esc(p.about)}</p>
<h2>What it does</h2>
<ul class="features">${p.features.map(x => `<li>${esc(x)}</li>`).join('')}</ul>
<h2>Price</h2>
${p.pricing ? `<p>${esc(p.pricing)} Prices are in Ghana cedis. <a href="contact.html">Contact us</a> if you have many branches or special needs.</p>` : `<p>The price depends on the size of your organisation. <a href="contact.html">Contact us</a> for a quote.</p>`}
<h2>Help from our team</h2>
<p>We build, host and support ${esc(p.name)} from our office in Saboba, Northern Region. We help you set it up, move your existing records across and train your staff. If you need something it does not cover, we also build <a href="custom-software-development-ghana.html">custom software</a>.</p>
${contactLine}</article>
${related('Our other software', products.filter(x => x !== p))}</div>
${cta(`Talk to us about ${esc(p.name)}`, 'Tell us about your organisation and how many people will use it.')}`
  });
}

// ---------- sitemap and server page list ----------
const all = ['index.html', 'about.html', 'services.html', ...services.map(s => s.file), 'products.html', ...products.map(p => p.file), ...products.filter(p => p.deck).map(p => p.deck), 'portfolio.html', 'contact.html', 'privacy.html'];
write('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${all.map(f => `  <url><loc>${pageUrl(f)}</loc><lastmod>${today}</lastmod></url>`).join('\n')}\n</urlset>\n`);
if (require.main === module) console.log(`Updated ${htmlFiles.length} pages, built ${services.length + products.length} new pages, sitemap has ${all.length} addresses.`);
