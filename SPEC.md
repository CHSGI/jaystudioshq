# Spec: Jay Studios Work-First Redesign

Status: **Draft, awaiting approval**
Source: client email "Requested Changes on jaystudioshq.com" (28 Sep 2026), the "Jay Studios Portfolio links" PDF, and the intent agreed on 29 Dec 2026.

## Objective

Rebuild jaystudioshq.com so it opens on the work. A showreel or hero project comes first, the portfolio is the main way around the site, and the copy is lean. Every portfolio item shows real images and video previews on the site itself. All four of the client's requests are covered, and everything ships in **one release** as a goodwill delivery for the stalled September job.

**Users**
- Prospective clients (brands, churches, events, businesses in Nigeria, mostly on mobile). They should judge the quality of the work within 5 seconds of landing.
- The client. They should see their four requests done and a site that feels professional and personal.

**The client's four requests and how this spec covers them**

| # | Request | Covered by |
|---|---|---|
| 1 | Add the projects to the Portfolio page | R3, R4: portfolio index plus a page for each project with media hosted on the site |
| 2 | Social links for IG, FB and Threads (@jaystudioshq), using each platform's logo | R7 |
| 3 | About page: more visual and personal, less logo | R6 |
| 4 | info@jaystudioshq.com mailbox | R9 (operations, not code) |
| — | Links PDF: "Social Media should be removed for now" | R8 |

## Requirements

### R1. Routing and hosting
- Routes: `/`, `/portfolio`, `/portfolio/:slug`, `/about`, `/services`, `/contact`, plus a styled 404 page for unknown paths.
- Opening any route directly, or refreshing it, works on the live host (Namecheap LiteSpeed). Add `public/.htaccess` that sends requests for missing files to `index.html`, and set long cache headers for `/assets/*` and `/media/*`.
- `base` in `vite.config.js` changes from `'./'` to `'/'` so nested routes like `/portfolio/loore` resolve assets correctly.

### R2. Home page (work-first)
- Hero: a full-screen showreel loop (muted, autoplay, looping, `playsinline`) with a poster image, a one-line statement and two calls to action: "View work" and "Start a project".
- Featured work: 4–6 projects from the data file (`featured: true`), shown large, each opening its project page.
- Services: a single compact row with one line per service, linking to `/services`.
- Closing call to action pointing to contact.
- **Removed:** stat counters ("100% Client Focus", "360°"), the "Why Choose Us" grid, the parallax logo in the hero, and the duplicated logo in the about section.

### R3. Portfolio index (`/portfolio`)
- A grid of every project, filterable by Graphic Design, Motion Graphics, Photography and Videography. The filter is kept in the URL query (`?c=motion-graphics`) so a filtered view can be shared.
- Each tile shows the project's cover image. On hover (desktop) or when scrolled into view (mobile), motion and video tiles play a muted preview loop.
- Clicking a tile goes to `/portfolio/:slug`. **No tile links off-site.**

### R4. Project page (`/portfolio/:slug`)
- Title, category, client, year, and a 1–3 sentence summary.
- Media in the order listed in the data file: images, preview loops, and optionally one full-length video embed.
- Images open full-size in a lightbox built on native `<dialog>`. It closes with Esc or the backdrop, uses arrow keys for next and previous, and is usable with a keyboard.
- Full-length videos use a click-to-load embed. A poster and play button come first, and the YouTube or Vimeo iframe loads only on click, so no third-party script runs on page load.
- Links to the next and previous projects, and a "Start a similar project" button that goes to `/contact?service=<category>`.
- Page title and meta description are set for each project.

### R5. Services (`/services`)
- Five services (Graphic Design, Motion Graphics, Photography, Videography, Production). Each has a short description, its offer list, and 2–3 thumbnails of related projects pulled from the data file.

### R6. About (`/about`)
- Replace the logo and "JS" mark blocks with real images: team or founder photos, behind-the-scenes shots, and studio or working shots.
- A short studio story, mission and vision (existing copy, tightened), and a condensed creative process.
- The logo appears only in the navbar and footer.

### R7. Social links
- Instagram, Facebook and Threads, all @jaystudioshq, shown with each platform's logo as an inline SVG and an `aria-label`.
- One source of truth in `src/data/site.js`, used by the footer, contact page and any call to action.
- URLs: `https://www.instagram.com/jaystudioshq`, `https://www.facebook.com/jaystudioshq`, `https://www.threads.com/@jaystudioshq`.

### R8. Content cleanup
- Remove "Social Media Management" from services, home page, contact form options, footer and meta description.
- Remove the fake testimonials ("Client Name"). Bring the section back only when real ones arrive.
- Replace emoji icons with SVGs, or remove them.
- Delete the dead files: `css/styles.css`, `assets/logo.png`, root `index.html` leftovers (if any differ from the Vite entry), and the committed `dist/`.

