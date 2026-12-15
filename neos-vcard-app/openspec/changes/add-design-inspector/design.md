## Context

The simulator (`add-device-simulator`) lives in `src/routes/+page.svelte` (about 250 lines): a left panel, a toolbar, and a canvas with a sticky ruler. The frame is a wrapper `div.relative.m-auto` sized `w*scale x h*scale`, holding an `<iframe src="/preview">` at real `w x h` with `transform: scale(scale)`. `/preview` is the same origin, so the shell can reach `iframe.contentDocument` and `contentWindow` directly. Tokens are custom properties on `:root, [data-theme='white']` and `[data-theme='black']` in `src/app.css`, and Tailwind maps `--color-X: var(--X)` and `--radius-*`. See proposal.md for motivation and specs/design-inspector/spec.md for behaviour.

## Goals / Non-Goals

**Goals:**
- Exact CSS px values, read where layout happens.
- Leave no trace in the preview document.
- Keep the shell page readable by moving inspector logic into `src/lib/inspector/`.

**Non-Goals:**
- Editing values, undo, or writing anything back to source.
- Mapping elements back to Svelte component names or source files.
- Inspecting pseudo-elements, text nodes, or cross-origin iframes inside the preview.
- Simulating DPR, touch or `hover: none` (the panel only states these limits).

## Decisions

### Measure inside the iframe, draw in the shell
All numbers come from the iframe document: `el.getBoundingClientRect()` (iframe viewport coordinates, already CSS px and unaffected by the parent's transform) and `contentWindow.getComputedStyle(el)`. The overlay is an absolutely positioned `pointer-events: none` layer inside the frame wrapper, the same box as the scaled iframe. So a rect maps to overlay coordinates by multiplying by `scale`, with no offset. Labels show unscaled numbers and are rendered at a constant on-screen size.
- Alternative: inject an overlay into the preview document. Rejected because it mutates the project, shrinks with zoom, and can disturb the layout being measured.

### Capture input with document listeners, not a shield
In inspect mode the shell attaches capture-phase listeners to `contentDocument`: `pointermove` (hover), `click` (`preventDefault` + `stopPropagation`, then select), and `keydown` (forwarded to the shared key handler). They are re-attached on every iframe `load`, and removed when inspect turns off. `document.elementFromPoint` is not needed because the event target is the element.
- Alternative: a transparent shield over the iframe, using `elementFromPoint` on the iframe document. Rejected because it breaks scrolling inside the preview, and real scrolling is needed to inspect long pages.

### Live updates
One `requestAnimationFrame`-throttled `refresh()` recomputes the hover rect, the selection rect and the panel values. It is triggered by `scroll` on `contentWindow` (capture, so inner scrollers count), `resize` on `contentWindow`, and a `ResizeObserver` on the selected element. A `scale` change needs no re-read because the overlay multiplies stored rects by `scale` reactively. `refresh()` clears the selection when `!el.isConnected`.

### Module layout
- `src/lib/inspector/read.ts`: pure functions over an element (its window is `el.ownerDocument.defaultView`). `facts()` returns the panel data (box, layout, type, colour, appearance, classes). `css(section)` builds the copy text. `distances(a, b)` returns line segments. `toHex()` normalises colours. It contains no Svelte code, so it is easy to reason about.
- `src/lib/inspector/tokens.ts`: imports `src/app.css?raw` and takes the token lists from it: colour tokens (`--X: #...` in the theme blocks), which of them have utilities (`--color-X` in `@theme`), and radii (`--radius-Y: Npx`). Each candidate is resolved on the selected element with `getComputedStyle(el).getPropertyValue('--X')`, so black sections resolve to the black values. Runtime stylesheet scanning was dropped because `@theme inline` values are inlined by Tailwind and never emitted as variables.
- `src/lib/inspector/Overlay.svelte`: hover outline and label, selection outline, margin and padding shading, and distance lines.
- `src/lib/inspector/Panel.svelte`: the right panel sections, copy buttons, breadcrumb, the empty state and the simulation note.
- `+page.svelte`: the `inspect` state and toggle, the iframe ref, the listener wiring, `hovered` and `selected` state, and the layout slot for the panel.

### Code export
`src/lib/inspector/code.ts` maps `Facts` to CSS, Tailwind or Flutter text, using the same token matching as the panel. CSS emits `var(--token, raw)` so it works both inside and outside this project. Tailwind values are divided by 4 into the spacing scale where they divide evenly, otherwise written as arbitrary values; spaces in arbitrary values become `_`. Flutter emits a `Container` (logical px equal CSS px): a flex element becomes a `Row` or `Column` with `spacing`, any other element a `Text` built from its own text nodes. A CSS grid becomes a comment pointing at `GridView` or `Wrap`, because there is no one-to-one mapping. The chosen format is stored under `vc-ins-code`.

### Distance algorithm
Given rects A (selected) and B (hovered):
- If B contains A (or A contains B), draw four lines from the inner rect's edges to the outer's, at the inner rect's mid-axis.
- Otherwise, for each axis where they don't overlap, draw one line across the gap (for example `B.top - A.bottom`), at the midpoint of their overlap on the other axis, or at A's centre if they don't overlap there.
- When they overlap on both axes without one containing the other, show edge-to-edge distances only for edges that differ.

### Token to utility mapping
- Colour token `--X` maps to `text-X`, `bg-X` or `border-X` depending on the property.
- Radius `--radius-Y` maps to `rounded-Y`. The radius values live in `@theme`, so they are read from `:root` as `--radius-*`.
- The type utility is found by walking up from the element to the first class in [display-xl, heading-lg, heading-sm, body-lg, body-sm, label, caption].

### Copy
`navigator.clipboard.writeText` is used, with a hidden-textarea `execCommand('copy')` fallback when clipboard access is refused. A single `aria-live="polite"` region announces "Copied", which clears after 1.5s.

### Chrome
| Element | Treatment |
| --- | --- |
| Panel | Right `aside`, 300px wide, `border-l border-line`, scrolls independently. Sections are separated by hairlines, with `caption` headings |
| Values | `body-sm tabular-nums` buttons; hover shows `bg-surface-sunken`; the value text is the button's accessible name |
| Token chip | `caption`, `rounded-sm`, `bg-brand-tint text-brand-ink` (the active-signal colour, used once per row) |
| "no token" | `caption text-critical` |
| Selection outline | 1px `--brand` |
| Hover outline | 1px dashed `--ink-muted` |
| Padding / margin shading | `color-mix(--positive 20%)` / `color-mix(--art-sun 30%)` |
| Distance lines and labels | `--critical` lines; labels are `caption` on `bg-ink text-ground` |
| Hover label | `caption` on `bg-ink text-ground`, hidden while distance labels show |
| Inspect toggle | Toolbar icon button with `aria-pressed`, styled as active with `bg-brand-tint text-brand-ink` |

## Risks / Trade-offs

- [Capture-phase click blocking misses handlers bound to `pointerdown` or `mousedown`] → also capture and stop `pointerdown`, `mousedown` and `auxclick` in inspect mode.
- [`getComputedStyle` reports `normal` line height and `auto` sizes] → show them as reported (`normal`), and use the rect for the size.
- [Tokens defined outside `app.css` are not matched] → acceptable, because `app.css` is the only token source.
- [Several tokens share a value (for example `--brand` and `--art-ember`)] → show all matches, with semantic names first (non-`art-` names before `art-`).
- [Listeners are lost when the preview navigates] → re-attach on every iframe `load`.
- [Keyboard handling in the iframe vs the shell] → both documents call the same handler, which ignores events from inputs, selects and textareas.
