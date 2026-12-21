# PDX Commons website — notes for Claude

Public website of PDX Commons, a 55+ cohousing community at 4262 SE Belmont St, Portland, OR.
Rebuilt from WordPress (Astra theme) as a static SvelteKit 3 site, hosted on Netlify.
Most people asking for changes are not technical: explain in plain English, no jargon.

## Stack

- SvelteKit 3, Svelte 5 **runes only** (`$state`, `$derived`, `$props`, `$effect`, `onclick=`).
  Never use Svelte 4 syntax (`export let`, `$:`, `on:click`, stores for local state).
- `@sveltejs/adapter-static`: every page is prerendered. `trailingSlash = 'never'` so URLs match
  the old WordPress ones (`/about-pdx`). Don't change URLs without adding a redirect.
- Config lives in `vite.config.js` (SvelteKit 3 has no `svelte.config.js`). Imports use `#lib/...`.
- Node 22. `npm run dev` · `npm run build` · `npm run preview` · `npm run check` · `npm run format`.

## Where things are

| What                                                                          | Where                                                                   |
| ----------------------------------------------------------------------------- | ----------------------------------------------------------------------- |
| Page text (Markdown + YAML front matter)                                      | `src/content/pages/<slug>.md` → page at `/<slug>`                       |
| Home page content (structured fields)                                         | `src/content/home.md`                                                   |
| Menu                                                                          | `src/lib/data/nav.js`                                                   |
| Address, Facebook, banner on/off, analytics ID                                | `src/lib/data/site.js`                                                  |
| Photos                                                                        | `src/lib/images/` — referenced by file name only                        |
| Colors, fonts, base styles                                                    | `src/lib/styles/global.css`                                             |
| Header (dropdowns + phone menu), footer, slider, gallery, form                | `src/lib/components/`                                                   |
| Page template (layouts: default, contact, wide, members, features, documents) | `src/routes/[slug]/+page.svelte` (the comment at the top explains each) |
| Redirects / headers / build settings                                          | `static/_redirects`, `static/_headers`, `netlify.toml`                  |
| Web editor (Sveltia CMS) config                                               | `static/admin/config.yml`                                               |
| Feature list                                                                  | `FEATURES.md` — keep it up to date                                      |

## Rules

1. **Content stays in Markdown/YAML; code stays in Svelte.** Never put Svelte components or
   layout HTML in content files. This keeps the content editable in Sveltia and portable.
2. **Photos go in `src/lib/images/`** with lowercase-hyphenated names (`rooftop-sunset.jpg`) and
   are referenced by file name in front matter (`image: rooftop-sunset.jpg`). They are optimized
   by `@sveltejs/enhanced-img` through `src/lib/images.js`. Don't put photos in Markdown bodies
   (they wouldn't be optimized) — use the `images:` list in front matter instead. Resize huge
   camera files to at most 2400 px wide before adding.
3. **Every photo needs `alt` text** describing it. A picture that contains text (like the
   Vision and Values poster) should also get either a `textLayer` (invisible, selectable text
   laid over the picture; line positions in `src/content/text-layers/<name>.json`, see
   `TextOverlay.svelte`) or a `transcript` (hidden text for screen readers). It can also get a
   `pdf` link and a `width`. Leave alt empty (`''`) only for purely
   decorative images. Don't name residents in alt text unless asked.
4. **New page:** add `src/content/pages/<slug>.md` with `title`, `description` (≤155 characters,
   written for search results), optional `subtitle`, `hero`, `heroAlt`, `images`. Add it to
   `nav.js`. The sitemap and menu links update automatically. If it replaces a WordPress page,
   keep the same slug.
5. **Special page parts live in front matter, not in the text:** member profiles (`members:`),
   Amenities tiles (`features:`), Important Documents (`documentGroups:`, PDFs in
   `static/documents/`), captioned photo galleries (`gallery:`, placed in the text with a line
   `::: gallery`), YouTube videos (`videos:`). Center a few lines of text with a
   `::: center` … `:::` block. Never use raw HTML in Markdown for layout.
6. **Pages not yet rebuilt** are linked to the live WordPress site automatically by
   `resolveHref()` in `src/lib/links.js`. Always pass internal links through `resolveHref`.
7. **Accessibility:** one `h1` per page, headings in order, visible focus, everything usable by
   keyboard, anything that moves must be pausable, colors must meet WCAG AA contrast (see the
   comments in `global.css`). Run the axe check after visual changes.
8. **Contact form** is Netlify Forms (`data-netlify="true"`, honeypot field). It must stay in the
   prerendered HTML; don't submit it with JavaScript. Field `name`s are what appear in emails.
9. **Banner:** to remove the home-page announcement, set `banner.show = false` in `site.js`.
10. One change per commit, with a plain-English message ("Add December 2026 newsletter").
    Group several small edits into one deploy when possible — Netlify's free plan allows about
    20 deploys a month.
11. Before finishing: `npm run check` (0 errors) and `npm run build` must pass.

## Before go-live

- `static/_headers` has a temporary `X-Robots-Tag: noindex, nofollow` line so search engines don't
  list the test copy at pdxc-site.netlify.app. Netlify headers can't be limited to one domain, so
  **delete those two lines (`/*` and the `X-Robots-Tag` line under it) when pdxcommons.com moves to Netlify**, or the real site will vanish from search.
- Turn on email notifications for the contact form in Netlify (Forms → Form notifications).

## Known content notes

- Section sidebars come from `nav.js`. The Resale section has its own `sidebar:` list (it shows
  "Take Our Tour" → `/take-our-tour-resale` instead of "Resale"), matching WordPress.
- Our Members photos have empty alt text on purpose: each sits beside the member's name heading.
- Available Homes (`available-homes-201.md`) is the current resale listing; the home-page banner
  links to it (`site.js`).

- About PDX Commons text contains "the need to for a sustainable community" (typo carried over
  from WordPress — fix only if the community agrees).
- Several gallery photos exist only at 300 px wide; ask for originals before enlarging layouts.
