# Tasks: Jay Studios Work-First Redesign

The plan is in [plan.md](plan.md), and the spec in [SPEC.md](../SPEC.md). Work on branch `redesign`, and release once (T14).

- [ ] **T0: Email the client for the missing inputs** (send now; this doesn't block coding)
  - Ask for: the Pixieset download pin and which collections to show; 4–8 team and behind-the-scenes photos (landscape, ≥ 2000 px); a confirm-or-correct list of client, year and one-liner for each project; any real testimonials; a higher-resolution Transformation 5.0 export; the motion "Others" folder.
  - Acceptance: the email is sent.
  - Files: none

- [x] **T1: Housekeeping and routing fix**
  - Acceptance:
    - `.gitignore` has `dist/`, `assets/portfolio/` and `.DS_Store`, and `dist/` is removed from the git index.
    - The uncommitted edits to `Portfolio.jsx` and `styles.css` are discarded.
    - `css/` and `assets/logo.png` are deleted.
    - `vite.config.js` has `base: '/'`.
    - `public/.htaccess` handles the SPA fallback and cache headers.
    - A `NotFound` route exists.
  - Verify: `npm run build && npm run preview`. Opening `/about` and `/nope` directly gives the page and the 404 page. `git status` shows no `dist/` and no `assets/portfolio/`.
  - Files: `.gitignore`, `vite.config.js`, `public/.htaccess`, `src/App.jsx`, `src/pages/NotFound.jsx`

- [x] **T2: Encode all media** *(after the full-video decision in plan.md)*
  - Acceptance:
    - `scripts/encode-media.sh` turns everything in `assets/portfolio/` into `public/media/<slug>/` (WebP images, preview loops, posters, full videos) and cuts `public/media/site/showreel{,-480}.mp4`.
    - Every output stays within the media budgets in plan.md.
  - Verify: running the script twice gives the same result. `du -sh public/media/*` is within budget. Spot-check 3 files by eye.
  - Files: `scripts/encode-media.sh`, `public/media/**`

- [x] **T3: Site data and social icons**
  - Acceptance:
    - `src/data/site.js` holds the phone, email, location, social links (IG, FB, Threads) and the 5 services.
    - `SocialIcons` renders inline SVG logos with `aria-label`s.
    - The footer and contact page use it.
    - "Social Media Management" is gone everywhere.
  - Verify: `grep -rn "Social Media Management\|IG<\|FB<\|TH<" src` is empty. Each of the three links opens the right profile.
  - Files: `src/data/site.js`, `src/components/SocialIcons.jsx`, `src/components/Footer.jsx`, `src/data/content.js`, `index.html`

- [x] **T4: Project data and media check**
  - Acceptance:
    - `src/data/projects.js` follows the spec's schema for the 8 projects in the plan table, with draft summaries marked `// TODO confirm`.
    - `scripts/check-media.mjs` fails on a missing file or a duplicate slug.
  - Verify: `node scripts/check-media.mjs` passes. Renaming one file makes it fail with the path named.
  - Files: `src/data/projects.js`, `scripts/check-media.mjs`, `package.json` (add a `prebuild` script)

- [x] **T5: Design foundation** *(needs your font pick)*
  - Acceptance:
    - 2–3 display font options shown for you to choose from.
    - The chosen font loaded.
    - Dark-first tokens in `:root`, with the type scale and spacing redone.
    - The navbar and footer restyled.
    - Leftover CSS for removed sections deleted.
  - Verify: `npm run dev` shows the new navbar and footer on every route. No horizontal scroll at 360 px.
  - Files: `index.html`, `src/styles.css`, `src/components/Navbar.jsx`, `src/components/Footer.jsx`

- [x] **T6: Shared media components**
  - Acceptance:
    - `ProjectCard`: cover image, plus a preview loop that plays on hover or when in view, and doesn't autoplay under reduced motion.
    - `PreviewVideo`: muted and `playsinline`, loads only once near the viewport.
    - `Lightbox`: native `<dialog>`; Esc, backdrop click and arrow keys work; focus goes back to the image that opened it.
    - `VideoPlayer`: poster with a play button; the full MP4 loads only on click.
  - Verify: try each on a test page in dev with keyboard only and with reduced motion on. The network panel shows no video requests before scrolling or clicking.
  - Files: `src/components/{ProjectCard,PreviewVideo,Lightbox,VideoPlayer}.jsx`, `src/styles.css`

- [x] **T7: Project page `/portfolio/:slug`**
  - Acceptance:
    - Spec R4 is met: details, media in order, portrait media in columns, the lightbox, next and previous links, and a call to action that goes to `/contact?service=`.
    - Each project sets its own page title and meta description.
    - An unknown slug shows the 404 page.
  - Verify: open all 8 projects directly by URL, and check one portrait-heavy project (`chsg-videography`) on a phone.
  - Files: `src/pages/Project.jsx`, `src/App.jsx`, `src/styles.css`

- [x] **T8: Portfolio index `/portfolio`**
  - Acceptance:
    - The grid shows every project, with the filter kept in `?c=`.
    - Empty categories (Photography, for now) are hidden.
    - No link goes off-site.
    - The old gradient, emoji and testimonial code is removed.
  - Verify: `/portfolio?c=motion-graphics` opened directly shows the right filter. `grep -rn "drive.google\|pixieset\|Client Name" src` is empty.
  - Files: `src/pages/Portfolio.jsx`, `src/data/content.js`, `src/styles.css`

- [x] **T9: Home page**
  - Acceptance:
    - Showreel hero (480p on mobile, poster only under reduced motion), a one-line statement, "View work" and "Start a project".
    - Featured projects, a compact services row and the closing call to action.
    - The stats, "Why Choose Us" grid and parallax logo are removed.
  - Verify: Lighthouse mobile on `npm run preview` shows ≥ 85 for performance and LCP under 2.5 s. The network panel shows ≤ 2 MB loaded with no interaction.
  - Files: `src/pages/Home.jsx`, `src/data/content.js`, `src/components/StatCounter.jsx` (delete), `src/styles.css`

- [x] **T10: Services page**
  - Acceptance: five services, each with a description, its offer list and 2–3 related project thumbnails linking to their project pages.
  - Verify: each `/services#<id>` anchor scrolls to its section, and every thumbnail opens the right project.
  - Files: `src/pages/Services.jsx`, `src/styles.css`

- [x] **T11: About page** — founder portrait + 4 project stills; founder name still TODO
  - Acceptance:
    - The logo and "JS" blocks are replaced with at least 4 real photos (compressed with the image rules).
    - The story is tightened, with mission and vision and a condensed process.
    - The logo appears only in the navbar and footer.
  - Fallback if the photos haven't arrived by T13: use stills from the project work and tell the client the slot is ready for team photos. **Your call when we get there.**
  - Verify: `grep -n "logo.png" src/pages` is empty.
  - Files: `src/pages/About.jsx`, `public/media/site/about-*.webp`, `src/styles.css`

- [ ] **T12: Mailbox, DNS and the working contact form** — form live and delivering (tested on jaystudioshq.com 30 Dec); still needs the info@ mailbox + SPF/DKIM/DMARC in cPanel, and a real test send
  - Acceptance:
    - The `info@jaystudioshq.com` mailbox exists in cPanel, with SPF, DKIM and DMARC records set.
    - A Web3Forms access key is registered to info@.
    - The contact form `fetch`-POSTs to Web3Forms with a honeypot field.
    - It shows sending, sent and error states, falling back to `mailto:` on error.
    - A `?service=` value in the URL pre-selects the service.
  - Verify: a test submission arrives in info@ within 1 minute, and a mail-tester.com score is ≥ 9/10. With the network offline, the error state appears.
  - Files: `src/pages/Contact.jsx`, `src/data/site.js` (access key), `src/styles.css`

- [ ] **T13: Pre-release QA** — automated checks done 29 Dec; still needs a real Android phone + Safari pass (a person), and criterion 3 for transformation-5 (needs the higher-res export)
  - Acceptance:
    - Every success criterion in SPEC.md is checked, except the live-only checks: criterion 2 (live URLs return 200) and criterion 5 (live form delivery).
    - Accessibility ≥ 95 on Home, Portfolio and one Project page.
    - Tested on a real Android phone and in Safari.
  - Verify: the grep commands from the spec, a Lighthouse run for each page, and `node scripts/check-media.mjs`.
  - Files: fixes only

- [ ] **T14: Release** — deployed + verified live 30 Dec (routes 200, live form send OK, Lighthouse A11y/BP/SEO 100); merged to main. Left: client summary email (after info@ exists)
  - Acceptance:
    - `npm run build`, then upload `dist/` to `public_html`, including `.htaccess` and `media/`.
    - Spec criteria 2 and 5 rechecked on the live domain.
    - `redesign` merged into `main`.
    - One summary email sent to the client with the mailbox login.
  - Verify: `curl` returns 200 for `/about`, `/portfolio`, `/portfolio/loore` and `/contact` on https://jaystudioshq.com.
  - Files: none (deploy)
