# PDX Commons website — features list

A running list of what the new site does, what each piece replaces from the WordPress site,
and what's still to come. Update it as features are added.

Status: ✅ in the sample · 🔧 in the sample, needs setup or a decision · ⏳ planned · 💡 idea

## Pages

| Status | Page                   | Notes                                                                                                                                                                                                                                        |
| ------ | ---------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| ✅     | Home                   | Announcement banner, title, photo slider, welcome text, photo band, Who We Are, gallery                                                                                                                                                      |
| ✅     | About PDX Commons      | Header photo, section sidebar, text, photo                                                                                                                                                                                                   |
| ✅     | Our Values             | The Vision and Values poster as a picture, with its words laid invisibly over it so they can be selected, copied, found with Find, and read by screen readers (as in a scanned PDF); plus a link to the PDF (rebuilt so its text is correct) |
| ✅     | Neighborhood           | Text plus Google map with an "Open in Google Maps" link                                                                                                                                                                                      |
| ✅     | Contact                | Intro text beside the contact form                                                                                                                                                                                                           |
| ✅     | Thank you              | Shown after the contact form is sent                                                                                                                                                                                                         |
| ✅     | Page not found         | Friendly 404 page with links to every page                                                                                                                                                                                                   |
| ✅     | Our Members            | 24 member profiles in two columns, each with portrait photos, from a list in the page file (easy to add or remove a member)                                                                                                                  |
| ✅     | Living in Cohousing    | Photo, respect and responsibility lists                                                                                                                                                                                                      |
| ✅     | Our Building           | Photo and text                                                                                                                                                                                                                               |
| ✅     | Take our Tour          | The two YouTube videos (privacy-enhanced YouTube player, which sets no cookies until played)                                                                                                                                                 |
| ✅     | FAQs                   | 18 questions in one column, no sidebar, as now                                                                                                                                                                                               |
| ✅     | Available Homes        | Unit 201 listing with the captioned photo gallery (click to enlarge); all 10 photos show (3 are blank on the current site)                                                                                                                   |
| ✅     | Amenities              | Six photo tiles in two columns                                                                                                                                                                                                               |
| ✅     | Resale                 | Text                                                                                                                                                                                                                                         |
| ✅     | Important Documents    | 37 PDFs, now stored with the site in `static/documents/`; old PDF addresses redirect to the new ones                                                                                                                                         |
| ✅     | Take Our Tour (Resale) | `/take-our-tour-resale`, linked from the Resale sidebar, with its own two videos                                                                                                                                                             |
| ⏳     | Newsletter archive     | One page per Mailchimp issue, index page, signup form (see plan)                                                                                                                                                                             |

Every page in the menus is now rebuilt. Other published WordPress pages (old open-house
pages, ad landing pages, History, Membership, two 2018 blog posts, "OLD" drafts) were not
rebuilt, by decision; their addresses redirect to the closest page (`static/_redirects`).
If a page is ever missing, menu links to it go to the live WordPress page automatically
(`src/lib/links.js`).

## Layout and navigation

