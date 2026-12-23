# ICSDC Strapi CMS — Claude Notes

This file is read automatically by Claude Code at session start.

**AGENT RULE: After completing any task, update this file immediately.** Add new collections, new components, schema changes, seed patterns, and any gotchas. Keep it comprehensive so any agent can pick up the project cold.

---

## ⚠️ Critical: Correct Component Field Names

These are the **exact** field names required by each `ds.*` component.
Using wrong names causes silent save + failed publish (validation error on publish).

### `ds.cta-link` — Button / CTA link
| Field | Type | Required | ✅ Correct | ❌ Wrong (never use) |
|-------|------|----------|-----------|----------------------|
| `text` | string | yes | `{ text: 'Get Started', link: '/contact' }` | `label`, `name`, `title` |
| `link` | string | yes | | `url`, `href`, `path` |

```js
// ✅ CORRECT
heroCtaPrimary: { text: 'Explore Plans', link: '#plans' }

// ❌ WRONG — saves but fails publish with ValidationError
heroCtaPrimary: { label: 'Explore Plans', url: '#plans' }
```

---

### `ds.cta-band` — CTA banner section
| Field | Type | Required | ✅ Correct | ❌ Wrong (never use) |
|-------|------|----------|-----------|----------------------|
| `title` | string | yes | `title: 'Get Started Today'` | `heading`, `name` |
| `description` | text | no | `description: 'Subtitle text'` | `subtext`, `subtitle`, `body` |
| `ctaPrimary` | ds.cta-link | no | `{ text: '...', link: '...' }` | |
| `ctaSecondary` | ds.cta-link | no | `{ text: '...', link: '...' }` | |

```js
// ✅ CORRECT
ctaBand1: {
  title: 'Ready to get started?',
  description: 'Supporting subtext here.',
  ctaPrimary:   { text: 'Primary CTA',   link: '/contact' },
  ctaSecondary: { text: 'Secondary CTA', link: 'tel:+919810958857' }
}
```

---

### `ds.icon-card` — Icon + title + description card
| Field | Type | Required | Note |
|-------|------|----------|------|
| `title` | string | yes | |
| `desc` | string | yes | ⚠️ `desc` NOT `description` |
| `icon` | string | no | Key resolved on frontend via ICONS map |
| `order` | integer | no | |

```js
// ✅ CORRECT — uses desc (short)
{ title: 'Fast Performance', desc: 'Consistently fast read/write.' }

// ❌ WRONG
{ title: 'Fast Performance', description: 'Consistently fast read/write.' }
```

---

### `ds.numbered-tip` — Numbered step / tip card
| Field | Type | Required | Note |
|-------|------|----------|------|
| `title` | string | yes | |
| `description` | text | yes | ⚠️ `description` NOT `desc` (opposite of icon-card!) |
| `order` | integer | no | |

---

### `ds.pricing-plan` — Plan card with features
| Field | Type | Required | Note |
|-------|------|----------|------|
| `tier` | string | yes | Plan name, e.g. `'Starter'` |
| `price` | string | yes | Numeric string, e.g. `'999'` |
| `currency` | string | no | Default `'&#8377;'` |
| `period` | string | no | Default `'/mo'`; use `'user/mo'` for per-seat |
| `tagline` | text | no | One-line description |
| `isFeatured` | boolean | no | Highlights the card |
| `badge` | string | no | e.g. `'Most Popular'` |
| `features` | ds.plan-feature[] | no | |
| `ctaText` | string | yes | Button label |
| `ctaStyle` | enum | no | `'outline'` or `'primary'` |
| `order` | integer | no | |

### `ds.plan-feature` — Single feature line inside a plan
| Field | Type | Required |
|-------|------|----------|
| `label` | string | yes |

---

### `ds.faq-entry`
| Field | Type | Required | Note |
|-------|------|----------|------|
| `question` | string | yes | |
| `answer` | CKEditor | no | rich HTML, not plain text |
| `order` | integer | no | |

