# METALINK VISION — Website (Vue 3)

Vue 3 + Vue Router + Vite + Tailwind CSS v4 + Motion for Vue (`motion-v`, animations) + Lenis (smooth scroll) + Lucide (`lucide-vue-next`, icons).

## Run it

```bash
npm install
npm run dev          # http://localhost:5173
npm run build && npm run preview   # production build at http://localhost:4173
```

## Pages

| URL | Page |
|---|---|
| `/` | Home |
| `/features` | Platform Features (overview of all features) |
| `/ai-sales` | AI Sales CRM |
| `/ai-sales-intelligence` | AI Sales Intelligence & Analytics |
| `/marketing-ai` | Marketing AI Platform |
| `/solutions` | Problems We Solve (sales + marketing) |
| `/about` | About MetaLink Vision |

Pricing, Resources and the legal pages are not built yet; their links show a "coming soon" page for now.

**Hosting:** this is a single-page app, so the server must send `index.html` for every path
(e.g. `/ai-sales`). `npm run dev` and `npm run preview` already do this. On Netlify add a
`_redirects` file with `/* /index.html 200`; on Vercel add a rewrite of `/(.*)` to `/index.html`.

## Where things live

| What | File |
|---|---|
| Home page text (copied from metalink.vision) | `src/data/content.js` |
| Features-menu pages text + Features dropdown | `src/data/pages.js` |
| Page routes | `src/router.js` |
| Demo video URL (placeholder, replace later) | `DEMO_VIDEO_URL` in `src/data/content.js` |
| Logo / dashboard image | `public/images/` |
| Brand colours & fonts | `src/index.css` (`@theme`) |
| Home sections | `src/components/*.vue` (order set in `src/pages/HomePage.vue`) |
| Features-menu page template | `src/pages/FeaturePage.vue` + `src/components/page/*.vue` |
| Shared animation settings | `src/composables/motion.js` |

## How to test

1. **Desktop**: open http://localhost:5173 in Chrome. Scroll top to bottom: the dashboard tilts flat, cards fade in, the "How it works" line fills as you scroll.
2. **Mobile / tablet**: DevTools (Cmd+Opt+I) → device toolbar (Cmd+Shift+M). Check iPhone SE (375), iPhone 14 (390), iPad (768), and 1024 / 1440 widths. There should be no sideways scrolling.
3. **Dropdown menus (desktop)**: hover **Features** or **Solutions**. A panel drops down smoothly, the highlight pill slides between menu items, and moving between the two menus swaps the content. Esc or moving the mouse away closes it.
4. **Menu (mobile)**: tap ☰ → menu opens; tap Features / Solutions to expand the sub-list; tap a link → it closes and scrolls to the section.
5. **Hero diagram**: on desktop the input cards slide in from the left, lines draw into the glowing *AI Engine*, then flow out to the result cards with a moving pulse. On phones and tablets the same cards stack above and below the engine. Copy lives in `hero` / `heroFlow` in `src/data/content.js`.
6. **Hover effects**: move the mouse over the Book a free demo button (it follows the cursor slightly), the hero diagram cards (they lift), and any card (soft light follows the cursor).
7. **Smooth scroll**: scroll with mouse wheel or trackpad. It should glide, and the thin teal bar under the menu shows how far down the page you are.
8. **Video**: click the play button in "See METALINK VISION in action", and the demo video plays with controls.
9. **Platform tabs**: "Complete Revenue Growth Ecosystem" switches tabs on its own every 6 s; clicking a tab stops the auto-switching.
10. **Form**: submit empty, and the browser blocks it on required fields. Fill everything and tick consent to see the "Thank you!" message, then "Send another request" resets it. (No data is sent yet: see the TODO in `Contact.vue`.)
11. **Cookie banner**: appears bottom-left after about 1 s. Accept or Reject hides it. To see it again, run `localStorage.removeItem('mlv-cookie-consent')` in the console and reload.
12. **Reduced motion**: macOS System Settings → Accessibility → Display → Reduce motion. Reload and the movement is toned down.
13. **Features dropdown (desktop)**: hover **Features**. The panel shows "The MetaLink Vision Platform", *Overview of all features*, *Book a free demo*, six cards (AI Sales CRM, AI Sales Intelligence, Marketing AI, Solutions, Platform Overview, About MetaLink Vision), *Problems we solve*, *Why MetaLink Vision* and *Talk to sales*. Click any card and the page fades over to it without a reload.
14. **Features pages**: open each URL in the table above. Check that:
    - the title rises in word by word, and the screenshot tilts flat as you scroll;
    - the bar under the hero sticks below the menu, highlights the section you are reading, and glides to a section when clicked (on phones it scrolls sideways);
    - on split sections the heading stays in place on the left while the cards scroll (desktop);
    - the "Book a free demo" buttons glide to the form, and the form already has that page's product selected;
    - on `/solutions`, hovering a problem card turns its "We solve it" panel dark;
    - "Features" in the menu shows a small dot while you are on any Features page.
15. **Lighthouse**: DevTools → Lighthouse → Mobile → Analyze (run it on `npm run preview`, not dev).

## Previous React version

`react-version-backup.tar.gz` holds the React source this was converted from. Delete it once you no longer need it.

## Security & privacy notes

- **Fonts** are served from this site (`@fontsource`), not Google Fonts, so no visitor data goes to Google before cookie consent.
- **Content Security Policy** is added to the production build in `vite.config.js`. If you add a new outside service (real video host, analytics, chat widget), add its domain there or it will be blocked.
- **Also set these as server headers when hosting** (they can't be set from the page): `X-Frame-Options: DENY` (or CSP `frame-ancestors 'none'`), `Strict-Transport-Security`, `X-Content-Type-Options: nosniff`.
- **Contact form** limits field lengths in the browser. When it is connected to the CRM, the server must validate every field again and rate-limit submissions.
- **Before launch:** build the Privacy Policy, Terms and Cookie Policy pages. The form's consent box links to them, and right now they show "coming soon".
- Check dependencies any time with `npm audit` (currently 0 known vulnerabilities).