| Status | Feature                                                                                                                                                 | Replaces                                          |
| ------ | ------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------- |
| ✅     | Same header and footer on every page, defined once (`+layout.svelte`)                                                                                   | Astra theme / Astra Pro                           |
| ✅     | Wide screens: menu with dropdowns that slide down and fade in (0.2 s, like Astra)                                                                       | Astra Pro menus                                   |
| ✅     | Dropdowns work with hover, click/tap and keyboard (Enter opens, Escape closes)                                                                          | — (Astra: hover + keyboard)                       |
| ✅     | Under 922 px wide (same breakpoint as Astra): hamburger button opens a menu that slides in from the left, with expandable sections                      | Astra mobile header                               |
| ✅     | Current page highlighted in menus and sidebar                                                                                                           | Astra                                             |
| ✅     | Section sidebar on inner pages (moves below the text on phones); a section can list different pages in its sidebar than in its dropdown, as Resale does | Sidebar Manager + menu widget                     |
| ✅     | Wide header photo on inner pages                                                                                                                        | Astra Hooks                                       |
| ✅     | Footer: menu row, "Come Home to Community." band, copyright (year updates itself), address, Facebook                                                    | Astra footer builder                              |
| ✅     | Footer menu items for dropdown sections now link to the section's first page (they went nowhere before)                                                 | —                                                 |
| ✅     | "Back to top" button                                                                                                                                    | Astra scroll-to-top                               |
| ✅     | Announcement banner on the home page, turned on/off in `src/lib/data/site.js`                                                                           | Hand-placed banner                                |
| ✅     | Self-hosted fonts: Lato (headings), Assistant (text), Merriweather (sidebar)                                                                            | Google Fonts request / Custom Fonts / Adobe Fonts |
| ✅     | Print styles (no menus/footer, link addresses shown)                                                                                                    | —                                                 |

## Photos

| Status | Feature                                                                                                                                                                                | Replaces                                                   |
| ------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------- |
| ✅     | Every photo converted at build time to AVIF/WebP/JPEG in several widths; phones download small files                                                                                   | WordPress image sizes / LiteSpeed Cache image optimization |
| ✅     | Width and height set on every image so pages don't jump while loading                                                                                                                  | —                                                          |
| ✅     | Photos below the first screen load only when scrolled to (lazy loading)                                                                                                                | —                                                          |
| ✅     | Slider: fades every 5 s; Pause/Play button; previous/next arrows; numbered dots; pauses on hover or keyboard focus; no auto-rotation for visitors whose device asks for reduced motion | Soliloquy + CSS addon                                      |
| ✅     | Gallery: 4 columns (2 on phones); click a photo to open it large; arrows and keyboard arrows move between photos; Escape closes                                                        | Responsive Lightbox & Gallery                              |
| ✅     | Every photo has a written description (alt text) — the current site's gallery photos have none                                                                                         | —                                                          |
| 🔧     | Gallery originals: most current gallery photos are only 300 px wide, so they look soft when enlarged. Replace with the original camera files for sharp enlargements                    | —                                                          |

## Contact form

| Status | Feature                                                                                                                     | Replaces                  |
| ------ | --------------------------------------------------------------------------------------------------------------------------- | ------------------------- |
| ✅     | Same fields as today; required fields marked with * and explained                                                           | Contact Form 7            |
| ✅     | Browser checks required fields and email format; problems highlighted only after a field is used                            | Contact Form 7 validation |
| ✅     | Spam protection with an invisible "honeypot" field plus Netlify's spam filter — no CAPTCHA picture to type                  | Really Simple CAPTCHA     |
| 🔧     | Messages handled by Netlify Forms (free, unlimited). Set the notification email address in the Netlify dashboard            | Contact Form 7 + PHP mail |
| 🔧     | "Add me to your mailing list" is recorded in the message; someone still adds the person to Mailchimp by hand (same as now?) | —                         |
| 💡     | Optional: add the person to Mailchimp automatically                                                                         | —                         |

## Search engines, sharing and analytics