### R9. Contact and email (operations)
- Create the `info@jaystudioshq.com` mailbox in the Namecheap cPanel. The MX records already point at Namecheap hosting.
- Add SPF, DKIM and DMARC records so mail from info@ doesn't land in spam.
- Send the client the webmail URL, login details and IMAP/SMTP settings for phone setup.
- The contact form posts to a hosted form service (Web3Forms; see Open Questions) that delivers to info@. It shows real states for sending, sent and error (with a fallback to `mailto:`), and includes a honeypot field for spam.
- Pre-select the service when one arrives in `?service=` from a project page.

### R10. Visual design direction
- Dark-first (`--dark-bg #0A0A0A`) so the work stands out, with the brand oranges kept as the only accent.
- A display typeface for headings, paired with Inter for body text, loaded from Google Fonts with `display=swap`. The display face is to be chosen and approved before any page is built.
- Large imagery and generous spacing, with copy kept to a minimum: no paragraph longer than 3 sentences on the home or portfolio pages.
- Motion is subtle and respects `prefers-reduced-motion`. Under reduced motion, preview loops don't autoplay and show their poster instead.

## Tech Stack

No new runtime dependencies.
- React 19, React Router 7, Vite 6 (existing).
- Native `<dialog>` for the lightbox, native `<video>` for previews, and `IntersectionObserver` (already used by `useReveal`) for lazy loading and play-on-view.
- Contact form: `fetch` POST to Web3Forms. No SDK.
- Media processing: `ffmpeg` and `cwebp`, run locally by hand. They are not project dependencies.

## Commands

```
Dev:      npm run dev
Build:    npm run build                # outputs dist/, uploaded to public_html
Preview:  npm run preview              # serves dist/ locally to check before upload
Check:    node scripts/check-media.mjs # every path in projects.js exists under public/
```

Media preparation (one-off, per file):
```
# Image -> 1600w and 800w WebP
cwebp -q 80 -resize 1600 0 in.jpg -o public/media/<slug>/01.webp
cwebp -q 78 -resize 800 0  in.jpg -o public/media/<slug>/01-800.webp

# Video -> preview loop (≤8 s, 720p, no audio, ≤1.5 MB) + poster
ffmpeg -ss 0 -t 8 -i in.mp4 -vf "scale=-2:720,fps=30" -an -c:v libx264 -crf 28 -preset slow -movflags +faststart public/media/<slug>/preview.mp4
ffmpeg -ss 1 -i in.mp4 -frames:v 1 -vf "scale=-2:720" public/media/<slug>/poster.webp
```

## Project Structure

```
public/
  .htaccess                 → SPA fallback + cache headers (R1)
  logo.png
  media/<slug>/             → images (*.webp, *-800.webp), preview.mp4, poster.webp
  media/site/               → showreel loop, about-page photos
src/
  data/projects.js          → the only list of projects (schema below)
  data/site.js              → contact details, social links, services
  data/content.js           → remaining page copy (trimmed)
  components/               → Navbar, Footer, ProjectCard, PreviewVideo, Lightbox, VideoEmbed, SocialIcons
  pages/                    → Home, Portfolio, Project, About, Services, Contact, NotFound
  hooks/useAnimations.js    → existing useReveal (reused)
scripts/check-media.mjs     → media existence check
SPEC.md                     → this file
```

**Project data schema** (`src/data/projects.js`):
```js
export const projects = [
  {
    slug: 'loore',                       // URL id, kebab-case, never renamed
    title: 'Loore',
    category: 'graphic-design',          // graphic-design | motion-graphics | photography | videography
    label: 'Brand Identity',
    client: 'Loore',
    year: 2026,
    summary: 'Full brand identity for …',
    featured: true,
    cover: { src: 'media/loore/cover.webp', w: 1280, h: 720 },
    preview: 'media/loore/preview.mp4',  // silent 8 s loop for tiles; null for image-only projects
    media: [
      { type: 'image', src: 'media/loore/shirt.webp', srcSmall: 'media/loore/shirt-800.webp', w: 1600, h: 1600, alt: 'Black T-shirt with the Loore logomark' },
      { type: 'video', src: 'media/loore/reveal.mp4', poster: 'media/loore/reveal.webp', w: 1280, h: 720, caption: 'Logo reveal' },
    ],
    // Full videos are self-hosted 720p (decided 29 Dec 2026); no YouTube/Vimeo embeds.
  },
];
```

Initial projects (from the links PDF): Loore, Victorious In Praise, Mid Year Praise 2026, LFC FUTA, Transformation 5.0, CHSG Motion, Other Motion work, Photography collections (one project per Pixieset collection chosen), CHSG Videography, Other Videography.

## Code Style