### `ds.testimonial-card`
| Field | Type | Required | Note |
|-------|------|----------|------|
| `name` | string | yes | |
| `title` | string | no | ⚠️ `title` NOT `role` — this is the job title |
| `company` | string | no | |
| `quote` | CKEditor | no | rich HTML |
| `rating` | integer | no | default 5, drives the star count |
| `Avatar` | media | no | ⚠️ capital A — and currently never rendered; `initTestimonials()` draws initials only |

### `ds.seo-meta`
| Field | Type | Required | Note |
|-------|------|----------|------|
| `metaTitle` | string | no | |
| `metaDescription` | text | no | |
| `canonicalUrl` | string | no | absolute URL, or a path resolved against `SITE_URL` |

---

## Seed File Checklist

Before running `node import-pages.js`, verify every seed file has:

- [ ] `heroCtaPrimary` / `heroCtaSecondary` → `{ text, link }` ✅
- [ ] `ctaBand1` / `ctaBand2` → `{ title, description, ctaPrimary: { text, link }, ctaSecondary: { text, link } }` ✅
- [ ] Icon cards (pillars, features, whyCards, etc.) → `{ title, desc }` ✅
- [ ] Numbered tips (whenCards, howSteps) → `{ title, description }` ✅
- [ ] Plan features → `{ label }` ✅
- [ ] Plans → `{ tier, price, ctaText }` all present ✅

## Running the Import

```bash
# Import all pages in import-pages.js
node import-pages.js

# Import specific page(s) by name
node import-pages.js "Microsoft 365"
node import-pages.js "GPU Dedicated Server" "Cloud Storage"
```

Strapi must be running at `http://localhost:1337` before importing.

## ⚠️ `import-pages.js` is currently BROKEN (verified 2026-08-03)

The script `require()`s **16** seed files but only two exist — `seed/footer.js` and `seed/navigation.js`. The other 14 are required eagerly when the `PAGES` array is built, so the script dies at load time:

```
CRASH: MODULE_NOT_FOUND — Cannot find module './seed/firewall-security'
```

Filtering by name does **not** help (`node import-pages.js "Navigation"` fails too) because the `require()` calls run before argument filtering. Only the `Home Page Extras` entry uses a lazy getter.

Missing seed files: `about-us`, `contact-us`, `firewall-security`, `forex-vps`, `home-page-extras`, `linux-dedicated-server`, `managed-dedicated-server`, `pam-mfa`, `shared-hosting`, `ssl-certificate`, `tally-on-cloud`, `vapt`, `vps-cpanel`, `web-hosting`.

They were never committed — the repo has no `seed/*.js` beyond the two above. Fix by either restoring the seed files, or converting every `data:` to a lazy `get data()` so filtering works.

**Until this is fixed, do not promise to "run the import" as part of the page workflow — it cannot succeed.**

## ⚡ Workflow Rule — Run Import After Seeding (once the above is fixed)

After writing or updating any seed file and adding its entry to `import-pages.js`, run the import from the repo root:

```bash
node import-pages.js "<Page Name>"
```

- If Strapi is not running, report the error and remind the user to start Strapi, then re-run.
- Do not wait for the user to ask — run it proactively as part of the page creation workflow.

## Adding a New Page

1. Create `seed/<page-name>.js` using the field names above
2. Add an entry to `PAGES` array in `import-pages.js`:
   ```js
   { name: 'My Page', endpoint: 'my-page-page', uid: 'api::my-page-page.my-page-page', data: require('./seed/my-page') }
   ```
3. Ensure `src/api/my-page-page/` schema exists with matching attribute names
4. Restart Strapi (to pick up new content types), then run `node import-pages.js "My Page"`

---

## Navigation Single Type — Component Slots

`src/api/navigation/content-types/navigation/schema.json`

| Slot | Component | Purpose |
|---|---|---|
| `navLogo` | `menu.main-logo` | Site logo |
| `menus` | `menu.nav-menu` (repeatable) | Nav menu groups |
| `LoginButton` | `buttons.button` | Login CTA in navbar |
| `ctaButton` | `buttons.cta-button` | Optional extra CTA button in navbar |
| `whatsappWidget` | `buttons.whatsapp-widget` | WhatsApp button in navbar + lead-capture popover |

