## Context

`BusinessDashboard.svelte` renders `panel(nav, content)` (sidebar, top bar and content) inside a pinned stage. Progress values are `E` (entry), `A` (step 1 analytics build) and `B` (step 2 portal switch). `analytics(a)` and `portal(b)` snippets build rows with `inRow(v, a, b)`. Responsive classes are viewport-based (`max-md:`), so the desktop panel can't simply be re-rendered inside a narrow phone on a wide screen. The section is product UI, not line art.

## Goals / Non-Goals

**Goals:** a self-contained `phone(a, b)` snippet in the same file, driven by the existing progress values.
**Non-Goals:** container-query refactor of the web panel; faces in the web panel; showing the phone below `lg`.

## Decisions

- **Dedicated compact snippet instead of reusing `panel`:** reusing it would give the desktop layout squeezed into 220px, because the breakpoints react to the window width. A purpose-built screen uses the same data (`kpis`, `series`, `activity`, `candidates`) and the `inRow` helper.
- **Solid device, not `PhoneLineArt`:** matches this section's product-UI style. A plain `div`: `rounded-[34px]`, a 6px `--ink` bezel, a light `--surface-card` screen, a small notch, `shadow-float`. Width `clamp(190px, 17vw, 230px)`, aspect ratio about 9:19.
- **Placement:** wrap the panel in a `relative` container and position the phone `absolute` at `right: -2.5rem; bottom: -3rem` (`lg:block`, otherwise `hidden`). Give the panel `lg:mr-16` so the phone doesn't crowd the frame edge. Sizes use `cqw` inside the screen (`container-type: inline-size`), the same pattern as VFeed and AppShowcase phones, so the text scales with the phone.
- **Animation:**
  - The phone's own entry is `Ep = ease(clamp((raw + 0.3) / (LEAD + 0.3)))`, a little after `E`, with `translateY` and opacity.
  - Content: the analytics layer uses `inRow(A, ...)` and fades out as `B` rises. The portal layer fades in with `inRow(B, ...)`. Both are absolutely stacked in the screen.
  - It is all derived from scroll, so it reverses and fits the snap points.
- **Faces:** reuse the sprite maths from VFeed (`profiles.svg`, 5x3 grid). A fixed face index per row is deterministic, so there's no hydration mismatch.
- **Fallback:** in the static branch, each stacked panel gets the same relative wrapper and phone, rendered with `a = 1` and `b = 1`.

## Risks / Trade-offs

- [The phone covers the activity table's right columns (Time)] → An acceptable overlap at the panel's bottom-right corner, which holds the least important column. Tune the offset after viewing.
- [Sprite maths duplicated from VFeed] → A small helper. Move it to a shared module only if a third user appears.
- [Short laptop heights: the stage `max-h` could clip the phone's lower offset] → The phone overhangs below the panel inside the pinned stage. Reduce the `bottom` offset if it gets clipped.
