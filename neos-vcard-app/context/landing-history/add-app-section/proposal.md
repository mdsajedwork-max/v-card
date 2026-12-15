## Why

The Neos V Card app turns a user's tapping history and profile into a recruiter-ready resume. Section 7 shows the real app (the user supplied the Home and post-details screens) and that resume engine, in the page's signature motion: the screens trace in as line art, then reveal their real colour and photos, then a resume builds from them.

## What Changes

- New section 7 (`#app`) after the business dashboard, on the **black** ground.
- **Left:** a two-tone headline: "Neos V Card App." then "Your taps, turned into a resume." with the key phrase glowing orange when the resume builds. The body copy: "Our engine pulls your latest experience and milestones from your V Card profile into a recruiter-ready PDF." Two hairline stat cells (99% ATS optimized, 0 sec manual formatting) that count up; a secondary "Get the app" button and "iOS · Android".
- **Right:** two phones (Home and post details), slightly staggered, and an A4 resume sheet.
- **Scroll sequence (pinned, scroll-linked, reversible, 200px hold):**
  1. **Draw:** each phone's frame and screen trace in as white line art with orange tips, top to bottom. The screen line art is generated from the supplied `Home.svg` and `post detais.svg` (fills removed, every shape outlined, text traced as outlined letters, photos as empty frames).
  2. **Reveal:** a soft feathered top-to-bottom mask (no scan line) fades the line art out as the real screens (`Home.png`, `post detais.png`) appear in full colour.
  3. **Resume:** an A4 sheet slides out from the Home phone and builds: name, role, a summary and experience lines, with the post's milestone ("Joined as CEO of NeosCoder Ltd") as a resume entry; the stats count up and the headline phrase glows.
- **Mobile:** one phone (Home) with the resume sheet below it, stats as a two-column row.
- Reduced motion or no JavaScript: real screens and the finished resume shown statically, no pinning.
- EN/BN copy (placeholder).
- *(Recorded assumptions: black ground and inclusion of the resume sheet; the user didn't answer those questions. The PNGs supplied by the user are used as-is.)*
- Verification: `npm run check` and `npm run build`; visual testing is manual by the user.

## Capabilities

### New Capabilities
- `homepage-app`: section 7, the app showcase: line-art-to-colour phone mockups and the generated resume.

### Modified Capabilities
<!-- none -->

## Impact

- Code: new `src/lib/components/sections/AppShowcase.svelte`; new generated `src/lib/components/ui/ScreenLineArt.svelte` (outline paths from the two SVGs, one prop to pick the screen); `+page.svelte`; `i18n.svelte.ts`.
- Assets: `static/Home.png` and `static/post detais.png` are served as the colour screens (lazy-loaded); the SVGs stay as the source for line-art generation only and are not loaded by the page.
- No new dependencies.