### `buttons.whatsapp-widget` fields
| Field | Type | Notes |
|---|---|---|
| `phoneNumber` | string, required | Digits only, no `+` or spaces e.g. `9616382389` |
| `defaultMessage` | text | Pre-filled chat message |
| `popoverTitle` | string | Popover heading |
| `popoverSubtitle` | string | Popover subheading |
| `enabled` | boolean | Hard kill-switch — false hides button entirely |

> **Note:** `bubblePosition` was removed (2026-05-27). The widget moved from a floating bubble to a navbar button — position is now always anchored to the button element. Do not re-add this field.

## page-schema (JSON-LD) — hardened 2026-10-05
- `src/api/page-schema/content-types/page-schema/lifecycles.ts` normalises `path` on create/update (lowercase, no domain/query/trailing slash) so the `unique` constraint matches how the frontend looks paths up (`schemaNormalisePath` in icsdc_node_fe/server.js — keep the two in sync).
- `seo.schema-block.schemaType` no longer offers `HowTo` (Google dropped HowTo rich results).
- The frontend rejects blocks of types it generates itself (Organization/Corporation/WebSite/WebPage; BlogPosting/Article/BreadcrumbList on blog posts) — see icsdc_node_fe CLAUDE.md "Per-page JSON-LD schema".
- `page-schemas` is not readable through the public `/api/strapi` proxy any more; the frontend server reads it directly with its token.

