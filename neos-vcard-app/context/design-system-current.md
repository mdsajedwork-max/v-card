# V Card Design System

A design system for the V Card website: tap-to-share NFC cards, a live profile, and the tools around them. It borrows the structure and calm of the Stripe Issuing page (hairline frame, two-tone headlines, quiet cards, floating section bar) and puts it in black, white and one orange, #F3924D.

## Source and assumptions

- Layout, rhythm and component anatomy follow the Stripe Issuing page screenshots you supplied. No Stripe copy, logos or artwork are reused, and no design choice comes from the current V Card site.
- The brand color #F3924D is yours. Everything else is derived here: neutrals, the darker orange for text (`brand-ink`), tints, shadows.
- Fonts are Geist (Latin) and Anek Bangla (Bangla), both from Google Fonts. Swap them in `type.families` if you license something else.
- No logo was supplied, so the name is set in plain type. Client names, stats and people in previews are placeholders.

## Principles

1. **One idea per section.** A headline, a few words of support, one visual or one control. If a section needs a second idea, it is two sections.
2. **Two grounds, by rhythm.** Sections alternate between white and black (with a quiet off-white band between). This is not a light/dark switch. Set `data-theme="white"` or `data-theme="black"` on a section and every token follows.
3. **Orange is a signal, not wallpaper.** Use it for the main action, the active state and one highlight per view. Large areas stay black, white or neutral.
4. **Hairlines, not shadows.** Structure comes from 1px lines and the frame. Shadow is only for things that float (menus, the section bar) or lift on hover.
5. **Show the product, live.** Prefer a working card builder or tap demo to a screenshot. People should be able to type their name and see the card.
6. **Motion answers the person.** Hover, press, tap, flip and scroll respond with small, quick, eased movement. Nothing animates just to decorate.

## Content fundamentals

- **Two-tone headlines.** First sentence in `ink`, second in `ink-muted`, same size, one paragraph: *Your whole profile, one tap away.* Order a card, set it up, and start sharing in minutes.
- Sentence case everywhere. No all caps, no exclamation marks, no emoji.
- Buttons say what happens: *Order a card*, *See live demo*, *Save contact*. Primary actions end with a chevron; secondary ones do not.
- Numbers carry units and are real: *10K+ cards delivered*, not *lots of cards*. Only publish figures you can stand behind.
- Bangla is a first-class language, not a translation pass. Write it fresh and use the `bn-*` styles: *এক ট্যাপেই আপনার পুরো পরিচয়।* অর্ডার করুন, সেটআপ করুন, শেয়ার করুন। Buttons: *কার্ড অর্ডার করুন*, *লাইভ ডেমো দেখুন*.
- Errors say what happened and what to do, without apologizing: *Phone not detected. Scan the QR code on the back instead.*

## Visual foundations

**Color.** Grounds are pure white and pure black, with `ground-alt` for a quiet band. Text is `ink` and `ink-muted`. Orange has three jobs: `brand` as a fill (buttons, thumbs, card faces), `brand-ink` as text/links/icons, and `brand-tint` as a soft wash behind arrows, active tabs and hovered rows.

| Pair | Where | Contrast |
| --- | --- | --- |
| `on-brand` on `brand` | Primary button | about 8.5:1 |
| `brand-ink` on white | Links, icons, focus ring | about 5.6:1 |
| `brand` on black | Links, icons, focus ring | about 9:1 |
| `ink-muted` on white | Second headline sentence | about 6.7:1 |
| `ink-subtle` on `ground-alt` | Captions, legal | about 4.9:1 |

Never put white text on `brand` (2.3:1), and never set body text in `brand` on white.

**Type.** Geist at light weight (300) for display and stats, regular for body, medium (500) for labels. Tight tracking on large sizes only. Bangla uses taller leading and zero tracking. Scale: 56 / 44 / 34 / 24 / 18 for display and headings, 18 / 15 / 13 for text.

**Layout.** Every section sits inside a 1264px frame with a 1px `line` border on both sides, running unbroken through all grounds. Inner gutter is `layout-gutter` (32px, 20px on phones). Sections breathe with `space-9` (96px) top and bottom; the hero and closing call to action use `space-10`.

