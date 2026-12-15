## Context

The user supplied `static/Home.svg` and `static/post detais.svg` (Figma exports, 360x800, dark UI, text as vector paths, photos as embedded PNGs inside `<pattern>`s, 256 gradients) and matching `Home.png` / `post detais.png` (360x800, 90KB and 66KB). The page's other sections already use: pinned sticky stages with scroll progress, `pathLength` line drawing with orange dash tips, black/white theme tokens, and a one-time line-art generation script pattern (`HandLineArt`).

## Goals / Non-Goals

**Goals:** line art that lines up exactly with the real screens; a smooth line-to-colour transition; light page weight.

**Non-Goals:** loading the 1.2MB SVGs on the page; an interactive app demo.

## Decisions

1. **Generate the line art once** (`ScreenLineArt.svelte`). A Node script reads each SVG, drops the background `rect`, gradients, filters, `<pattern>`/`<image>` (the photos become their bounding `rect` outline), clipPaths and very small shapes (under 2 units), keeps every remaining `path`/`rect` geometry with its transforms flattened to absolute coordinates where needed, and records each element's top y so the draw can run top to bottom. Output: two arrays of `{ d, y }` in a 360x800 viewBox. Text glyph paths are kept, giving outlined letters. If one screen yields too many paths (over ~400), tiny glyph fragments under a size threshold are merged or dropped to keep the DOM light.
2. **Draw.** Each path has `pathLength="1"`; start offset from its normalised `y` (0 to 0.7), each drawing over 0.3 of the draw progress; the same orange dash tip as the other line art. The phone frame comes from `PhoneLineArt` geometry around the 360x800 screen.
3. **Reveal.** The PNG sits under the line art; its visibility uses `mask-image: linear-gradient(to bottom, #000 calc(p * 120% - 20%), transparent calc(p * 120%))`, a feathered edge moving down. The line art's opacity follows `1 - p` with the same top-to-bottom feather (inverse mask), so lines dissolve where colour arrives. No beam or scan line.
4. **Resume sheet** (HTML, white paper on black, A4 ratio 1:1.414, `shadow-lift`): name and role (Tahmid Alam · MD-CEO, NeosCoder, matching the screens), a summary line, and an "Experience" block whose first entry is "CEO, NeosCoder Ltd · Jan 2026" (from the post); rows appear one after another with `translateY(6px)` and opacity; the sheet itself slides out from behind the Home phone (`translateX` from the phone's position to its slot, slight rotation settling to 2deg).
5. **Progress.** `raw = (scrollY - pinAt) / step`; section height `stageH + (3 + LEAD) * step + 200`, `LEAD = 0.4`; draw `d = clamp(raw + 0.6 ... )` running through the entry and step 1; reveal `r = clamp(raw - LEAD - 1)` (step 2); resume `c = clamp(raw - LEAD - 2)` (step 3). The headline glow triggers at `c > 0.3`, matching the other sections' claim-glow CSS.
6. **Layout:** desktop grid `5fr 7fr`; phones at `min(560px, 68vh)` tall, the post-details phone offset 40px down and behind; the sheet overlaps the right edge. Mobile: Home phone only (max 300px tall), the sheet below it at 80% width.
7. **Fallback:** draw and reveal complete (PNG shown, no line art), sheet built, no pin.

## Risks / Trade-offs

- [Figma SVG transforms and clip paths make extraction messy] → Clip paths dropped; transforms resolved by the script; output checked against the PNG by overlaying in a test render before committing.
- [Many glyph paths] → Size threshold and per-screen cap (see 1).
- [PNG resolution is 1x (360x800) shown at about 250 to 280px wide] → Fine at 1x and 2x displays at that size; higher-resolution exports can replace them later without code changes.