## Map pins — "Place" custom field: Country + City dropdowns (2026-10-13)
- Custom field **`global::place`** (type json): registered server-side in `src/index.ts` `register()` and admin-side in `src/admin/app.tsx` `register()` → input `src/admin/components/PlaceInput.tsx`. Used as `place` on **`ds.map-location`** (home-page `globalLocations`: `order`, `title`, `place`, `description`) and **`ds.location-pin`** (dedicated-server-page `locationPins`: `label`, `place`). The legacy `countryKey` (map-location) and `top`/`left` (location-pin) were **removed 2026-10-13** once every entry had a Place.
- **Two searchable dropdowns** (design-system Combobox): **Country** — all 247 countries, loaded once, filtered as you type (`contains`); **City** — enabled once a country is picked, lists that country's biggest cities, searches within the country as you type (200 ms debounce, `autocomplete="none"` so server results aren't re-filtered). Leaving City empty stores the country itself → pin in the middle of the country. Clearing City falls back to the country.
- Stored value: `{ id: "city:1275339"|"country:IN", type, name, region, country, countryCode, label, lat, lng }`. The website reads `label` + `lat`/`lng`; editors never see coordinates.
- Endpoints (`src/api/geo`, `auth: false`, public read-only, cached 1 day): **`GET /api/geo/countries`** (A–Z) and **`GET /api/geo/cities?country=IN&q=`** (no `q` → biggest 50; with `q` → exact name > name prefix > old spelling e.g. Bombay→Mumbai > first-word + region words e.g. "springfield illinois"; bigger first). Logic in `src/utils/geo-places.ts`.
- Data: **`data/geo-places.json`** = GeoNames cities15000 + admin1 region names + countryInfo (CC BY 4.0, 34,162 cities) + 247 countries with centres from Natural Earth (centroid of the largest polygon; when several shapes share a code — Australia + Ashmore & Cartier Is. — the biggest wins). Outside `src/`, read via `strapi.dirs.app.root` — **must be deployed with the app**.
- **`pinColor` removed** from `ds.map-location` (2026-10-13, user's request) — all 8 stored values were the default `#1a56db`; every pin is brand blue now.
- The earlier city/country/latitude/longitude/manualCoordinates fields (2026-10-06) were dropped — never filled (verified 0 rows first).
- **Content as of 2026-10-13:** homepage map = Delhi + Mumbai only (user's call; real locations to be added by editors later, descriptions empty); dedicated pins = Delhi + Mumbai (Noida pin switched to Delhi at the user's request; the chips under that map — `locationTags` "Noida, India" — and its subtitle "(Noida & Mumbai)" still say Noida). Previous entries (India/Europe/USA/UK + a test "New Data center" in Kabul) are backed up in `/Users/nikhil/Desktop/ICDSC/backups/` (draft + published JSON).
- ⚠️ Deploy this schema to production BEFORE production Strapi restarts — on the old schema it drops the `place` column.

## Contact Us hero buttons (2026-10-14)
- Added `heroCtaPrimary` / `heroCtaSecondary` (`ds.cta-link`) to `contact-us-page`, after `heroDescription`. Seeded with the buttons the page already had: "Send Us a Message" → `#cu-contact`, "View Our Services" → `/`.
- ⚠️ Deploy this schema to production BEFORE production Strapi restarts (shared DB — on the old schema it would drop the two new component links).

## Veeam related-service cards (2026-10-14)
- `veeam-backup-page.relatedCards` changed from raw `json` to repeatable **`ds.related-card`** (order, title, description [CKEditor], btnLabel = link text, btnUrl = link). The json value was null in draft + published, so nothing was lost. Seeded with the 2 cards from the HTML (Managed Cloud Hosting → /managed-cloud-hosting, DRaaS → /contact-us).
- **Same conversion done for 5 more pages (2026-10-14):** cloud-storage, gpu-cloud-hosting, linux-cloud-hosting, microsoft-365, windows-cloud-hosting — `relatedCards` json → `ds.related-card`. Old json keys mapped desc→description, ctaText→btnLabel, ctaLink→btnUrl, title, icon; every value verified copied (draft + published). microsoft-365 was null → seeded verbatim from its HTML cards. Backup of the old json: `/Users/nikhil/Desktop/ICDSC/backups/related-cards-2026-10-14/`.
- `ds.related-card` gained optional **`icon`** (FA name, e.g. `server`) and **`title` is no longer required** (linux-cloud / windows-cloud cards have no title — those pages don't show one).
- **reseller-hosting `relatedCards`: `ds.icon-card` → `ds.related-card` (2026-10-14).** Rendered as a strip of icon + label links: label = `btnLabel` if set, else `title`; href = `btnUrl`. `description` is stored (kept from the old `desc`) but not shown on the page. Data copied + verified; backup in `backups/related-cards-2026-10-14/reseller-hosting-relatedCards-*.json`. **All 9 pages with related cards now use `ds.related-card`.**
- **wordpress-hosting `relatedCards`: `ds.icon-card` → `ds.related-card` (2026-10-14).** It packed "tagline||description" into one `desc` and generated the link text ("Explore " + title). `ds.related-card` gained an optional **`tagline`**; the 2 cards were split into tagline/description, link text stored as-is in `btnLabel`, icon + link kept (verified draft + published). Backup: `backups/related-cards-2026-10-14/wordpress-hosting-relatedCards-*.json`.
- ⚠️ Deploy this schema to production BEFORE production Strapi restarts (old schema would turn the field back into json and drop the cards).

## Related-services sections — audit + editor labels (2026-10-14)
- **Editor labels:** `labelRelatedCardFields()` in `src/index.ts` (bootstrap) gives `ds.related-card` friendly labels + help text (Order, Icon, Title, Tagline, Description, **Link text** = btnLabel, **Link URL** = btnUrl) and a tidier form layout, and labels `relatedTitle`/`relatedSubtitle`/`relatedCards` on the 9 pages as "Related services — heading/subtitle/cards". Stored in `strapi_core_store_settings` (content-manager config). Only overwrites a label that is still the raw field name, so changes made in "Configure the view" are kept; the layout is set once (first run).
- New fields: `windows-cloud-hosting-page.relatedTitle` (seeded "Explore More ICSDC Hosting Solutions"), `cloud-storage-page.relatedSubtitle` (seeded with the HTML subtitle). `wordpress-hosting-page.relatedSubtitle` seeded with the HTML subtitle (was null). All three were hardcoded on the page before.

## Microsoft 365 "When to Choose" section (2026-10-14)
- `microsoft-365-page.whenPoints`: raw `json` → repeatable **`ds.plan-feature`** (one `label` per point). Was null in draft + published, so nothing lost. Seeded `whenTitle` "When to Choose Microsoft 365?" + the 7 points verbatim from the HTML. Editor labels "When to choose — heading / points" set in `labelRelatedCardFields()` (src/index.ts).
- `whenLabel` and `whenImage` are unused — the page has no eyebrow (removed by preference) and no image in that section.

## VPS cPanel features card button (2026-11-12)
- `vps-cpanel-page.cpanelFeaturesCta` (`ds.cta-link`) added after `cpanelFeaturesList`; seeded "Get Started" → `/contact-us` (was hardcoded `/contact-us.html` in vps-cpanel.js). `cpanelFeaturesList` itself is still raw json (`[{category, subtitle, items[]}]`).
- **2026-11-12:** `cpanelFeaturesList` converted from raw json to repeatable **`ds.feature-group`** (new component: `category` = heading/tab name, `subtitle`, `items` = repeatable `ds.plan-feature` → one text box per point). The 1 group + 6 points copied over verbatim (draft + published verified); backup of the old json: `/Users/nikhil/Desktop/ICDSC/backups/vps-cpanel-cpanelFeaturesList-2026-11-12.json`. Editor labels set in `labelRelatedCardFields()` (src/index.ts). Frontend needs `populate[cpanelFeaturesList][populate]=*`.
- ⚠️ Deploy this schema to production BEFORE production Strapi restarts (old schema would turn the field back into json and drop the groups).

## About-section eyebrow ("Who We Are" label) (2026-11-12)
- Added optional **`aboutLabel`** (string, just before `aboutTitle`) to vps-cpanel, managed-vps-hosting, linux-vps-hosting, windows-vps-hosting, wordpress-hosting, cpanel-hosting, reseller-hosting. Their about sections had a hardcoded `.cloud-section-label` eyebrow ("Who We Are" ×5, "About ICSDC", "About Reseller Hosting") that duplicated the heading and couldn't be edited. Left empty → no eyebrow; fill it in → the eyebrow shows. (shared-hosting already had `aboutLabel`.)
- ⚠️ Deploy this schema to production BEFORE production Strapi restarts.

## Bare Metal comparison buttons (2026-11-12)
- `bare-metal-server-page.compareCtaPrimary` / `compareCtaSecondary` (`ds.cta-link`) added after `managedFeatures` — the two buttons under the managed vs self-managed table (were hardcoded). Seeded with the existing ones: "Self-Managed Server Plans" → `#bms-configs` (outline) and "Managed Server Plans" → `#bms-configs` (filled). Each shows only when text + link are set; `contact-popup` opens the contact form.
- ⚠️ Deploy this schema to production BEFORE production Strapi restarts.

## Forex VPS "Why Forex VPS" subtext (2026-11-12)
- `forex-vps-page.featuresSubtitle` (text) added after `featuresTitle` — the line under "What Makes ICSDC Forex VPS a Better Choice for Traders" was hardcoded. Seeded verbatim with the existing text. Empty → the line is hidden.
- ⚠️ Deploy this schema to production BEFORE production Strapi restarts.
- **More Forex VPS fields (2026-11-12):** `heroEyebrow` (hero pill, was hardcoded "📈 Forex VPS Hosting"), `tradingAppsSubtitle`, `useCasesSubtitle`, `whoSubtitle` (section subtexts), `plansBadge` ("Most Popular", shown on plans with isPopular) and `plansPeriod` ("/mo"). Plans' `ctaText`/`ctaLink` were empty (code defaulted to "Get Started" + contact popup) → seeded "Get Started" / `contact-popup` on all 5. All seeded verbatim from the HTML; empty = element hidden. Note: the published `featuresSubtitle` had been blanked (stale admin tab publish) — re-published from the draft.

## Firewall Security "strength" section subtext (2026-11-17)
- `firewall-security-page.strengthSubtitle` (text) added after `strengthTitle` — the line under the #fw-features heading was hardcoded. Seeded verbatim ("Purpose-built firewall management that delivers protection, clarity, and control across your entire network."). Empty → hidden.
- ⚠️ Deploy this schema to production BEFORE production Strapi restarts.
- `firewall-security-page.adaptsSubtitle` (text) added after `adaptsTitle` (2026-11-17) — the #fw-adapts subtext was hardcoded. Seeded verbatim ("Built for modern networks — context-aware, performance-optimized, and ready to scale."). Empty → hidden.

## Web Hosting pricing plans (2026-11-17)
- `web-hosting-page.plans` (repeatable `ds.pricing-plan`) added after `plansSubtitle` — the page showed a hardcoded "Pricing table coming soon" box. Seeded 3 **placeholder** tiers (Starter/Business/Pro, ₹149/₹299/₹549) with `icsdc_node_fe/push_webh_plans.py` (client DOCX gave no prices) — live on the shared DB; replace with real plans in the admin.
- ⚠️ Deploy this schema to production BEFORE production Strapi restarts.
- **Table headers (2026-11-17):** `compareHeadFeature`, `compareHeadIcsdc`, `compareHeadOthers` (after `compareTitle`) and `compare2HeadFeature`, `compare2HeadIcsdc` (after `compareTitle2`) — the column headers of the two comparison tables were hardcoded. Seeded verbatim (Feature / ICSDC Web Hosting / Typical Providers; Feature / ICSDC Web Hosting). Empty → the page keeps that default wording.
- **"What's included" rows (2026-11-17):** `compareRows2` changed from `ds.icon-card` (title + a typed "✔|✘" in a rich-text desc, plus unused icon/order/link) to new repeatable **`ds.check-row`** (`feature` string, `included` boolean default true → tick/cross). 12 rows copied over in order, all ticked; a 13th test row "dd" (✘) was not carried over. Backup of the old rows: `/Users/nikhil/Desktop/ICDSC/backups/web-hosting-compareRows2-2026-11-17.json`. Editor labels for ds.check-row and the table's fields set in `labelRelatedCardFields()` (src/index.ts).
- ⚠️ Deploy this schema to production BEFORE production Strapi restarts (on the old schema the field turns back into icon cards and the rows vanish).
- **Comparison table rows (2026-11-18):** `compareRows` (the "vs Typical Shared Hosting" table) changed from `ds.icon-card` (title + "ICSDC value | Typical value" typed into one rich-text desc) to new repeatable **`ds.text-compare-row`** (`feature` string, `icsdc` text, `others` text). The 8 rows were split and copied in the same order (draft + published verified). Backup: `/Users/nikhil/Desktop/ICDSC/backups/web-hosting-compareRows-2026-11-18.json`. Editor labels in `labelRelatedCardFields()`.
- ⚠️ Deploy this schema to production BEFORE production Strapi restarts.

## Homepage sale banner — `promoHero` (2026-11-26)
- New component **`sections.promo-hero`** (`src/components/sections/promo-hero.json`) on `home-page` as `promoHero` (placed before `heroEyebrow`): `enabled` (boolean, default false — the on/off switch), `headlineTop`, `headlineScript`, `headlineBottom`, `tagline`, `taglineHighlight`, `offerHighlight`, `offerText`, `offerNote`, `description` (CKEditor), `cta` (`ds.cta-link`), `finePrint` (parts separated by `|`), `image` (optional media; empty = the artwork built into the website).
- Seeded with the client's Black Friday banner wording, **enabled = true**, button → `contact-popup`.
- Editor labels + help text set in `labelRelatedCardFields()` (src/index.ts); the field shows as "Sale banner (replaces the hero while on)".
- Upload any replacement artwork on the **production** admin — local uploads aren't served on prod (see the frontend CLAUDE.md).
- ⚠️ Deploy this schema to production BEFORE production Strapi restarts.

## Email Hosting solution card links (2026-11-26)
- `shared.solution-card` (used only by `email-hosting-page.solutions`) gained **`ctaLink`** (string, after `ctaText`) — the "See Google Workspace / Microsoft 365 / Zimbra Hosting Plans" buttons had no link. Seeded `/google-workspace#gws-plans`, `/microsoft-365#m365-plans`, `/zimbra-hosting#zim-plans` (draft + published verified). Editor labels (Button text / Button link / Button style) in `labelRelatedCardFields()`.
- ⚠️ Deploy this schema to production BEFORE production Strapi restarts.

## Cookie Consent single type (2026-12-17)
- New single type **`cookie-consent`** (`src/api/cookie-consent/`, draftAndPublish on): the cookie banner + "Cookie settings" panel text shown on every page — `title`, `message` (CKEditor; links "Cookie policy" to `/legal/cookie-policy`), `acceptText`, `rejectText`, `settingsText`, `settingsTitle`, `settingsIntro`, `saveText`, `alwaysActiveText`, and `necessary/functional/analytics/advertising` × `Title`/`Desc`. The four categories are fixed in code (they map to Google consent mode), only their wording is editable.
- Seeded with the client's banner wording + category names/descriptions from the Cookie Policy DOCX (draft + published verified). Editor labels in `labelRelatedCardFields()` (src/index.ts).
- ⚠️ Deploy this schema to production BEFORE production Strapi restarts. Until then the site shows its built-in copy (identical to the seed).

## Blog Settings single type (2026-12-17)
- New single type **`blog-setting`** ("Blog Settings", `src/api/blog-setting/`) + component **`blog.author`** (`name` required, `role`, `photo` media). Fields: `authors` (repeatable), `promoTitle`, `promoText`, `promoCta` (`ds.cta-link`).
- Used by the page builder: the Blog Header's "Saved author" dropdown lists `authors`; Article Body sections with "Use the shared promo box" on show `promo*` (blogs and Knowledge Base). Changing an author here does NOT update posts already saved (the byline is copied into the post when picked).
- Seeded: Mohd Moiz / Digital Marketing (photo = media #292, `moiz_photo_a64c763c91.jpg`, uploaded on prod) and the shared promo "Your Website Deserves Better Hosting." / "Faster performance, reliable infrastructure, and flexible plans built for your business." / Explore Cloud Hosting → /cloud-hosting. Upload new author photos on the PROD admin.
- Editor labels in `labelRelatedCardFields()` (src/index.ts).
- ⚠️ Deploy this schema to production BEFORE production Strapi restarts.

## ⚠️ Commit `types/generated/*.d.ts` when adding a content type or component (2026-12-17)
`npm run build` type-checks `src/`, and `factories.createCoreController('api::x.x')` only compiles if `types/generated/contentTypes.d.ts` lists `api::x.x`. Those files are tracked in git and regenerated by `strapi develop` — routine local changes were being left uncommitted, so the production build failed (TS2345 "not assignable to parameter of type 'ContentType'") for the new `cookie-consent` and `blog-setting` APIs. **Whenever a new single/collection type or component is added, commit the regenerated `types/generated/` with it.** (Fallback on the server: `npm run strapi ts:generate-types` before `npm run build`.)

## Sale banner design picker — `promoHero.theme` (2026-12-23)
- `sections.promo-hero` gained **`theme`** (enumeration `black-friday` | `christmas`, default `black-friday`; null = black-friday) right after `enabled`. Editor label "Design" set in `labelRelatedCardFields()` (src/index.ts); the image help text now says "built-in artwork for the chosen design".
- The website picks the styling and the built-in artwork from it (`christmas-hero.webp` / `black-friday-hero.webp` in the frontend repo).
- ⚠️ Deploy this schema to production BEFORE production Strapi restarts — and prod Strapi must be on this schema before the field is returned by its API at all.

## Shared Hosting pricing plans (2026-12-23)
- `shared-hosting-page` gained `plansTitle`, `plansSubtitle`, `plans` (repeatable `ds.pricing-plan`) after `pillars`. Seeded with the same PLACEHOLDER tiers as web-hosting (149/299/549, client gave no prices). No plans → the section is hidden on the page.
- ⚠️ Deploy this schema to production BEFORE production Strapi restarts.
