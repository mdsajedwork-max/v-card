## Context

Tokens in `src/app.css` resolve per `[data-theme='white' | 'black']` (white also on `:root`), and `[data-theme]` sets `background: var(--ground); color: var(--ink)`. The design system names these "two grounds, not a light/dark mode" for the landing page's section rhythm. The landing header (`../neos-vcard/.../Header.svelte`, read-only) is the reference for the bar and mobile menu: `Menu01Icon` / `Cancel01Icon`, `aria-expanded` / `aria-controls`, Escape and outside-click close, refocus on close. `src/lib/i18n.svelte.ts` already persists language under `vc-lang` with try/catch. `src/lib/logo-paths.ts` exists from the splash change. `src/app.html` already runs an inline head script.

## Goals / Non-Goals

**Goals:** a theme that is one attribute on `<html>`; zero new colour tokens; the landing header's proven a11y pattern, simplified to one panel.

**Non-Goals:** more home content or more destinations (later changes); desktop hover menus (the app is phone-first, the bar always uses the hamburger); per-section theme rhythm inside the app.

## Decisions

- **Theme = `data-theme` on `<html>`.** Light → `white`, dark → `black`. Every token and the base `[data-theme]` rule already follow it. Inner elements that set their own `data-theme` (simulator shell `white`, splash `black`) keep winning because they are nearer. Alternative, a new `.dark` token set: duplicates what the grounds already are.
- **Design-system extension, recorded here:** for this app only, the two grounds double as light and dark themes. Sections inside the app do not alternate grounds; they inherit the html theme.
- **Pre-paint script in `app.html`.** Next to the existing `js` / `reduced` script: read `localStorage['vc-theme']` (`light` | `dark`, absent = system) in try/catch, else `matchMedia('(prefers-color-scheme: dark)')`, and set `html.dataset.theme`. Also set `color-scheme` so form controls and scrollbars match. This is the only way to avoid a wrong-theme flash in a static build.
- **`src/lib/theme.svelte.ts`**, shaped like `i18n.svelte.ts`: `theme = $state({ choice: 'system' })`, `initTheme()` reads storage and subscribes to the `prefers-color-scheme` media query (re-applies only while `choice === 'system'`), `setTheme(choice)` writes or clears storage and sets `html.dataset.theme`. One file, no store library.
- **Smooth switch:** `html` gets `transition: background-color, color var(--dur-slow) var(--ease-out)`, and the top bar border transitions the same way. Reduced motion collapses it via the existing `html.reduced` class. Not a View Transition: unnecessary for a colour fade.
- **`src/lib/Logo.svelte`:** the landing page's Logo pattern, from `logo-paths.ts`: `ink` parts `currentColor`, `accent` `var(--brand)`, `muted` `var(--ink-muted)`, so it reads on both themes. Height 20px in the bar.
- **`src/lib/TopBar.svelte`:** `<header class="sticky top-0 z-20 h-(--layout-nav-h) border-b border-line bg-ground">` with `vc-frame` inside, logo link left, a 40px icon button right (`radius-sm`, 20px icon at 1.5 stroke, `hover:bg-surface-sunken`). The panel sits absolutely under the bar, full width inside the frame, `surface-card`, `radius-md`, `shadow-float`, 1px `line` border, with 12px row padding (`space-3`).
- **Menu motion:** always rendered, toggled with `inert` plus a class: closed is `opacity: 0; transform: translateY(6px); visibility: hidden`, open is none, transitioned over `--dur-base` with `--ease-out`. Visibility is delayed on close so the fade finishes. This beats `{#if}` + `transition:` because both directions use the same CSS and `inert` keeps it out of tab order. The icon swap crossfades two stacked icons over the same timing.
- **Switches:** language and theme are segmented controls built from the existing pattern in the simulator (visually hidden radio inputs inside a `fieldset` with a visible `legend`), selected segment `brand-tint` / `brand-ink`. The Home link is a menu row with a 40px icon tile per the system's menu spec.
- **Home body:** the preview page drops `data-theme="black"` on its section and keeps the "coming soon" copy under the bar; `min-h-screen` becomes `min-h-[calc(100dvh-var(--layout-nav-h))]` so it does not scroll for no reason.

## Risks / Trade-offs

- [The design system explicitly says the grounds are not a dark mode] → Scoped to this app and recorded above; no landing page change, no new tokens.
- [`html` transition also runs on the first theme apply] → The pre-paint script sets the theme before CSS transitions can see a change, so first paint does not animate.
- [Storage blocked (private mode)] → try/catch falls back to the device theme; the switch still works for the visit.
- [Inside the simulator iframe, `prefers-color-scheme` reflects the host browser] → Expected; the menu switch covers testing both themes.
