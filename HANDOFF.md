# Archivalab website handoff

This document describes the Archivalab static website as it exists today and is intended to be carried into a future chat.

## Project identity

- Product: Archivalab
- Tagline: Archival Digitization Workstation for Mac
- Website: `https://archivalab.app`
- Repository: `https://github.com/danlangsta/archivalappsite`
- Hosting: GitHub Pages with the root `CNAME` file set to `archivalab.app`
- Developer identity: Daniel Langston
- Copyright shown: `© 2027 Daniel Langston`

## Product positioning

Archivalab is a native Apple Silicon macOS app for home archivists, genealogists, family historians, photo-album preservationists, and photographers. It turns handheld camera or smartphone photos of family albums, bound books, and heirloom documents into sharp, color-balanced archival masters and searchable PDF/A-2b books.

The site emphasizes the emotional experience of revisiting old albums and memories, followed by practical proof of the app’s workflow. Its core trust claims are 100% local and offline processing, zero generative AI alteration, a one-time purchase, Apple Family Sharing, and non-destructive handling of originals.

## Current visual direction

The site uses a “museum darkroom meets optical bench” aesthetic.

- Background canvas `#1A1A1A`
- Warm graphite chrome and cards
- Warm mineral hairlines
- Rag-paper primary text
- Bookbinder amber for calls to action and highlights
- Optical cyan for geometry and technical accents
- Georgia/editorial serif headings
- System sans-serif body copy
- Monospace for technical metadata and file formats
- No neon SaaS styling, heavy animation, tracking, analytics, cookies, or external frameworks

The site is designed for comfortable reading by a 40+ audience, with large typography, generous spacing, responsive layouts, and restrained motion.

## Current page order

The landing page currently follows this structure:

1. Sticky header with the supplied Archivalab wordmark, anchor navigation, and Mac App Store placeholder CTA
2. Full-width emotional hero using `assets/album-memory-hero.webp`
3. Hero copy overlay with “Preserve the pages that made you.”
4. Three trust pillars
   - 100% Offline & Private
   - Zero Generative AI
   - Buy Once, Own Forever
5. Full workstation proof image using `assets/hero-workspace.png`
6. Workflow feature section
   - Shoot handheld bursts
   - Unwrap the spine
   - Restore optical detail
   - Export an archival master
7. Privacy/philosophy callout
8. Pricing card
9. Technical specifications
10. FAQ accordion
11. Footer with privacy, support, and open-source notice links

The workstation screenshot is moved below the trust strip by a small vanilla JavaScript DOM move in `site.js`. It uses the complete PNG with `background-size: contain`, preserving the full source without CSS cropping. CSS masking and CSS box shadow have been removed. The remaining shadow visible in the screenshot is part of the PNG itself.

## Files

- `index.html` — main landing page
- `privacy.html` — informational privacy policy draft
- `support.html` — quick-start support page and open-source/LibRaw notice draft
- `styles.css` — shared responsive styling and current image treatment
- `site.js` — comparison slider behavior and workstation image relocation
- `CNAME` — `archivalab.app`
- `README.md` — GitHub Pages and local preview instructions
- `ASSETS_NEEDED.md` — screenshot and brand asset checklist
- `HANDOFF.md` — this document

## Current assets

- `assets/archivalab-wordmark.svg` — supplied wordmark, used by the header and footer through CSS background treatment
- `assets/album-memory-hero.webp` — full-width lead image of a person looking through an album, supplied by the user
- `assets/hero-workspace.png` — complete Archivalab workstation screenshot, supplied by the user

The app screenshot is intentionally not cropped. The CSS container uses the image’s full aspect ratio and `contain`. The container background is matched to the page canvas, and no CSS shadow is applied.

## Interaction and behavior

- FAQ uses native `<details>` and `<summary>` elements
- Before/after comparison uses a native range input and lightweight vanilla JavaScript
- No build toolchain is required
- No npm dependencies are required
- No external JavaScript frameworks are used
- No tracking or analytics scripts are included

## Honest product limitations represented in the copy

- Apple Silicon M1 or newer only
- macOS 15 Sequoia or later
- No Intel Mac, Windows, or Linux support
- Darkroom UI is intentionally dark-only
- Bayer Pixel-Shift requires true 2×2 Bayer RAW bursts
- Passive USB tethering only
- Canon EOS 5D Mark III is the verified tether camera
- English `en-US` OCR in v1.0
- No standalone text export in v1.0
- No generative AI retouching
- No automatic multi-snapshot scrapbook splitting in v1.0
- Mac App Store distribution is the primary launch plan

## Local development

On the user’s Mac:

```bash
cd /Users/danlangston/archivalappsite
python3 -m http.server 4173
```

Open `http://localhost:4173` in a browser. Stop the server with `Control+C`.

To update the local checkout:

```bash
cd /Users/danlangston/archivalappsite
git pull --rebase origin main
```

If `.DS_Store` blocks a rebase, temporarily stash it:

```bash
git stash push -u -m "temporary local files"
git pull --rebase origin main
git push origin main
git stash pop
```

## GitHub Pages deployment

GitHub Pages should deploy from the `main` branch and the repository root. The `CNAME` file is already present. The custom domain is `archivalab.app`.

After a push, allow GitHub Pages a few minutes to rebuild. Hard-refresh the live site with `Command+Shift+R` when checking a newly deployed asset.

## Known unfinished items

- Replace `#app-store-link` with the final Mac App Store URL
- Review and approve the informational privacy policy draft
- Complete the LibRaw LGPL-2.1 written source offer and add final license texts
- Replace remaining CSS feature placeholders with supplied app screenshots and restoration crops when available
- Run a formal accessibility audit including focus states, keyboard navigation, skip navigation, and screen-reader review
- Consider adding final favicon, Apple touch icon, Open Graph image, and other brand assets listed in `ASSETS_NEEDED.md`

## Important implementation note

The original site was built incrementally and has several CSS override rules appended near the end of `styles.css`. Future edits should consolidate those overrides carefully rather than blindly adding more conflicting declarations. The current visual result is approved by the user and should be preserved while making further changes.
