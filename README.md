# Website (staging)

The new company website, built with [Astro](https://astro.build) and published by GitHub Pages.
Staging address: `https://bharatp-cmyk.github.io/web-revamp/`

Everything is plain files. Edit them in GitHub's web editor (press `.` on the repo page, or open a file and click the pencil). Every change is saved in history and can be undone.

## Where things live

| To change… | Edit this |
|---|---|
| Menu items, offices, social links, form address, site address | `src/data/site.json` |
| Homepage text (every section) | `src/data/home.json` |
| Homepage section order, add or remove a section | `src/pages/index.astro` |
| How a homepage section looks | `src/components/home/<Section>.astro` (one file per section) |
| Colours, fonts, spacing | `src/styles/theme.css` |
| Header and menu style | `src/components/ui/Header.astro` |
| Footer and contact block (title, line, form) | `src/components/ui/Footer.astro` |
| Contact form fields | `src/components/ui/ContactForm.astro` |
| Coloured words in titles | wrap them in `*stars*` in `src/data/home.json` |
| Illustrated icons | `src/components/ui/Icon.astro` (use `<Icon name="bank" />`) |
| Client names and logos (message section) | `"clients"` in `src/data/home.json`; logo files in `public/img/clients/` |
| Case studies | `src/content/case-studies/` (one `.md` file each) |
| Solutions (by sector) | `src/content/solutions/` |
| Insights / blog posts | `src/content/insights/` (the site shows the newest 3) |
| Team's Corner posts (homepage section appears once there is a post) | `src/content/corner/`; internal submissions via `/contribute/` (not linked publicly) |
| Client testimonials (not shown yet) | `src/content/testimonials/` |
| Old tibil.ai address → new address | `src/data/redirects.json` |
| Region-specific text (Australia, USA) | `"regional"` blocks in `src/data/home.json` |
| Images | put files in `public/img/`, then reference them as `/img/name.jpg` |
| Team photos (people section slideshow) | files in `public/img/team/`, listed in `"people.photos"` in `src/data/home.json` |
| Photo on a work card | `"image"` in `proof.featured` (home.json) or `"cover"` in a case study file; files in `public/img/work/` |

## How publishing works

- Any change to `main` rebuilds and publishes the site in a minute or two (**Actions** tab shows progress).
- Contributions arrive as GitHub issues. Add the **approved** label and they're published automatically. See `docs/GATEKEEPER.md`.
- Forms (contact and contribute) send to a Google Apps Script. See `apps-script/README.md`.

## Moving to the TibilAI organisation / tibil.ai

1. Repo Settings › General › Transfer ownership › `tibilai`.
2. In `src/data/site.json` set `siteUrl` and `basePath`:
   - TibilAI staging: `"https://tibilai.github.io"` and `"/web-revamp"`
   - Live: `"https://tibil.ai"` and `""`
3. For the live domain: Settings › Pages › Custom domain › `tibil.ai`, then point the domain's DNS to GitHub Pages. Leave the email (MX) records untouched.

## Working on it locally (optional)

`npm install` then `npm run dev`.
