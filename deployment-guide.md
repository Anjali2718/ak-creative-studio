# Deployment Guide — AK Creative Studio

This is a static site — no build step required. Pick any option below.

---

## Option 1 — Run Locally (test before deploying)

**Easiest method (no install required):**
1. Unzip the project folder.
2. Double-click `index.html` — it opens directly in your browser.
3. Click through the nav links to confirm everything works.

**Recommended method (avoids relative-path quirks):**
```bash
cd ak-creative-studio
python3 -m http.server 8000
```
Then open `http://localhost:8000` in your browser.

Or with Node.js installed:
```bash
npx serve .
```

---

## Option 2 — Deploy to Netlify (recommended, free, fastest)

### A. Drag-and-drop (no Git required)
1. Go to [app.netlify.com/drop](https://app.netlify.com/drop)
2. Drag the entire `ak-creative-studio` folder onto the page.
3. Netlify auto-deploys and gives you a live URL (e.g. `random-name-123.netlify.app`) within seconds.
4. Go to **Site settings → Domain management** to add your custom domain (e.g. `akcreativestudio.com`).

### B. Via Netlify CLI
```bash
npm install -g netlify-cli
cd ak-creative-studio
netlify deploy --prod
```
When prompted for a publish directory, enter `.` (the current folder).

### C. Via GitHub integration (auto-deploys on every push)
1. Push this project to a new GitHub repository (see Option 3 below for Git steps).
2. In Netlify: **Add new site → Import an existing project → GitHub** → select your repo.
3. Build command: leave blank. Publish directory: `.` (root).
4. Click **Deploy site**.

### Connecting a real contact form on Netlify
Netlify can handle form submissions natively without a backend:
1. In `contact.html`, add `data-netlify="true"` and `name="contact"` to the `<form id="contact-form">` tag.
2. Add a hidden input: `<input type="hidden" name="form-name" value="contact" />`
3. Redeploy. Submissions will appear in **Netlify dashboard → Forms**.

---

## Option 3 — Deploy to GitHub Pages

### Step 1: Push the project to GitHub
```bash
cd ak-creative-studio
git init
git add .
git commit -m "Initial commit — AK Creative Studio website"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/ak-creative-studio.git
git push -u origin main
```

### Step 2: Enable GitHub Pages
1. Go to your repository on GitHub → **Settings → Pages**.
2. Under **Source**, select branch `main` and folder `/ (root)`.
3. Click **Save**.
4. Your site will be live within 1-2 minutes at:
   `https://YOUR-USERNAME.github.io/ak-creative-studio/`

### Step 3 (optional): Connect a custom domain
1. In **Settings → Pages → Custom domain**, enter `akcreativestudio.com`.
2. Add a `CNAME` file to the project root containing just your domain:
   ```
   akcreativestudio.com
   ```
3. At your domain registrar, add these DNS records:
   | Type | Name | Value |
   |---|---|---|
   | A | @ | 185.199.108.153 |
   | A | @ | 185.199.109.153 |
   | A | @ | 185.199.110.153 |
   | A | @ | 185.199.111.153 |
   | CNAME | www | YOUR-USERNAME.github.io |
4. Wait for DNS propagation (can take up to 24 hours), then enable **Enforce HTTPS** in GitHub Pages settings.

> ⚠️ GitHub Pages does not support server-side form handling. Use Formspree, Netlify Forms, or a similar third-party service for the contact form (see below).

---

## Option 4 — Deploy to Vercel

```bash
npm install -g vercel
cd ak-creative-studio
vercel --prod
```
Follow the CLI prompts (no build command needed — select "Other" as the framework preset).

---

## Connecting the Contact Form to a Real Backend

The form in `contact.html` currently only simulates submission via JavaScript. To make it functional, choose one:

### Formspree (works on any host, including GitHub Pages)
1. Sign up at [formspree.io](https://formspree.io) and create a new form — you'll get an endpoint like `https://formspree.io/f/abc123`.
2. In `contact.html`, change the form tag to:
   ```html
   <form id="contact-form" action="https://formspree.io/f/abc123" method="POST">
   ```
3. Remove or adjust the JS `preventDefault()` block in `script.js` for this form if you want a real page redirect, or keep it and use Formspree's AJAX/fetch API instead.

### Netlify Forms
See the Netlify section above — no external service needed if hosted on Netlify.

### EmailJS (client-side only, no backend)
1. Sign up at [emailjs.com](https://www.emailjs.com), connect an email service, and create a template.
2. Add the EmailJS SDK script to `contact.html` and call `emailjs.sendForm()` inside the form's submit handler in `script.js`.

---

## Connecting Real E-Commerce / Payments

Product cards in `design-store.html` and `ai-creations.html` are currently display-only. To accept real payments:

- **Gumroad** — easiest for digital products. Replace each product's link with your Gumroad product URL.
- **Lemon Squeezy** — similar to Gumroad, with better international tax handling.
- **Razorpay Payment Links** — best for India-based pricing in INR with UPI support.
- **Stripe Checkout** — for a more custom, branded checkout experience (requires minimal backend or Stripe's no-code Payment Links).

---

## Pre-Launch Checklist

- [ ] Replace all instances of `https://akcreativestudio.com` with your real domain
- [ ] Replace `hello@akcreativestudio.com` with a real, monitored email address
- [ ] Replace social media `#` placeholder links with real profile URLs
- [ ] Connect the contact form to Formspree, Netlify Forms, or EmailJS
- [ ] Connect product "Buy" links to Gumroad, Razorpay, or your chosen payment processor
- [ ] Replace blog `#` placeholder links with real article pages once written
- [ ] Add Google Analytics or Plausible tracking script before `</head>` on every page (optional)
- [ ] Run the site through [PageSpeed Insights](https://pagespeed.web.dev) and [W3C Validator](https://validator.w3.org) before going live
- [ ] Verify `sitemap.xml` and `robots.txt` reference your final live domain
- [ ] Submit `sitemap.xml` to Google Search Console after launch

---

## Support

This is a static handoff project — no ongoing build pipeline to maintain. Any standard text editor (VS Code recommended) is sufficient to make further edits to HTML, CSS, or JS files directly.