Follow the existing conventions: function components, default exports, data kept in `src/data/*`, plain CSS in `src/styles.css` using `:root` tokens, and `Reveal` for scroll-in animations. Media paths are relative to `public/` and prefixed with `import.meta.env.BASE_URL`.

```jsx
export default function ProjectCard({ project }) {
  const { slug, title, label, cover, preview } = project;
  return (
    <Link to={`/portfolio/${slug}`} className="project-card">
      <img src={url(cover)} alt="" loading="lazy" decoding="async" width="800" height="600" />
      {preview && <PreviewVideo src={url(preview)} poster={url(cover)} />}
      <div className="project-card-meta"><h3>{title}</h3><span>{label}</span></div>
    </Link>
  );
}
```

- No inline `style={{}}` for layout. Use classes.
- Every `<img>` has `width`, `height`, `loading="lazy"` (except the hero) and meaningful `alt` (empty only for decorative images).
- No dependency added without asking.

## Testing Strategy

The site is mostly static, and the risk is in content and media, not logic. So the testing is light:
- `scripts/check-media.mjs`: fails if any `cover`, `preview`, `poster` or `media[].src` in `projects.js` is missing on disk, or if two projects share a slug. Run it before every build.
- `npm run build` must succeed with no warnings.
- Manual checklist on `npm run preview`: every route loads directly, filters work, the lightbox works with keyboard and touch, the form submits successfully and fails gracefully offline, and reduced motion is respected.
- Lighthouse (mobile) on Home, Portfolio and one Project page after deploy.
- No unit-test framework is added; nothing here has enough logic to justify one.

## Boundaries

- **Always:** keep all project data in `projects.js`; run `check-media.mjs` and the build before uploading; compress every media file with the commands above; set `alt` text; check on a real phone before telling the client.
- **Ask first:** adding any npm dependency; choosing the display font; which form service account and email it is registered under; publishing to a YouTube or Vimeo channel (whose account?); removing a page or route the client may link to.
- **Never:** link a portfolio tile to Google Drive or Pixieset; commit raw source media to git, or any file over 5 MB (except `public/media/**/full.mp4`, capped at 25 MB); put the form service key, cPanel or email passwords in the repo (the Web3Forms public access key is designed to be public, so it's the only exception); publish fake testimonials or stats.

## Success Criteria

1. None of these strings appear in `src/`: `Client Name`, `drive.google`, `pixieset`, `Social Media Management`, and no emoji used as an icon.
2. `curl -o /dev/null -w '%{http_code}'` returns `200` for `/about`, `/portfolio`, `/portfolio/loore` and `/contact` on the live domain.
3. Every project in the links PDF has a page with at least 3 media items, or 1 preview loop plus 2 images for motion and video projects.
4. Footer and contact page show IG, FB and Threads logos linking to @jaystudioshq. All three links open the correct profile.
5. A test submission of the contact form arrives at info@jaystudioshq.com within 1 minute and isn't in spam (checked with Gmail).
6. Lighthouse mobile on Home: Performance ≥ 85, Accessibility ≥ 95, LCP < 2.5 s, CLS < 0.1.
7. The home page transfers ≤ 2 MB before any user interaction, including the showreel loop.
8. The About page has at least 4 real photos, and the logo appears only in the navbar and footer.
9. Released in one deploy, then a single email to the client summarising the changes, the mailbox login, and what was removed and why.

## Open Questions

1. **Pixieset download pin.** Which photography collections should be shown? Ask the client.
2. **Showreel.** Is there an existing reel, or do we cut a 15–20 s loop from the motion projects? Your call, but it needs the source files.
3. **Full-length videos.** Host them on the client's YouTube or Vimeo channel (it needs to exist) or a channel you control? Or show only the preview loops for now?
4. **About-page photos.** Ask the client for team, founder and behind-the-scenes shots, ideally 4–8 landscape images at ≥ 2000 px.
5. **Project details.** Client name, year and a one-line summary for each project. Draft them yourself from the files and have the client confirm, or ask for them?
6. ~~Form service~~ **Decided:** Web3Forms, with the key registered to info@ once the mailbox exists.
7. **Display typeface.** Shortlist 2–3 options to approve before building pages.
8. ~~`dist/` in git~~ **Decided:** stop committing it. `dist/` is gitignored and uploaded to cPanel by hand.

## Decisions log

- 29 Dec 2026: spec approved. Web3Forms chosen. `dist/` removed from git.
- 29 Dec 2026: the raw Drive content lives in `assets/portfolio/` (about 1 GB, 29 MP4s and 15 JPGs). It is **gitignored source material**. Only compressed output in `public/media/` is committed. There is no photography folder yet, so Pixieset is still needed. Many videos are portrait (9:16), so tiles and project pages must handle portrait media.
