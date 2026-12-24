
# Project Context

This is a professional website for a recently graduated italian nutritionist
biologist, Dott.ssa Greta Colombo. The goal is to establish trust, showcase
scientific rigor, and attract clients for consultations.

It is a single landing page: header, hero, credentials, about, services with
prices, how it works, reviews, a call-to-action band, FAQ, contacts, footer.

# Tech Stack

- React 18 + Vite 6
- Tailwind CSS **3.4** (not v4) with PostCSS
- GSAP + ScrollTrigger for motion (`src/hooks/useMotion.js`)
- Fonts self-hosted from npm (`@fontsource-variable/*`); do not load Google Fonts

Commands: `npm run dev` (preview at http://localhost:5173), `npm run build`
(output in `dist/`), `npm run preview` (serve the built site).

# Where things live

- `src/data/brand.js` - phone, email, address, hours, albo, P. IVA, photo paths,
  navigation. Change contact details here, once.
- `src/components/sections/` - one file per page section.
- `src/components/ui/` - Button, Icon, Eyebrow, Portrait, Curve, ServiceMark.
- `src/index.css` - design tokens and the few custom classes.
- `tailwind.config.js` - the palette as Tailwind colours.

# Design System

- Always reference `docs/design_system.md` for the full palette and tone of voice.
- Palette: deep petrol `#0D3A42` and `#14606B` for structure, saffron `#F0A81E`
  for every call to action, olive `#4F6A28` as the vegetal accent, on the
  ground `#F1F5F4`. Text on saffron is always petrol-deep, never white.
- The earlier violet/pink palette was dropped on 2026-09-21: it read as a
  site addressed to women only. Do not reintroduce pink or magenta.
- Light theme only. Never put a gradient on text.
- Typography: **Fraunces** for display and headings, **Plus Jakarta Sans** for
  body and UI. Do not use Inter or Roboto.

# Assets

Real assets live in `public/asset/` (singular, not `assets/`) and are served
from `/asset/...`:

- `hero.jpeg`, `about_portrait.jpeg` - the two portraits, cropped to 4:5 in CSS
  by `Portrait`; never edit the files to change the crop. `hero.jpeg` is a
  900 px web copy; the full-size original is `docs/originals/hero.jpeg`.
- `monogram.png` - the monogram hue-shifted to teal-green-saffron. This is what
  the header, footer and favicon use. Derived from `docs/originals/logo.svg`
  (GC monogram plus wordmark in the old violet/pink, kept out of `public/` so it
  does not ship; it needs a redraw in the current palette before any use).

Use these rather than stock photography. Only genuinely missing imagery may be a
sized placeholder.

# Publishing

- The live site is https://gretacolombo.it, served by Cloudflare Workers (static
  assets, `wrangler.jsonc`). Cloudflare rebuilds it on every push to `main` of
  the GitHub repo (build `npm run build`, publish `dist`). The repo is currently
  public.
- The domain is registered at Aruba; its DNS is managed in Greta's Cloudflare
  account. Mail stays on Aruba: do not touch the `MX` or `mx` records.
- `www` redirects to the root domain (Cloudflare Redirect Rule).
- The contact form posts to Web3Forms (`FORM` in `brand.js`, `Contatti.jsx`).
  The access key decides the receiving inbox. It is the `VITE_FORM_KEY` build
  variable of the Cloudflare Worker (Settings > Build), and in `.env.local` for
  local tests. Never write the key in a tracked file. Without a key the form
  tells the visitor to write by email.
- Cloudflare free plan: 3,000 build minutes a month, one build at a time.
- Netlify, the previous host, stays on until the DNS change has reached every
  visitor (not before 2026-12-27). While it is on it also rebuilds on every
  push, at 15 of its 300 monthly credits. After it is stopped, remove
  `netlify.toml` and this bullet.
- Placeholders still to replace: albo number and P. IVA (`brand.js`) and the
  three reviews (`Recensioni.jsx`). Never invent reviews, titles or numbers.
- Media are web-sized: photos at most about 1100 px. Resize new files first.
- A privacy policy is still missing; a cookie banner is needed if tracking is
  added.

# Two people edit this project

Greta (owner, not a programmer) and Tommy both change the site through Claude,
from different computers.

- Before the first edit of a session, run `git pull --rebase`.
- Publish only when the user asks ("pubblica"). First run `npm run build`; then
  commit, `git pull --rebase`, `git push`.
- Never force push and never rewrite history. To undo a published change, use
  `git revert`.
- If there is a merge conflict, explain the two versions in plain words and ask
  which one to keep.
- Ask before deleting files or removing a section of the page.

# Talking to the user

- Reply in Italian, in plain words. No Git or code jargon unless asked: say
  "salvo e pubblico", not "commit e push".
- After a change, show the preview and say what changed.
- Account creation, passwords and payments are the user's own actions.

# AI Instructions

- Write clean, modular React components.
- Keep comments in the code in English.
- Page copy is in Italian.
- For commands, use standard npm scripts (e.g., `npm run dev`).
- Keep contact data and content in `src/data/`, not inside components.
- **The repo is the source of truth** for the site.
