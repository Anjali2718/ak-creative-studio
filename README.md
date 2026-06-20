# AK Creative Studio — Website

A complete, static, deployable multi-page website for **AK Creative Studio**, the creator brand of **Anjali Kolambkar** — designer, AI &amp; data engineer, and digital product seller based in Vadodara, Gujarat, India.

No build tools, no frameworks, no dependencies. Pure HTML5, CSS3, and vanilla JavaScript.

---

## 📁 Project Structure

```
ak-creative-studio/
├── index.html                  Homepage
├── about.html                  Founder story, credentials, timeline
├── design-store.html           Template & digital product catalog
├── ai-creations.html           AI-generated asset marketplace
├── tool-reviews.html           Individual tool reviews (Canva, Claude, etc.)
├── comparisons.html            Head-to-head tool comparisons
├── blog.html                   Blog article listing
├── services.html                Freelance services & pricing
├── resources.html              Free resource hub / lead magnets
├── contact.html                Contact form & info
├── privacy-policy.html         Legal — privacy policy
├── affiliate-disclosure.html   Legal — affiliate disclosure
├── robots.txt                  Search engine crawl rules
├── sitemap.xml                 XML sitemap for SEO
├── README.md                   This file
├── deployment-guide.md         Step-by-step deployment instructions
└── assets/
    ├── css/
    │   └── style.css           Single shared stylesheet (all pages)
    ├── js/
    │   └── script.js           Single shared JavaScript file (all pages)
    └── images/
        ├── anjali-founder.png  Founder photo (used across site)
        └── favicon.svg         Site favicon
```

12 HTML pages · 1 CSS file · 1 JS file · fully responsive · zero dependencies.

---

## ✨ Features

- **Fully responsive** — mobile-first breakpoints at 768px and 980px
- **Consistent design system** — CSS custom properties (variables) for colors, spacing, radius, shadows
- **Working internal navigation** — every nav link, footer link, and breadcrumb resolves to a real page
- **SEO metadata on every page** — unique title, meta description, canonical URL, Open Graph tags, Twitter Card tags
- **Mobile navigation menu** — hamburger toggle with JS-driven open/close
- **Filterable grids** — Design Store, AI Creations, Tool Reviews, and Blog support category filtering via `data-filter` attributes
- **FAQ accordions** — used on Services and Contact pages
- **Working contact form** — client-side validated, simulated submission with confirmation message (see note below on backend)
- **Newsletter signup forms** — present on Home, Store, AI Creations, Reviews, Blog, and Resources pages
- **Founder branding throughout** — Anjali's photo and credentials appear on the homepage hero and About page
- **Accessible markup** — skip-link, `aria-label`/`aria-current` on nav, semantic landmarks (`header`, `main`, `footer`, `nav`)

---

## 🎨 Design System

| Token | Value | Usage |
|---|---|---|
| `--accent` | `#5B4CF5` | Primary brand purple |
| `--ink` | `#0A0A0F` | Primary text / dark backgrounds |
| `--canvas` | `#FAFAF8` | Page background |
| `--surface` | `#F2F2EE` | Alternate section background |
| `--green` | `#1D9E75` | Success states, high ratings |
| `--gold` | `#C9A84C` | Star ratings, mid-tier badges |

Fonts: **Playfair Display** (headlines, serif) + **Inter** (body, UI) — loaded via Google Fonts in `style.css`.

---

## ⚠️ Important Notes Before Going Live

1. **No backend is wired up.** The contact form and newsletter signup forms are client-side only — they simulate a submission with a JS `setTimeout` and show a success message, but **do not actually send email or store data**. See `deployment-guide.md` for how to connect a real form handler (Formspree, Netlify Forms, etc.).
2. **Placeholder commerce.** Product "Buy" actions are visual only — there is no real shopping cart or payment processor connected. Wire up Gumroad, Lemon Squeezy, Razorpay, or Stripe Checkout links before launch.
3. **Placeholder contact details.** Email (`hello@akcreativestudio.com`) and social links (`#`) in the footer/contact page are placeholders — replace with real values.
4. **Domain in metadata.** All canonical URLs and Open Graph tags reference `https://akcreativestudio.com` — update every occurrence (`Ctrl+Shift+F` find-and-replace across the project) once you've registered your actual domain.
5. **Blog articles are listings only.** `blog.html` links to `#` placeholders for individual posts — you'll need to create individual article pages or a CMS-driven blog as you publish real content.

---

## 🛠 Tech Stack

- HTML5 (semantic markup)
- CSS3 (custom properties, Grid, Flexbox — no preprocessor required)
- Vanilla JavaScript (ES5+/ES6, no framework, no build step)
- Google Fonts (Inter, Playfair Display)

No npm, no bundler, no compilation step. Open `index.html` in a browser and it works.

---

## 📄 License

This codebase was generated for Anjali Kolambkar / AK Creative Studio for private commercial use. All design and content within may be used, modified, and deployed freely for this business.
