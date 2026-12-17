# METALINK VISION — Marketing Website

Redesigned marketing website for **METALINK VISION**, the AI-powered CRM, sales and marketing automation platform. It is a fast, animated single-page app (Vue 3 + Vite), currently deployed on **Render** as a static site.

This repository is ready to hand over: copy it into a branch of the main codebase, review, then merge into the live site.

---

## At a glance

| | |
|---|---|
| **Stack** | Vue 3 (`<script setup>`), Vue Router 4, Vite 8, Tailwind CSS v4 |
| **Animation** | Motion for Vue (`motion-v`), Lenis smooth scrolling |
| **Icons / fonts** | Lucide (`lucide-vue-next`); Playfair Display (headings), Inter (body), Poppins (small UI labels), all self-hosted via `@fontsource` |
| **Output** | Static files in `dist/` (no server code) |
| **Node** | `^20.19` or `>=22.12` (required by Vite 8) |
| **Hosting** | Render static site, see [`render.yaml`](render.yaml) |
| **Licences** | All dependencies, icons and fonts are MIT / ISC / OFL (free for commercial use). Logo and screenshots in `public/images/` belong to METALINK VISION. |

---

## Run it locally

```bash
npm install
npm run dev        # http://localhost:5173 (hot reload)
npm run build      # production build into dist/
npm run preview    # serve dist/ at http://localhost:4173
npm run lint       # oxlint
```

---

## Pages

| URL | Page | Source |
|---|---|---|
| `/` | Home | `src/pages/HomePage.vue` |
| `/features` | Platform features (overview) | `FeaturePage.vue` + `pages.features` |
| `/ai-sales` | AI Sales CRM | `FeaturePage.vue` + `pages.aiSales` |
| `/ai-sales-intelligence` | AI Sales Intelligence & Analytics | `FeaturePage.vue` + `pages.salesIntelligence` |
| `/marketing-ai` | Marketing AI platform | `FeaturePage.vue` + `pages.marketingAi` |
| `/solutions` | Problems we solve | `FeaturePage.vue` + `pages.solutions` |
| `/about` | About METALINK VISION | `FeaturePage.vue` + `pages.about` |
| `/pricing` | Starter, Growth and Scale plans (price on request) with a feature comparison and the contact form | `PricingPage.vue` + `pricing` in `content.js` |
| `/privacy`, `/cookies`, `/terms`, `/acceptable-use`, `/dpa`, `/security`, `/legal/data-protection`, `/legal/integrations` | Legal pages, word for word from metalink.vision (17-18 Nov 2026 versions) | `LegalPage.vue` + `src/data/legal/*.json` |
| `/privacy-policy`, `/cookie-policy`, `/terms-of-service`, `/gdpr`, `/contact` | Redirects (same as the live site; `/contact` goes to the home page form) | `router.js` |
| anything else | "Page not found" | `src/pages/NotFoundPage.vue` |

The main menu has no links to unbuilt pages. **Insights** opens the MetaLink blog in a new tab.

### Legal pages

`LegalPage.vue` renders all eight policies from `src/data/legal/<slug>.json` (each section is plain HTML: p, ul, li, h3, table, dl, a, mark). Text was copied from metalink.vision and checked word for word. Each policy's text is loaded only when its page opens. Desktop has a sticky contents list that follows the section in view; phones get an "On this page" drop-down. Links like `/privacy#13-data-retention` open at that section. The Cookie Policy has a "Manage cookie settings" button that opens the cookie banner. Page titles and descriptions match the live site (`src/data/legal/index.js`).

### Scroll animations

Each home section enters differently so scrolling never repeats the same move. All of it is toned down for visitors with "reduce motion" on (motion-v `MotionConfig` plus CSS media queries).

| Where | Effect | Code |
|---|---|---|
| Section headings | Words rise out of a blur one by one | `SectionHeading.vue` |
| Less manual work | Tool chips drop in scattered; platform card slides in; pillars spring in; arrow nudges | `Trusted.vue` |
| Demo video | Grows from 85% to full size as it scrolls into view | `VideoShowcase.vue` |
| Features | Cards tip up from a 3D tilt | `SwipeRow effect="tilt"` |
| How it works | Timeline fills on scroll (desktop); auto-advancing stepper (phones) | `HowItWorks.vue` |
| Industries | Spring pop-in | `SwipeRow effect="pop"` |
| Results | Stat cards flip in, counters run, a scan light sweeps the panel | `Results.vue` |
| Insights | Cards come into focus; images wipe up and settle from a zoom | `SwipeRow effect="focus"`, `Insights.vue` |
| Closing banner | Grows as it scrolls in, with a light sheen | `CtaBand.vue` |
| Contact | Text and form slide in from opposite sides | `Reveal from="left/right"` |

