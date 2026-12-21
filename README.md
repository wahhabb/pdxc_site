# PDX Commons website (sample)

A sample rebuild of pdxcommons.com in SvelteKit 3: the Home page and the About section
(About PDX Commons, Our Values, Neighborhood, Contact). Menu items for pages not yet rebuilt
link to the current WordPress site.

- `FEATURES.md` — everything the site does, and what's still to come
- `CLAUDE.md` — how the site is organized (for Claude, and for people too)

## See it on your computer

You need Node.js 22 or newer (`node --version`). In Terminal:

```sh
cd ~/Documents/"PDXC Website"/pdxc-website
npm install        # first time only; downloads the tools (a few minutes)
npm run dev -- --open
```

That opens the site at http://localhost:5173 and updates instantly as files change.
Press Ctrl-C in Terminal to stop it.

To see exactly what visitors would get (optimized photos and all):

```sh
npm run build && npm run preview -- --open
```

## Try the phone layout

In Chrome or Safari, make the window narrow (under about 920 px) to get the hamburger menu, or
use the browser's developer tools device mode.

## Not yet working in the sample

- The contact form only works once the site is on Netlify (Netlify Forms).
- Google Analytics only runs on the real pdxcommons.com address.
- The `/admin` editor needs the GitHub repository first.
