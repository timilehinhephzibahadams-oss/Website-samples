# Adams Oluwatimilehin — Design Showcase

One link to send any client: live website design concepts across 20 sectors.
Clients open a design, shop it like a real customer (working cart, chatbot,
quiz, checkout demo), and tap **“I want something like this”** to start a project.

**Positioning:** Stores that convert. Ads that scale.

## What's inside (Batches 1–2)

| Route | Design | Sector | Signature features |
|-------|--------|--------|--------------------|
| `/` | Showcase hub | — | Gallery of all 20 sectors, filters, search, curated pair links (`?pick=beauty,candles`), pair-link builder, assistant |
| `/fashion/` | **VELORA** | Fashion clothing | Editorial layout, style-finder quiz, stylist chatbot (Vera) |
| `/beauty/` | **LUMIA Skin** | Beauty & skincare | Skin quiz → personalised ritual, skin-coach chatbot (Mia) |
| `/candles/` | **Ember & Oak** | Home, candles & fragrance | Scent finder, Candle Club subscription, scent-guide chatbot (Wren) |
| `/jewellery/` | **AURELLE** | Jewellery | Dark luxury, gift finder, concierge chatbot (Céleste) |
| `/clothing/` | **KOVA Studio** | Clothing & streetwear | Bold drop-culture label, drop-finder quiz, fit chatbot (Kai) |
| `/home-decor/` | **Haven & Hue** | Home decor & furniture | Warm interiors store, room-finder quiz, stylist chatbot (Maya) |
| `/games/` | **PIXELFORGE** | Games & gaming gear | Dark neon gaming store, setup-finder quiz, gear chatbot (Nova) |

The remaining sectors (hair & wigs, supplements, activewear, pet, food/coffee,
baby & kids, gadgets, furniture, restaurant, clinic, real estate, hotel,
coaching, law/accounting, SaaS/AI, salon) appear on the hub as **coming soon**
cards and get built in later batches.

Every demo is a full store: announcement bar, nav, hero, collections, 12
products with variants, quick-view, working cart drawer with free-shipping
progress, search/filter/sort, wishlist, reviews, FAQ, newsletter capture,
demo checkout with order confirmation, and a scripted sector chatbot that
recommends products, adds to cart, answers shipping/returns/sizing questions
and captures leads (stored in the visitor's `localStorage` under
`showcase-leads`).

> **Honesty note:** these are concept builds that demonstrate capability.
> Each demo footer carries a small “Concept design by Adams Oluwatimilehin”
> note. Present them as design concepts, not past client work.

## Tech

Plain **HTML/CSS/JavaScript** — no build step, no dependencies. This was
chosen deliberately for Batch 1: it deploys anywhere for free, loads fast on
a phone from a DM link, and every push is live in seconds. A shared engine
(`assets/js/engine.js` + `assets/css/engine.css`) powers cart / chatbot /
quiz / quick-view / lead capture for every demo; each demo themes it with CSS
variables and its own layout, fonts and copy, so no two sites look related.
Photography is served from Unsplash's image CDN (every URL verified).

```
index.html                  Showcase hub
assets/css/hub.css          Hub styles
assets/css/engine.css       Shared store components (themed per demo)
assets/js/config.js         ← EDIT ME: WhatsApp number
assets/js/hub.js            Gallery data, filters, pair links, assistant
assets/js/engine.js         Cart, chatbot, quiz, checkout, lead capture
fashion/  beauty/  candles/  jewellery/  clothing/  home-decor/  games/
  index.html                Brand page (layout + copy + theme variables)
  data.js                   BRAND object: products, quiz, chatbot intents, reviews, FAQs
```

## Run locally

No build step. Either open `index.html` in a browser, or serve it (recommended,
so relative routes behave exactly like production):

```bash
cd design-showcase
python3 -m http.server 8000
# open http://localhost:8000
```

## Set the WhatsApp number (important)

Open `assets/js/config.js` and fill in one line:

```js
WHATSAPP_NUMBER: "2348012345678", // international format, digits only, no +
```

- **Empty** (current): every “I want something like this” button opens a
  lead-capture form (name / contact / what they sell), saved to `localStorage`.
- **Filled in**: the same buttons open WhatsApp with a pre-filled message
  naming the design, e.g. *“Hi Adams, I saw the LUMIA Skin design in your
  showcase and I want something like this for my business.”*

## Deploy (free)

### Vercel (recommended)
1. Push this repo to GitHub.
2. In Vercel: **Add New → Project → Import** the repo.
3. Framework preset: **Other**. No build command, output directory: root.
4. Deploy. Every future `git push` redeploys automatically.
5. Optional: add a custom domain in Project → Settings → Domains.

### GitHub Pages (alternative)
Repo → Settings → Pages → Deploy from branch `main`, folder `/ (root)`.

## Using it in outreach

- **Full gallery:** send the hub link. “Here are design concepts I've built
  across 20 sectors — open any of them, they're fully working stores.”
- **Curated pair:** use the hub's “Send a client 2 designs” builder, or craft
  the URL yourself: `https://your-domain/?pick=beauty,candles`
  (slugs: `fashion`, `beauty`, `candles`, `jewellery`, `clothing`, `home-decor`, `games`). The client sees only
  those two, with a link to the full gallery.
- **DM script:** “I picked 2 designs that fit your brand — take a look and
  tell me which direction you like.”

## Adding more sites

1. Copy a demo folder (e.g. `candles/`) to the new slug (e.g. `hair/`).
2. Rewrite `index.html`: new brand, fonts, CSS-variable palette, layout, copy.
   Keep the engine hooks: `#filter-bar`, `#search-input`, `#sort-select`,
   `#product-grid`, `#reviews-grid`, `#faq-list`, `.newsletter-form`,
   `data-cart-open` + `.cart-count`, `data-open-quiz`, `.want-like-this`
   buttons with `data-design`, and the footer concept note.
3. Rewrite `data.js` with the new `BRAND` object (12 products, quiz with tags
   matching product tags, 8+ chatbot intents, 3 reviews, 6 FAQs).
4. In `assets/js/hub.js`, flip that sector's entry to `live: true` and add
   `brand`, `img` and `href: "hair/"`.
5. Verify every Unsplash image URL returns 200, then push.

## Quality gate per site

Unique brand/fonts/palette · real copy, no placeholder text · 12 products with
realistic prices · chatbot with 10+ intents + lead capture · cart/quiz flow
works on mobile · reviews, FAQ, shipping/returns · “I want something like
this” CTA · concept-design footer note · fast load, no broken links.