**Shape.** Small and precise: 4px for controls, 8px for cards, 16px for card faces and stages, 28px for phone mockups. Pills are for swatches only.

**Elevation.** Flat by default. `shadow-float` for menus and the section bar, `shadow-lift` when a card rises on hover, `shadow-glow` for the one featured card, `shadow-card` under card faces.

**Imagery.** The product is the picture: NFC card faces in the five finishes (matte, ember, peach, sun, umber), fanned, tilted or held in a phone wallet, over a soft `glow-brand`. Avoid stock photography and gradients that are not the glow.

**Icons.** 20px, 1.5px stroke, round caps and joins, `currentColor`. Shown inside a 40px square tile (`radius-sm`, 1px `line`) that fills with `brand-tint` on hover.

## Accessibility

- Text 4.5:1, large text and control borders 3:1, on every ground. Orange text on white always uses `brand-ink`.
- Focus ring: 2px `focus-ring` with a 2px offset, on every interactive element.
- Do not rely on color alone for status; pair `positive` and `critical` with words or icons.
- Respect `prefers-reduced-motion`: transitions collapse, the marquee stops, and reveals show immediately.

## Using it

```html
<section data-theme="black" class="vc-section">
  <div class="vc-frame"><div class="vc-inner">
    <h2 class="heading-lg vc-two"><span>Ready to get started?</span>
      <span class="vc-two__muted">Order your first card today.</span></h2>
    <a class="vc-btn vc-btn--primary" href="#">Order a card</a>
  </div></div>
</section>
```

Load `tokens.css`, then `components/bundle.css`, then `components/bundle.js` (global `VCard`). Call `VCard.init()` after the page renders to wire the sliding tabs, carousel, count-up and reveal.

Components: Button, Chip, Navigation, Hero, CardPreview, LogoMarquee, StatRow, ProgramCard, FeatureList, StoryCarousel, CtaBand, Footer, SectionFrame. Motion rules are in the Motion section; the page order is in Patterns.

---

## Tokens

### Color

Two grounds: `white` and `black`. Set `data-theme` on a section; tokens re-resolve. Not a dark mode.

