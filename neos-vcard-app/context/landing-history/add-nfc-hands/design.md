## Context

`NfcExplainer.svelte` pins a sticky stage and derives everything from one scroll progress value `q` (0..1); the card lands by 0.35, the X-ray draws 0.2 to 0.7, the text rises 0.6 to 0.85. The section frame (`vc-frame`) is 1264px wide with 1px side lines, so the space outside each line is `(viewport - 1264) / 2`. `static/hand with phone.svg` is an Adobe Illustrator export (viewBox 2000x2000) of flat filled shapes: a background rect, light-blue leaf blobs (`#DFEBFD`, `#E1EEFB`), skin tones with highlight/shadow layers (`#FFD3B6`, `#FFC197`, `#D38254`), screen glare (`#CBE1FD`) and the phone (`#2B478B`). A test render confirmed that dropping those layers and drawing the rest as `fill: black; stroke: white` in paint order gives a clean line drawing with no lines through the phone.

## Goals / Non-Goals

**Goals:** reuse the supplied art faithfully; keep the motion scroll-linked like the rest of section 3; never intrude inside the frame lines.

**Non-Goals:** hands on narrow screens; the optional phone-screen flash synced to the chip beam (can be added later).

## Decisions

1. **Convert once, commit the result.** A one-off script extracts the kept paths (dropping the colours listed above and the background rect) into `HandLineArt.svelte` as plain `<path d>` elements with `fill="var(--ground)"` and `stroke="currentColor"` (`text-ink`, white on black), `stroke-linejoin: round`, stroke width scaled so it reads at about 1.2px on screen. The source SVG stays in `static/` unchanged. The viewBox is cropped to the art's bounds to remove the empty margins. *Alternative:* runtime fetch and transform, which is extra code and a request for a fixed asset.
2. **Trace like the card's X-ray** (revised from a clip sweep, which read as a scanner). Every kept path has `pathLength="1"` and draws with `stroke-dashoffset` from 1 to 0; a second short dashed stroke (`0.05 2`) in the brand colour with a glow rides the tip. Each path gets a start offset from its bottom edge (measured once at generation), so the sleeve starts first and the phone last (starts 0 to 0.54, each drawing over 0.45 of `reveal`). `reveal = span(0.36, 0.98)` of `q`, a longer range than the card's 0.2 to 0.7, so it reads slower. Strokes are 3 viewBox units (about 1.2px on screen); `vector-effect` is avoided because it breaks `pathLength` dashes.
3. **Placement.** Both hands sit in a full-width layer inside the stage, positioned against the frame lines: the left hand's right edge is 16px outside the left line (`right: calc(50% + 632px + 16px)`), the right hand's left edge 16px outside the right line (`left: calc(50% + 632px + 16px)`). The source art already has the phone on the right, so the right hand is mirrored with `scaleX(-1)`. Each pivots on its phone-side top corner (`transform-origin` 100% 0 / 0 0) and rotates 14deg / -14deg, so the tilt toward the card swings the arm outward and the phone never crosses the frame line. Each hand is 88% of the stage height from 22% down (sized by the art's aspect ratio), so the sleeve runs off the bottom. The layer's `overflow: clip` stops any horizontal scroll.
4. **Visibility rule:** a media query `(min-width: 1456px)` (gutter 96px or more) shows the hands; below it they are `display: none`. The phone fits within the gutter at 1456px; on wider screens more of the arm appears.
5. **Fallback:** without JS or under reduced motion, `s = 1` (fully drawn, no beam), same media query.

## Risks / Trade-offs

- [Most laptop screens (1366 to 1440px) won't show the hands] → Accepted; it's the consequence of "outside the frame lines" with a hide rule. Easy to revisit (lower the threshold and let the phones peek in).
- [Illustrator path data is about 9KB] → Small; it's inlined once.
- [The hands overlap the card's travel path from section 2] → The card travels through the centre column, and the hands start drawing at 36%, after the card has landed (35%).
