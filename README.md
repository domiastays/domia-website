# Domia Stays website

The website of Domia Stays (Domia Stays Group S.L.): holiday homes in Benidorm, in English, Spanish and Romanian.

It is a plain static site. No server, no database, no monthly platform. GitHub Pages serves the files in this folder as they are.

**Two websites, two addresses.** This folder is **domiastays.es**: the brand site with the homes, the owners pages and the company's legal pages. **domiastays.com** is the Lodgify website; it is not in this folder and nothing here changes it. Since 27 Dec 2026 it sends every visitor to domiastays.es (a script in Lodgify: Website builder, Settings, Advanced, *Head — Custom HTML*). While it does, leave *Booking website* empty in the manager's Settings and do not point a home's *Book online* link there.

## The short version

| I want to… | Do this |
| --- | --- |
| Add, edit, hide or remove a home | Open `admin/index.html` in Chrome, make the change, **Save**, then publish |
| Change the phone, email, check-in times or web address | Same manager, **Settings** tab |
| Change the company details on the legal notice and privacy policy (name, tax number, address, registry) | Same manager, **Settings**, *Company* |
| Change the home page style (D-shaped window or full-screen video) | Same manager, **Settings**, *Home page style* |
| Add a real guest review | Same manager, **Reviews** tab |
| Change other text (home page, owners page, FAQ) | Edit `build/copy.js`, then save anything in the manager to rebuild |
| Publish | The **Publish** button at the top of the manager |

## Managing homes (works offline)

1. Open the file `admin/index.html` from this folder in **Google Chrome** or **Edge** on a computer. Double-clicking it is enough.
2. Click **Open the website folder** and choose this folder (`domia-website`). Allow Chrome to edit it.
3. Add or edit a home: name, area, price, photos, description, what's inside, licence number.
4. Click **Save**. The manager resizes the photos and rewrites every page in all three languages.
5. Publish (next section).

Nothing goes online until you publish, so you can experiment freely.

### Bringing a home in from its onboarding form

The **Homes** tab lists the onboarding forms (`tracker/form.html`). **Add to the website** fills in the home from the form: name, area, price, rooms, guests, licence, what's inside, photos and a plain first description in three languages. Check it, save, publish. When the form changes later, the home shows *The form has new answers* and **Review the changes** lists them. Text you wrote yourself is never overwritten.

The manager uses the private tracker link, remembered in the browser. Only the answers named in `admin/from-form.js` can reach the website; owner details, addresses and codes are not among them.

- **Hide** takes a home off the site but keeps its details and photos.
- **Delete** removes the home and its photos for good.
- The order of the list is the order on the site. The first six "show on the home page" homes appear on the home page.
- A home's web address is made from its name when you first save it and never changes after that, so links you have shared keep working.
- Leave the Spanish or Romanian text empty and those pages show the English text.
- **Real home or example?** Sample homes are set to *Example*: they show an "Example" label and Google is told not to list them. Set a real home to *Real home*.

## The manager as an app

The manager is also online, so Chrome can install it as an app in your Dock: open https://domiastays.es/admin/ in Chrome, then click the three dots → **Cast, save and share** → **Install Domia manager**. It works exactly like the file: it edits the website folder on your Mac, and **Publish** sends the changes online.

## Publishing

One-time setup: install [GitHub Desktop](https://desktop.github.com), sign in, and clone `domiastays/domia-website` to your computer. That cloned folder is the website folder the manager opens. Then, in the manager, **Help and publishing** walks you through making a publishing key on GitHub (two minutes, once a year).

Each time: click **Publish** at the top of the manager. It saves, then sends every change straight to GitHub. The site updates about a minute later.

What Publish does for you:

- If the website was changed online since your folder was last updated (for example by Claude), it brings those changes into your folder first, then publishes yours on top.
- If the same file was changed both in your folder and online, it publishes nothing and names the file.
- Files your Mac makes by itself (`.DS_Store` and similar) never go online.

GitHub Desktop still works as before (**Commit to main**, then **Push origin**). Every published version is kept in GitHub's history and can be restored.

## Pointing your domain at this site

The site's official address is set to `https://domiastays.es` (manager, Settings), connected on 27 December 2026.

How the domain was connected:

1. On GitHub: repository **Settings → Pages → Custom domain**, enter `domiastays.es`, **Save**.
2. At the company where the domain is registered, in DNS settings:
   - four **A** records for `@` pointing to `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
   - one **CNAME** record for `www` pointing to `domiastays.github.io`
   - remove older A or CNAME records for `@` and `www` that point elsewhere
3. Wait for GitHub to show the domain as verified (minutes to a few hours), then tick **Enforce HTTPS**.

Source: [GitHub's guide to custom domains](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site).

## Other pages on domiastays.es

These are separate pages, not part of the generated site. None is in the menu or the sitemap.

- `oferta-proprietari/`: the Romanian offer for owners, with its PDF
- `contract-draft/`: the owner contract draft
- `guest/` and `team/`: the guest app and its team page (`guest/build/README.md`)
- `tracker/`: the property tracker and onboarding form (needs the private team link)
- `10-night-rule/`, `damage-deposits/`, `law-brief/`: guides, hidden from Google
- `interview/`: questions and answers for influencers and press (EN/RO/ES, `#ro` or `#es` opens a language), hidden from Google
- `launch-map/`: the launch map, encrypted; it opens only with the full private link

The old addresses under `domiastays.github.io` (repository `domiastays.github.io`) send visitors here. Change these pages here, not there.

## What is in this folder

```
index.html, properties.html, …      the pages (generated, do not edit by hand)
properties_<home>.html              one page per home, plus .es.html (Spanish) and .ro.html (Romanian)
content/properties.json             every home: text, price, photos, licence
content/site.json                   phone, email, web address, check-in times, company details
content/reviews.json                guest reviews
admin/index.html                    the property manager
admin/from-form.js                  which onboarding form answers go to the website
build/                              the page generator (lib, copy, templates, generate, cli)
css/site.css, js/site.js            design and behaviour
assets/properties/<home>/           photos of each home (large and -sm web sizes)
assets/app/                         screens of the guest and owner app (example data), one per language
assets/img, assets/video            site photography and the hero video
assets/brand, assets/fonts          logo files and the two brand fonts
assets/originals/                   the original full-size media (not used by the site)
```

The pages are generated from `content/` by the code in `build/`. Editing a generated `.html` file by hand works until the next save, which overwrites it. Change the content or the templates instead.

## For developers

- Rebuild from a terminal: `node build/cli.mjs` (Node 18+, no dependencies).
- The generator is plain JavaScript that runs both in Node and in the browser. The manager loads the same four files with `<script>` tags.
- Tests: `build/tests/README.md`.
- English pages are `name.html`, Spanish pages are `name.es.html`, Romanian pages are `name.ro.html`. All links are relative, so the site works at a domain root, under `/domia-website/` and straight from the folder.
- Bump `ASSET_VERSION` in `build/templates.js` when `css/site.css` or `js/site.js` change.