| Token | White ground | Black ground | Usage |
|---|---|---|---|
| `ground` | `#ffffff` | `#000000` | Section background. A page alternates white and black sections; this is not a light/dark mode. |
| `ground-alt` | `#f6f6f3` | `#0d0d0d` | Alternate band on the same ground family; also the backdrop behind cards. |
| `surface-card` | `#ffffff` | `#111111` | Cards, menus, floating bars and inputs. |
| `surface-sunken` | `#efefeb` | `#1a1a1a` | Wells: stages, segmented controls, hover fill for nav links. |
| `line` | `#e4e4df` | `#262626` | Hairlines: frame edges, card borders, stat dividers. Decorative only. |
| `line-control` | `#8a8a84` | `#7a7a75` | Borders of interactive controls (outlined buttons, inputs, square arrows). 3:1 or better on its ground. |
| `ink` | `#0a0a0a` | `#ffffff` | Primary text and icons; also the solid fill of the ink button. |
| `ink-muted` | `#5c5c57` | `#a8a8a3` | Second sentence of two-tone headlines, descriptions, secondary links. |
| `ink-subtle` | `#6b6b65` | `#8f8f8a` | Captions, legal text, inactive logos. Smallest text that still passes 4.5:1. |
| `brand` | `#f3924d` | `#f3924d` | The signal color. Fills only: primary button, active thumb, key highlights. Never body text on white. |
| `brand-hover` | `#ec8238` | `#f7a46a` | Hover fill for brand surfaces. |
| `brand-press` | `#d96f26` | `#e58a46` | Pressed fill for brand surfaces. |
| `on-brand` | `#0a0a0a` | `#0a0a0a` | Text and icons on a brand fill. Always near-black, never white (white on #F3924D is 2.3:1). |
| `brand-ink` | `#aa4c0e` | `#f3924d` | Brand-colored text, links, icons and focus rings on the ground. 5.6:1 on white, 9:1 on black. |
| `brand-tint` | `#fdeee2` | `#26150a` | Quiet brand wash: square arrow buttons, active tab, row hover. |
| `brand-tint-strong` | `#f9d3b7` | `#3d2210` | Input focus halo and pressed tint. |
| `focus-ring` | `#aa4c0e` | `#f3924d` | 2px keyboard focus outline with 2px offset. |
| `positive` | `#137a4b` | `#5bd08f` | Success text and icons. Pair with an icon or word, never color alone. |
| `critical` | `#c2261f` | `#ff7a70` | Error text and icons. Pair with an icon or word, never color alone. |
| `art-matte` | `#151515` | `#151515` | Card face: matte black. Same on both grounds. |
| `art-ember` | `#f3924d` | `#f3924d` | Card face: brand orange. |
| `art-peach` | `#ffd3ae` | `#ffd3ae` | Card face and story panels: soft peach. |
| `art-sun` | `#ffc24d` | `#ffc24d` | Card face: warm yellow. |
| `art-flame` | `#d9601a` | `#d9601a` | Deep orange for shapes on card faces. No text on it. |
| `art-umber` | `#5c2a0e` | `#5c2a0e` | Card face: deep brown. Text on it uses art-cream. |
| `art-cream` | `#fff3e8` | `#fff3e8` | Text on art-matte and art-umber faces. |
| `glow-brand` | `#f3924d55` | `#f3924d55` | Soft orange glow under hero card fans and behind featured cards. |

### Typography

Families: sans = `"Geist", "Anek Bangla", system-ui, -apple-system, "Segoe UI", sans-serif`; mono = `"Geist Mono", ui-monospace, SFMono-Regular, Menlo, monospace`.

| Style | Size / line | Weight | Tracking | Usage |
|---|---|---|---|---|
| `display-xl` | 56px / 60px | 300 | -0.03em | Hero headline only. One per page. |
| `display-lg` | 44px / 48px | 300 | -0.028em | Page titles on inner pages. |
| `heading-lg` | 34px / 40px | 300 | -0.024em | Section headline. Usually two-tone: ink sentence then ink-muted sentence. |
| `heading-md` | 24px / 32px | 400 | -0.014em | Card titles and sub-sections. |
| `heading-sm` | 18px / 26px | 500 | -0.01em | Feature titles, sub-nav title. |
| `body-lg` | 18px / 28px | 400 | -0.004em | Hero and section lead paragraphs. |
| `body` | 15px / 24px | 400 | 0 | Default body copy. |
| `body-sm` | 13px / 20px | 400 | 0 | Descriptions inside cards and menus. |
| `label` | 14px / 20px | 500 | 0 | Buttons, nav, tabs, form labels. |
| `caption` | 12px / 16px | 500 | 0.01em | Chips, legal, small meta. |
| `stat-xl` | 56px / 56px | 300 | -0.04em | Headline figure in a stat cell. Use tabular numerals. |
| `stat-md` | 32px / 36px | 300 | -0.03em | Compact figures in cards and dashboards. |
| `bn-display` | 44px / 64px | 400 | 0 | Bangla hero headline. Taller leading than Latin; no negative tracking. |
| `bn-heading` | 28px / 44px | 400 | 0 | Bangla section headline. |
| `bn-body` | 16px / 28px | 400 | 0 | Bangla body copy. Set 1px larger than Latin body. |
| `code` | 13px / 20px | 400 | 0 | Inline code and token names in docs. |

### Spacing

| Token | Value | Usage |
|---|---|---|
| `space-1` | `4px` | Icon-to-text nudges, tab gaps. |
| `space-2` | `8px` | Chip gaps, tight stacks. |
| `space-3` | `12px` | Button gaps, menu row padding. |
| `space-4` | `16px` | Card gaps, input padding. |
| `space-5` | `24px` | Card padding, column gaps. |
| `space-6` | `32px` | Frame gutter, block spacing. |
| `space-7` | `48px` | Gap between a headline block and its content. |
| `space-8` | `64px` | Large block gaps. |
| `space-9` | `96px` | Section top and bottom padding. |
| `space-10` | `128px` | Hero top padding and closing CTA padding. |

### Radius

| Token | Value | Usage |
|---|---|---|
| `radius-sm` | `4px` | Buttons, chips, inputs, tabs, icon tiles, square arrows. |
| `radius-md` | `8px` | Cards, menus, the floating sub-nav. |
| `radius-lg` | `16px` | NFC card faces, stages, story media. |
| `radius-xl` | `28px` | Phone mockups. |
| `radius-pill` | `9999px` | Swatches and dots only. |

### Shadow

| Token | Value | Usage |
|---|---|---|
| `shadow-float` | white: `0 10px 30px rgba(10,10,10,0.08), 0 1px 2px rgba(10,10,10,0.06)`<br>black: `0 12px 32px rgba(0,0,0,0.7), 0 0 0 1px #262626` | Floating sub-nav and open menus. The only everyday shadow. |
| `shadow-lift` | white: `0 16px 40px rgba(10,10,10,0.10), 0 2px 6px rgba(10,10,10,0.05)`<br>black: `0 16px 40px rgba(0,0,0,0.8), 0 0 0 1px #3a3a3a` | Hover lift on cards. |
| `shadow-glow` | white: `0 0 0 1px #f3924d, 0 16px 48px #f3924d40`<br>black: `0 0 0 1px #f3924d, 0 16px 48px #f3924d40` | Featured card: brand edge plus soft glow. |
| `shadow-card` | white: `0 24px 48px rgba(10,10,10,0.18)`<br>black: `0 24px 56px rgba(0,0,0,0.9)` | NFC card faces resting on a ground. |

### Layout

| Token | Value | Usage |
|---|---|---|
| `layout-frame` | `1264px` | Max width of the hairline frame that wraps every section. |
| `layout-gutter` | `32px` | Inner padding of the frame on desktop. Use 20px under 640px. |
| `layout-readable` | `560px` | Max width of paragraphs. |
| `layout-nav-h` | `72px` | Site header height. |
| `layout-subnav-h` | `56px` | Floating section bar height. |

### Duration

| Token | Value | Usage |
|---|---|---|
| `dur-fast` | `120ms` | Color and background feedback. |
| `dur-base` | `200ms` | Hover, chevron nudge, menu open. |
| `dur-slow` | `360ms` | Card lift, sliding thumbs, carousels. |
| `dur-reveal` | `600ms` | The single hero reveal and card flips. |

### Easing

| Token | Value | Usage |
|---|---|---|
| `ease-out` | `cubic-bezier(0.22, 0.8, 0.24, 1)` | Default for everything that enters or responds. |
| `ease-in-out` | `cubic-bezier(0.65, 0, 0.35, 1)` | Loops and two-way moves. |
| `ease-spring` | `cubic-bezier(0.34, 1.4, 0.64, 1)` | Small overshoot on icon tiles and swatches only. |

---

## Motion

Small, quick and eased. Motion explains what changed or confirms what the person did; it never loops for decoration, with one exception (the client marquee, which pauses on hover).

## Timing

| Token | Value | Use |
| --- | --- | --- |
| `dur-fast` | 120ms | Color and background feedback, press |
| `dur-base` | 200ms | Hover, chevron nudge, menu open |
| `dur-slow` | 360ms | Card lift, sliding thumbs, carousel snap |
| `dur-reveal` | 600ms | The hero reveal, card flip, fan spread |
| `ease-out` | cubic-bezier(0.22, 0.8, 0.24, 1) | Default |
| `ease-spring` | cubic-bezier(0.34, 1.4, 0.64, 1) | Icon tiles and swatches only |

Animate `transform` and `opacity`. Avoid animating layout.

## Micro-interactions in the system

- **Button:** chevron slides 3px right on hover; press scales to 98%; fill steps to `brand-hover` then `brand-press`.
- **Tabs and segmented control:** one thumb slides to the hovered or selected item instead of each item fading.
- **Menu:** fades in and rises 6px; the arrow in the trigger turns over.
- **Program card:** lifts 4px with `shadow-lift`; the square arrow fills with `brand` and moves 2px; the cards or phone stack inside shift slightly.
- **Icon tile:** fills with `brand-tint`, border turns `brand`, scales to 106% with a small spring.
- **Footer link:** a 1px underline draws left to right.
- **Card face:** tilts up to 9 degrees toward the pointer with a soft glare; the fan spreads wider when hovered; a card flips to its QR back.
- **Tap demo:** three rings expand from the tap point, then the profile sharpens from a blur.
- **Stat:** counts up once, the first time it is visible.
- **Carousel:** scroll-snaps; prev/next are disabled at the ends.

## The one orchestrated moment

Each page gets a single reveal: the hero headline, actions and card fan rise in with a 70ms stagger (`data-reveal` with `--d`). Everything below the fold stays still until the person interacts. Do not add fade-in to every section.

## Reduced motion

With `prefers-reduced-motion: reduce`, durations drop to near zero, the marquee stops, tilt and parallax are off, and `data-reveal` content is shown at once. Nothing depends on motion to be understood.

---

## Page patterns

The section order follows the Stripe Issuing page, adapted to V Card. Grounds alternate so the page has rhythm without a theme switch.

| # | Section | Component | Ground | Notes |
| --- | --- | --- | --- | --- |
| 1 | Site header | Navigation | white | Wordmark, menus, Sign in (secondary), Order a card (primary) |
| 2 | Section bar | Navigation | white | Floating, sticks under the header on scroll |
| 3 | Hero | Hero | white | Two-tone headline, two actions, card fan with glow |
| 4 | Clients | LogoMarquee | white | Real client names and logos only |
| 5 | Proof | StatRow | white | Four figures that you can verify |
| 6 | Choose a program | ProgramCard x2 | off-white band | Personal and Team, Team featured |
| 7 | Build your card | CardPreview | black | The unique moment: type a name, pick a finish, flip it |
| 8 | Why V Card | FeatureList | white | Network feed, CV, analytics, tap demo |
| 9 | Stories | StoryCarousel | off-white band | Three to five customers |
| 10 | Closing action | CtaBand | black | Order, pricing, team enquiry |
| 11 | Footer | Footer | white | Legal line, four columns, hairline base |

Mobile: columns stack, the frame lines stay, the header collapses to a menu button, and the fan shows three cards.

## Not covered yet

Pricing table, FAQ accordion, product detail page, checkout and payment forms (bKash, Nagad, cards, cash on delivery), order tracking, and the logged-in dashboard. These should be built from the same tokens and the Input, Chip and ProgramCard patterns; the Stripe Issuing page has no equivalent, so they need their own reference.

---

## Components

Shared CSS classes use the `vc-` prefix; interactions come from the `VCard` helper (`VCard.init()`).

### Button

Buttons trigger the one action a section exists for, in primary, ink, secondary and link forms.

- Primary (`vc-btn--primary`): `brand` fill with `on-brand` text. One per view region; ends with a chevron.
- Ink (`vc-btn--ink`): solid `ink` on the ground, for a calm alternative next to a primary.
- Secondary (`vc-btn--secondary`): transparent, `line-control` border, `brand-ink` text. Never ends with a chevron.
- Link (`vc-link`): inline action in `brand-ink` with a chevron.
- Height 44px (36px small), `radius-sm`, label style 15px medium. Disabled is 40% opacity with no pointer events.
- Provide: visible text that says what happens, and an `href` or click handler.

### Chip

Chips tag a card with a short attribute or let people filter by it.

- Static chip: 28px high, 1px `line` border, `ink-muted` text, `radius-sm`.
- Pressable chip is a `<button aria-pressed>` with a `line-control` border; pressed fills with `brand` and `on-brand` text.
- Keep labels to one or two words. Use at most four in a row.

### Navigation

Navigation is the site header with hover menus plus the floating section bar that follows the page.

- Header: 72px, `line` bottom border, wordmark left, menus beside it, Sign in (secondary) and Order a card (primary) right.
- Menu: opens on hover or focus, 340px wide, rows with a 40px icon tile, title and one-line description; rows wash with `brand-tint`.
- Section bar (`vc-subnav`): 56px, `surface-card`, `radius-md`, `shadow-float`. Tabs share one sliding `brand-tint` thumb; the current tab is `brand-ink`.
- Works on a black ground unchanged. Under 760px the menus collapse into a menu button.
- Provide: `VCard.init()` so the tab thumb is placed.

### Hero

The hero opens a page with a two-tone headline, two actions and a fan of live card faces.

- Headline: `display-xl`, first sentence `ink`, second `ink-muted`, max 880px, centered.
- Actions: one primary with chevron, one secondary.
- Card fan: five faces, `--i` (-2 to 2) sets position and rotation, `--a` the depth; the whole fan spreads on hover and drifts a few pixels with the pointer. `glow-brand` sits behind it.
- The only orchestrated reveal on a page: `data-reveal` with `--d` stagger.
- Provide: five card faces with real names, and `VCard.parallax(fan)`.

### CardPreview

The card builder lets a visitor type their name, pick a finish and color, tilt the card and flip it to its QR back.

- Left: inputs (44px, `line-control` border, `brand-ink` focus with a `brand-tint-strong` halo), a segmented control for finish, color swatches.
- Right: a `surface-sunken` stage, `radius-lg`. The card tilts toward the pointer (up to 9 degrees) with a soft glare; flip takes `dur-reveal`.
- Finishes change the surface texture: matte is flat, metal adds fine vertical grain, eco adds a bamboo grain.
- Bangla and Latin text both work; keep names to about 22 characters.
- Provide: `VCard.card()`, `VCard.segmented()`, `VCard.tilt()` and `VCard.qr()`.

### LogoMarquee

The logo marquee shows who already uses the product, as a quiet continuous strip.

- Monochrome in `ink-subtle`; a logo turns `ink` on hover. Edges fade out.
- Scrolls slowly (42s per loop) and pauses on hover; stops under reduced motion.
- Previews use placeholder names. Use real logos, one color, same optical height (about 24px).

### StatRow

The stat row proves the claim with four figures divided by hairlines.

- Figure in `stat-xl` (light, tabular numerals), label in `body` and `ink-muted`.
- Counts up once the first time it is visible (`data-count`, `data-suffix`, `data-dec`).
- Publish only figures you can verify. Preview numbers are samples.

### ProgramCard

Program cards let a visitor choose a path, with a title, a line, chips and a square arrow.

- `surface-card`, 1px `line` border, `radius-md`, 24px padding, 440px minimum height.
- On hover the card lifts 4px with `shadow-lift`, the arrow tile fills with `brand`, and the art inside shifts.
- Featured variant adds a `brand` edge and `shadow-glow`. Use it on one card per row.
- Art is the product: small card faces or a phone wallet. No stock photos.

### FeatureList

Feature lists explain benefits with an icon tile, a title and one line, beside a live demo.

- Icon tile: 40px, `radius-sm`, `brand-ink` icon; fills with `brand-tint` and springs to 106% on hover.
- Checklist: 20px circle check in `brand-tint`, for short supporting facts.
- Tap demo: pressing Tap to preview sends three rings out and sharpens the profile card from a blur.
- Titles are what the person gets, not what the system is.

### StoryCarousel

The story carousel shows customer results as a row of cards that scroll-snap.

- Header: two-tone headline left, square prev/next buttons right (32px, `line-control`, disabled at the ends).
- Card: 384px wide, 300px media panel in an `art-*` color with a card face cropped at the corner, then name and one-line result.
- Keyboard and touch scroll natively. Provide `VCard.init()` for the buttons.

### CtaBand

The closing band repeats the main action on a black ground with two supporting paths.

- Left: `heading-lg` question, one line of support, primary and secondary buttons.
- Right: two columns, each an icon tile, a `heading-sm` title, a line and a link with chevron.
- Always on `data-theme="black"`; the tile border uses `line-control`.

### Footer

The footer carries the legal line, four link columns and the base row.

- Legal line: 12px, `ink-subtle`, max 920px wide. Say who produces the card and the NFC and QR fallback.
- Columns: Products, Solutions, Resources, Company. Links are `ink-muted` and draw a 1px underline on hover.
- Base: copyright left, social links right. Include address, phone and WhatsApp for trust in the local market.

### SectionFrame

The section frame is the 1264px hairline container that runs through every section and ground.

- `vc-frame`: centered, `layout-frame` wide, 1px `line` border left and right. Sections are full-bleed; the frame lines continue unbroken.
- Grounds: white, off-white band (`ground-alt`), black. Set `data-theme` on the section, not on the page.
- Rhythm: white, band, black, white. Avoid two black sections in a row.