Card effects live in `effects` in `src/composables/motion.js`; `Reveal` takes `from="up|left|right|zoom|blur"`.

### Home page sections (in order)

Copy rule: home cards are a title plus **one short line** (about 10 words). Longer explanations belong on the feature pages. Long card lists use `SwipeRow.vue`: a swipe carousel with dots on phones, a normal grid from `sm` (or `md`) up.

| Section | Component | What it does |
|---|---|---|
| Hero | `Hero.vue` (+ `HeroEngine`, `HeroFlowCard`, `HeroTicker`) | Headline, CTAs, and an animated diagram around the **MetaLink Vision Platform** hub (logo mark). The six cards are the Features-menu items (`featureMenu` in `pages.js`) and link to their pages. A live ticker under the hub cycles the AI features at work (`heroFlow.tasks` in `content.js`). Side-by-side from 1280px, stacked on tablets. On phones the hub comes first, then the six items as a compact 3 x 2 icon grid. |
| Less manual work | `Trusted.vue` | Copy + benefits on the left; "Today: five tools" vs "One platform" before/after on the right. |
| Demo video | `VideoShowcase.vue` | Product walkthrough (`public/videos/metalink-demo.mp4`, 6:45, ~65 MB) with its opening frame as the cover (`public/images/demo-poster.jpg`). Starts playing muted when at least 60% of it is on screen and pauses when it scrolls away above or below (or the tab is hidden). "Tap for sound" unmutes. If the visitor pauses it, it stays paused until they scroll away and back. No autoplay with reduced motion or data saver on: a play button is shown instead, and nothing downloads until then. |
| Why choose | `Features.vue` | Feature cards (title + one line). Swipe row on phones. |
| How it works | `HowItWorks.vue` | Desktop: timeline that fills on scroll. Phones/tablets: numbered stepper showing one step at a time, auto-advancing every 3.5 s while on screen until tapped. |
| Industries | `Industries.vue` | Industry cards. Swipe row on phones. |
| Results | `Results.vue` | Four counters that count up once in view (`results.stats`: product facts, not customer claims), then benefit chips. |
| Insights | `Insights.vue` | Three CRM articles from the MetaLink blog (`insights` in `content.js`, images in `public/images/insights/`); links open metalink.blog in a new tab. Swipe row below 768px. |
| Closing banner | `CtaBand.vue` | Coral-red CTA band (also used on Features pages). |
| Contact | `Contact.vue` | Demo / sales request form (see **Before launch**). |

---

## Project structure

```
index.html                 Page shell, default <title> and meta description
render.yaml                Render static-site settings (build, rewrites, headers)
vite.config.js             Vite + Vue + Tailwind; adds the Content Security Policy to production builds
public/                    Served as-is: favicon, logo, dashboard screenshots
src/
  main.js                  App entry, fonts, global CSS
  router.js                Routes + per-page <title>/<meta description>
  App.vue                  Layout, page transitions, smooth scrolling, #hash scrolling
  index.css                Tailwind theme: brand colours, fonts, buttons, keyframes
  data/
    content.js             ALL home page copy (hero, sections, nav, contact options)
    pages.js               ALL Features-menu page copy + the Features dropdown
  pages/                   HomePage, FeaturePage (template for all feature pages), PricingPage, LegalPage, NotFoundPage
  components/              Home sections, Navbar, Footer, CookieBanner, shared helpers
    page/                  Building blocks for FeaturePage (hero, sticky table of contents, sections, blocks, timeline)
  composables/motion.js    Shared easing, fade/stagger presets, scroll helpers
```

### Conventions

- **Copy lives in data files, not components.** Change text in `src/data/content.js` (home) or `src/data/pages.js` (feature pages); components only handle layout and animation.
- **Design language** follows the MetaLink blog (metalink.blog/insight): serif headlines, pill buttons, small coral section labels (`eyebrow` utility), rounded-3xl cards, generous spacing; colours stay MetaLink teal/cyan.
- **Brand colours** are tokens in `src/index.css` (`@theme`): deep teal `teal-900 #00404d`, logo cyan `brand-400 #00c2d1`, `brand-600 #007a86`, and coral accent `coral-600 #c2412c`. Use the tokens, not hex values.
- **Paragraphs are left-aligned** site-wide (no justification or hyphenation) for readability.
- **Links**: use `AppLink.vue`. It routes internal pages without a reload, leaves `#anchors` and `mailto:` as normal links, opens external `https://` links (the blog) in a new tab, and on the not-found page sends `#contact` to `/#contact`.
- **Scrolling** goes through `scrollToTarget()` in `composables/motion.js` so it works with Lenis and the fixed header.
- **Motion** respects the visitor's "reduce motion" setting site-wide (`MotionConfig` in `App.vue` + CSS media query).
- **Adding a feature page**: add an object to `pages.js` (`meta`, `hero`, `sections`, `cta`, `interest`), export it in `pages`, and add one `page('/url', 'key')` line in `router.js`.

