# Plan: Jay Studios Work-First Redesign

This plan implements [SPEC.md](../SPEC.md). The task list is in [todo.md](todo.md).

## What's in `assets/portfolio/` (raw source, gitignored)

| Folder | Contents | Maps to project (slug) | Category |
|---|---|---|---|
| `Loore/` | 5 square JPGs (~3000 px) + 1 MP4 (8.6 s, 16:9) | `loore` | Graphic Design (brand identity) |
| `Victorious in Praise/` | 10 portrait JPGs (2400×3000, ~3 MB each) | `victorious-in-praise` | Graphic Design (event branding) |
| `Motion Graphics/` | 12 MP4s, 10–15 s, 2400×1350. "Now Ministering", lower thirds, "Follow Us MYP", "MYP Breaker" | `mid-year-praise-2026` | Motion Graphics |
| `LFC FUTA/` | 3 MP4s, 7–9 s (2 landscape, 1 portrait 2700×4800) | `lfc-futa` | Motion Graphics |
| `Transformation 5.0/` | 1 MP4, 9 s, 960×540 (low resolution) | `transformation-5` | Motion Graphics |
| `CHSG/` | 6 short MP4 ads, 4.5–28 s, mostly portrait | `chsg-motion` | Motion Graphics |
| `CHSG SCC/` | 4 MP4s, 50–105 s, portrait, two in 4K (~120–150 MB each) | `chsg-videography` | Videography |
| `NY Vids/` | 2 MP4s, 39 s and 75 s, portrait | `ny-videography` | Videography |
| *(missing)* | Photography; the motion "Others" folder from the links PDF | — | Needs Pixieset pin; ask about "Others" |

**Assumed mapping, please check:** `Motion Graphics/` is the "Mid Year Praise 2026" Drive folder (the files say "MYP"), and `NY Vids/` is videography "Others". The motion "Others" folder doesn't appear to be here.

## Approach

1. **Lock things down first.** Before anything else, add `dist/`, `assets/portfolio/` and `.DS_Store` to `.gitignore`, so the 1 GB of raw files never gets committed by accident.
2. **Media before UI.** Pages can't be judged without real media, so compress everything first. A single script, `scripts/encode-media.sh`, holds the exact command for each file. It's easy to re-run, and better than running 45 commands by hand. Output goes to `public/media/<slug>/`.
3. **Data before pages.** `projects.js` and `site.js` define what every page renders, and `check-media.mjs` checks them.
4. **Build pages from the inside out.** Shared components come first, then Project (the most complex page), then Portfolio, then Home (which reuses both). About, Services and Contact come last, because About and Contact depend on things from the client and the mailbox.
5. **Release once.** Everything sits on a branch until every success criterion in the spec passes. Then there's one upload and one email to the client.

## Dependency graph

```
T1 housekeeping ─┬─> T2 encode media ──> T4 projects.js + check ──┬─> T7 Project page ──> T8 Portfolio ──> T9 Home ─┐
                 │                                                 │                                               │
                 ├─> T3 site.js + SocialIcons ─────────────────────┤                                               ├─> T13 QA ─> T14 release
                 │                                                 ├─> T10 Services ───────────────────────────────┤
                 └─> T5 design foundation (font approval) ─> T6 shared media components ─┘                         │
                                                                   T11 About  (blocked: client photos) ────────────┤
   T0 client email (now) ─────────────────────────────────────────>                                                │
   T12 mailbox + DNS + Web3Forms + Contact page ───────────────────────────────────────────────────────────────────┘
```

**Can run in parallel:** T0, T3, T5 and T12 (the operations part) alongside T2. Encoding media mostly means waiting on ffmpeg.

## Media budgets

| Output | Rule |
|---|---|
| Images | WebP, 1600 px on the long edge plus an 800 px version, quality 80. Target ≤ 300 KB at 1600 px. |
| Preview loop (tiles, home) | ≤ 8 s, 720 px on the short edge, no audio, CRF 28, target ≤ 1.5 MB |
| Full video (project page) | 720p (1280 px on the long edge), audio kept, CRF 26, `preload="none"`, loads only on click |
| Poster | WebP frame from 1 s in, same size as the preview |
| Showreel (home hero) | 15–20 s cut from Mid Year Praise, LFC FUTA, CHSG and Loore pieces. 720p, no audio, target ≤ 2.5 MB. A 480p version for mobile. |

## Decision needed before T2

**Full-length videos: self-host or YouTube?** There's no YouTube or Vimeo channel to use. I recommend **self-hosting** compressed 720p versions: no third party, no channel to set up, and Namecheap bandwidth is unmetered.

The catch: the 50–105 s CHSG SCC and NY Vids pieces come out at roughly 8–20 MB each at 720p. That breaks the spec's "nothing over 5 MB in git" rule. Two options:
- **(a)** Raise the limit to 25 MB just for `public/media/**/full.mp4`. This is my recommendation. It adds about 100 MB to the repo once.
- **(b)** Gitignore the full-length files and upload them to cPanel separately.

## Risks

| Risk | Mitigation |
|---|---|
| Portrait 9:16 videos look awkward in a landscape grid | Tiles use a fixed aspect ratio with `object-fit: cover`. Project pages show portrait media in a 2–3 column layout, not full width. |
| Transformation 5.0 is only 960×540 | Show it smaller; don't feature it. Ask whether a higher-resolution export exists. |
| The client sends photos late, blocking About and Photography | T0 goes out now. Release isn't blocked on Photography: its filter is hidden while it has no projects. About is blocked; see todo. |
| The home page is too heavy because of the showreel | The 2 MB budget is checked in T13. The mobile version is 480p. Under reduced motion, only the poster shows. |
| `base: '/'` breaks the site if it's ever served from a subfolder | It's served at the domain root. Note this in the README. |
| Uncommitted edits to `Portfolio.jsx` and `styles.css` | The portfolio page is being rewritten anyway (T8), so discard them in T1. |

## Checkpoints

- **After T4:** `node scripts/check-media.mjs` passes, and `du -sh public/media` is within the expected size.
- **After T7–T8:** walk through the Portfolio and Project pages on `npm run preview` on a phone (local network) before building Home.
- **After T13:** every success criterion in SPEC.md is ticked before upload.
