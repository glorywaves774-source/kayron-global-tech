KAYRON GLOBAL TECH SERVICES — WEBSITE + ADMIN MVP

Public pages: Home, About, Services, Products, Work (portfolio), Contact, Privacy notice.

DESIGN
Plain, flat design in the logo's navy, blue and orange, set in Archivo (stored in assets/fonts, SIL Open Font License). All public pages use one stylesheet, assets/site.css; assets/phone-nav.js runs the phone menu and assets/theme.js the light/dark switch in the footer. The admin uses styles.css, mobile.css and admin.css. Logos and icons are in assets/brand/.
The software list on the home page and the prices in it are written in index.html; change them there as well as in tools/seo-content.js.
Private admin: /admin.html
Backend: Node.js built-in HTTP server; JSON data store; password-protected admin session.

LOCAL RUN
1. Install Node.js 20 or later.
2. Copy .env.example to .env and set ADMIN_PASSWORD and SESSION_SECRET.
3. Export those variables in your shell (or configure them in your hosting provider).
4. Run: npm start
5. Open http://localhost:3000 and http://localhost:3000/admin.html

CONTACT ENQUIRIES
The contact form now submits to /api/enquiries and stores enquiries in DATA_DIR/site-data.json. For automatic email notifications, configure RESEND_API_KEY and EMAIL_FROM with a sender address verified in your Resend account. Notifications are sent to info@kayronglobaltech.com. Enquiries remain stored if email delivery is not configured or fails.

PORTFOLIO
Projects added in the admin dashboard appear on the public Work page (/portfolio.html), newest first, via the read-only /api/projects endpoint. Project links must be http:// or https:// addresses; an address typed without a scheme gets https:// added. On first start, the projects in portfolio-seed.json are imported once if the portfolio is empty; after that, the admin dashboard is the only place projects are managed (deleted projects are not re-imported). If no projects exist, the page shows a "case studies coming soon" message with a contact button.

CONTACT DETAILS
Phone, WhatsApp and address shown on the Contact page and footer come from assets/config.js. Leave a value empty to hide it.

CONTENT UPDATES
content-updates.json holds one-time updates (project details, testimonials). Each has an id and is applied once on start-up; later admin edits are never overwritten. Projects can also be edited in the admin (Edit button).

MOVED APPS
link-moves.json maps an app's old host to its new one (for example Render to AWS). On start-up, saved project links that use an old host are switched to the new one.

TESTIMONIALS
Add real client quotes (with permission) in the admin dashboard. They appear on the home page under "Trusted by"; the testimonials block stays hidden until at least one exists.

SEARCH ENGINES AND SHARING
The site's one official address is https://kayronglobaltech.com (Render already forwards www to it). Every page's canonical tag, link-preview tags, sitemap.xml and robots.txt use it. server.js sends a permanent (301) redirect from kayron-global-tech.onrender.com and www.kayronglobaltech.com to the same page on kayronglobaltech.com, so Google only sees one address (set SITE_URL to change it; REDIRECT_HOSTS adds more hosts, comma-separated).
Service pages (e.g. custom-software-development-ghana.html) and product pages (e.g. churchplus.html) are built by tools/build-seo.js from tools/seo-content.js, which also sets page titles and descriptions, the business details for Google (structured data), the phone/address in the footer and sitemap.xml. The server runs it automatically every time it starts, so a deploy is all that is needed after editing tools/seo-content.js (you can also run it by hand: node tools/build-seo.js).

SECURITY NOTES
The server only serves the public pages, /assets/, robots.txt and sitemap.xml; every other path gets the branded 404 page. The contact form limit counts each visitor separately using Cloudflare's CF-Connecting-IP header on Render, and a hidden spam-trap field quietly drops bot submissions.

WHATSAPP BUTTON
The floating WhatsApp button uses the whatsapp number in assets/config.js. Empty the number to hide the button.

ADMIN DASHBOARD
Set ADMIN_PASSWORD and SESSION_SECRET before launch. Admin can review enquiries and update their status, add/delete portfolio projects, and edit the four service names and descriptions. Admin login is at /admin.html. Use a long unique password; never publish the .env file or secrets.

RENDER DEPLOYMENT
The included render.yaml defines a Node web service and a persistent disk mounted at /var/data. Create a Render Blueprint from this repository, set ADMIN_PASSWORD, RESEND_API_KEY and EMAIL_FROM in the Render dashboard, then deploy. Persistent disk is required to retain JSON data across deploys/restarts. Confirm the current Render plan supports persistent disks before deployment.

IMPORTANT LIMITATIONS / LAUNCH CHECKLIST
- This is a lightweight first backend release using a JSON file store, suitable for a small initial site. For larger workloads or multiple server instances, migrate to managed PostgreSQL.
- Configure Resend and verify the sender domain before expecting automatic email notifications.
- Review the privacy notice (privacy.html) and add social links before public launch.
- Configure DNS/domain, HTTPS, backups, monitoring and spam protection review.
- Admin cookies use HttpOnly and SameSite protections. Deploy behind HTTPS and use a strong unique admin password and secret.
