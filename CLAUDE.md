# Notes for AI assistants working on this repository

This is the Domia Stays website: a static site, English, Spanish and Romanian, served by GitHub Pages from `main`.
It is **domiastays.es**. **domiastays.com** is the Lodgify website, not in this repository; since 27 Dec 2026 it sends every visitor to domiastays.es, so do not link to it.
Read `README.md` first. The owner is not a developer and manages homes with `admin/index.html`, which also publishes straight to `main` through the GitHub API (its **Publish** button, a per-file three-way compare against the commit the folder last matched). Commits titled "Update from the property manager" are his.

## How it is built

- Every `.html` file in the repository root is **generated**. Never edit one by hand; the next save overwrites it.
- Source of truth: `content/properties.json` (homes), `content/site.json` (contact details, web address, check-in times), `content/reviews.json`.
- Generator: `build/lib.js` (helpers, icons, amenity list), `build/copy.js` (all non-listing text, EN and ES), `build/templates.js` (HTML of every page), `build/generate.js` (assembles the files). Plain scripts that attach to `globalThis`, so the same code runs in Node and in the property manager. Keep them free of Node-only or browser-only APIs and of ES module syntax (the manager loads them with `<script>` from `file://`).
- Rebuild: `node build/cli.mjs`. Commit the generated pages together with the change that caused them.
- Design: `css/site.css`, behaviour: `js/site.js`. Bump `ASSET_VERSION` in `build/templates.js` when either changes.
- URLs are stable: `name.html`, `name.es.html` and `name.ro.html`, homes are `properties_<id>.html`. Keep every link relative. The site must work at a domain root, under `/domia-website/`, and opened from disk.

- Standalone pages in their own folders (`guest`, `team`, `tracker`, `oferta-proprietari`, `contract-draft`, `launch-map`, `10-night-rule`, `damage-deposits`, `law-brief`, `interview`) are hand-made, not generated. This repository is public: never put owner or guest data, team keys or the launch map's link key in it. `admin/from-form.js` is the only path from onboarding answers to the site: never add owner, address or access-code answers to it.

## Before you finish a change

Run the tests (`build/tests/README.md`). They cover every link, all three languages, phone and desktop, the forms, the calculator and the property manager.

## Rules that come from the business

- Brand: navy `#0F2740`, gold `#B08547`, Cormorant Garamond for headings, DM Sans for text. Use only the official logo files in `assets/brand`; never redraw or recolour the logo. The tagline is exactly "Feel at home, anywhere".
- The company that runs this site is **Domia Stays Group S.L.** (confirmed by the owner, Dec 2026), used in legal lines; in running text it is "Domia Stays". Never add a place name to the brand.
- Commission is on **net** revenue, after platform fees: apartments 20%, villas 24%, seasonal lets of several months 15% (owner, Dec 2026). Do not restate it as a share of gross, and do not change fees, contract terms or compliance wording without the owner's say-so.
- Real photos only. No AI-generated property images. No invented reviews: `content/reviews.json` holds real guest reviews with their source, and the reviews sections stay hidden while it is empty.
- Each home should show its tourist licence number (`licence` field).
- Online booking is a plain link to Lodgify's checkout, not a widget, so nothing loads from Lodgify and no cookie banner is needed. A `bookingUrl` like `https://checkout.lodgify.com/en/valentin-olar/<Lodgify ID>/reservation` gets the guest's language, dates and number of guests (`bookingLink` in `build/lib.js`, `[data-book]` in `js/site.js`). Only give it to real, licensed homes.
- `legal.html` and `privacy.html` take the company details from `content/site.json` (`registeredName`, `taxId`, `registeredAddress`, `registryDetails`). Use the registered name exactly as on the tax card. Their wording is compliance text: change it only when the owner asks.
- The site sets no cookies and loads nothing from other sites (fonts and video are local). Keep it that way, or the privacy policy and a consent banner must change first.