---

## Deployment (Render)

The site is a **Render Static Site**:

| Setting | Value |
|---|---|
| Build command | `npm ci && npm run build` |
| Publish directory | `dist` |
| Environment | `NODE_VERSION = 22.12.0` |
| Rewrite rule | `/*` → `/index.html` (**required**: without it, opening `/ai-sales` directly returns 404) |
| Headers | `X-Frame-Options`, `X-Content-Type-Options`, `Referrer-Policy`, `Strict-Transport-Security`, `Permissions-Policy`; long cache on `/assets/*` |

All of this is written down in [`render.yaml`](render.yaml). If the Render service was created by hand in the dashboard, check its **Redirects/Rewrites** and **Headers** tabs match. To manage it from the file instead, create a Blueprint from this repo in Render.

Each push to the connected branch triggers a new deploy.

On another host, the same rules apply: build with `npm run build`, serve `dist/`, and rewrite unknown paths to `/index.html` (Netlify: `_redirects` with `/* /index.html 200`; Vercel: rewrite `/(.*)` to `/index.html`).

---

## Before launch (open items for the main codebase)

1. **Connect the contact form.** `src/components/Contact.vue` (`onSubmit`, marked `TODO`) currently fakes a 700 ms delay and shows "Thank you". POST the form data to the CRM lead endpoint. The server must validate every field again and rate-limit; the browser only checks lengths and a honeypot (`website` field).
   If the endpoint is on another domain, add it to `connect-src` (and `form-action` if posting directly) in the CSP in `vite.config.js`.
2. **Consider hosting the demo video on a CDN.** The real walkthrough is in `public/videos/` (~65 MB, under GitHub's 100 MB limit). It works as is; for faster starts, a video host or CDN is better. If moved, update `DEMO_VIDEO_URL` in `src/data/content.js` and `media-src` in the CSP (`vite.config.js`).
3. **Legal pages: resolve the `[TO CONFIRM]` markers.** The eight policies are copied word for word from metalink.vision, including 10 `[TO CONFIRM]` placeholders the live site still shows (highlighted in yellow). Get them confirmed by whoever owns the policies, then edit `src/data/legal/<slug>.json`. If the live wording changes, update these files to match.
4. **Pricing amounts.** `/pricing` shows "Price on request" for every plan, as the live site does. Add figures in `pricing.plans` in `content.js` if that changes.
5. **Analytics / marketing tags.** None are loaded. The cookie banner stores consent in `localStorage` (`mlv-cookie-consent`: `{ functional, analytics, marketing, version, at }`) and treats Global Privacy Control as a refusal of analytics and marketing. Load any tag only after checking that value, and add its domains to the CSP.

---

## Security & privacy

- **Content Security Policy** is injected into `index.html` at build time (`vite.config.js`). It allows only this site's own scripts, styles, fonts and images, plus the demo-video host. New third-party services must be added there or they will be blocked.
- **Security headers** that cannot be set from the page are set by Render (see Deployment).
- **Fonts are self-hosted**, so no visitor data goes to Google before consent.
- **No secrets** are in this repo, and none are needed to build it.
- Run `npm audit` before merging (0 known vulnerabilities at handover).

---

## QA checklist

Run on `npm run build && npm run preview`:

1. **Responsive**: 320, 360, 375, 414, 768, 1024, 1280, 1440, 1920 px on every page. No sideways scrolling (checked automatically at handover).
2. **Hero**: the six Features-menu cards slide in, lines draw into the hub and pulses flow out, the ticker under the hub changes every ~2.6 s, and each card opens its page. Below 1280px the diagram is stacked.
3. **Navigation**: Features dropdown (desktop hover / click, Esc closes), mobile menu opens, locks scroll and closes on navigation. Page changes fade without a reload.
4. **Anchors**: every "Book a free demo" / "Talk to sales" glides to the form, including from a feature page and from a legal or not-found page (goes to the home page form).
5. **Feature pages**: sticky "on this page" bar highlights the section in view; the contact form has that page's product preselected.
6. **Form**: empty submit is blocked; a full submit shows "Thank you!"; "Send another request" resets it.
7. **Cookie banner**: appears after ~1 s on first visit; Accept / Reject / Settings work; footer "Cookie settings" reopens it. Reset with `localStorage.removeItem('mlv-cookie-consent')`.
8. **Reduced motion** (OS setting): movement is toned down, content still appears.
9. **Video**: scroll to it and it plays muted; scroll past or back up and it pauses; "Tap for sound" turns sound on.
10. **Deep links**: open `/ai-sales`, `/pricing` and `/#contact` directly in a new tab on the deployed site.
11. **Lighthouse** (mobile) on the preview build.