| Status | Feature                                                                                                                                                                                                     | Replaces                       |
| ------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------ |
| ✅     | Page titles and hand-written descriptions for each page (in each page's Markdown file)                                                                                                                      | All in One SEO                 |
| ✅     | Link previews (Open Graph / Twitter card): title, description and photo when shared on Facebook, in texts and emails                                                                                        | All in One SEO                 |
| ✅     | Canonical addresses, `sitemap.xml` (updates itself), `robots.txt`                                                                                                                                           | All in One SEO                 |
| 🔧     | Test copy hidden from search engines (`X-Robots-Tag: noindex` in `static/_headers`). Remove that line at go-live                                                                                            | —                              |
| ✅     | Structured data telling Google the community's name, address and Facebook page                                                                                                                              | All in One SEO                 |
| ✅     | Same page addresses as WordPress (`/about-pdx`, `/contact`, …), so old links and QR codes keep working                                                                                                      | —                              |
| 🔧     | Redirects for old addresses (`static/_redirects`): every published WordPress page and Important Documents PDF is covered. Still to decide: old `/wp-content/uploads/…` image links used in past newsletters | —                              |
| 🔧     | Google Analytics, loading only on the live domain (tests and previews don't count). Uses the existing tag ID. Decide: keep GA (and possibly a cookie notice) or switch to a cookieless counter              | Site Kit by Google + WPConsent |
| ⏳     | Keep Google Search Console verification (DNS record or meta tag)                                                                                                                                            | Site Kit                       |

## Accessibility

| Status | Feature                                                                                                                                           |
| ------ | ------------------------------------------------------------------------------------------------------------------------------------------------- |
| ✅     | "Skip to main content" link                                                                                                                       |
| ✅     | One heading 1 per page, headings in order (the current home page has three h1s)                                                                   |
| ✅     | Clear focus outline for keyboard users on every link and button                                                                                   |
| ✅     | Menus, slider, lightbox and phone menu fully usable by keyboard and screen reader; while the phone menu is open the rest of the page is set aside |
| ✅     | Large readable text (about 23 px on computers, 18–19 px on phones), as today                                                                      |
| ✅     | Link and button colors darkened slightly to meet contrast rules (old link blue and button green were too light)                                   |
| ✅     | Respects the "reduce motion" setting                                                                                                              |
| ✅     | Banner text that is baked into the banner photo is given as the link's text                                                                       |
| ✅     | Automated check (axe) passes on every page at phone and computer widths                                                                           |
| 🔧     | The home-page banner's text is part of the image and is small on phones. Better: real text over a photo                                           |
| ⏳     | Quick test with a phone screen reader (VoiceOver) before launch                                                                                   |

## Speed and security

| Status | Feature                                                                                            | Replaces                               |
| ------ | -------------------------------------------------------------------------------------------------- | -------------------------------------- |
| ✅     | Every page is plain prebuilt HTML on Netlify's global network — nothing to hack, nothing to update | Anti-Malware Security, LiteSpeed Cache |
| ✅     | Security headers and long-term caching for unchanging files (`static/_headers`)                    | —                                      |
| ✅     | No database, no PHP, no plugin updates                                                             | WordPress itself                       |

## Editing and maintenance

| Status | Feature                                                                                            | Replaces                                 |
| ------ | -------------------------------------------------------------------------------------------------- | ---------------------------------------- |
| ✅     | Page text in plain Markdown files (`src/content/`), separate from the code                         | WordPress editor / Spectra               |
| ✅     | Menu in one small file (`src/lib/data/nav.js`)                                                     | WordPress menus                          |
| ✅     | Site settings in one file (`src/lib/data/site.js`): address, Facebook, banner, analytics           | Astra Customizer                         |
| ✅     | `CLAUDE.md` explains the site's structure and rules to any future Claude session                   | —                                        |
| 🔧     | Sveltia CMS web editor at `/admin`, configured but not yet connected (needs the GitHub repository) | WordPress admin                          |
| ⏳     | Git history on GitHub (every change recorded and undoable)                                         | Duplicate Page, migration/backup plugins |
| ⏳     | Netlify deploy previews: see a change before it goes live                                          | —                                        |
| ⏳     | Claude skill for adding a newsletter issue + one-page instructions for Trudy                       | —                                        |

## Planned additions

| Status | Feature                           | Notes                                                                     |
| ------ | --------------------------------- | ------------------------------------------------------------------------- |
| ⏳     | Site search (Pagefind)            | Runs after the build, no server; header search box                        |
| ⏳     | Newsletter archive from Mailchimp | Full issues as pages; searchable; signup form on each issue               |
| ⏳     | Launch checklist                  | Redirect list, Search Console, form email, analytics decision, DNS switch |
