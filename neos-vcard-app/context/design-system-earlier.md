# Neos VCard Design System

Version 1.0 · Scope: the Neos VCard marketing and commerce website (Bangladesh market) · Languages: English and Bangla

This document is the single reference for how the Neos VCard website looks, sounds and behaves. It covers foundations (brand, voice, colour, type, space, shape, motion, imagery, iconography), interaction and accessibility rules, localization for Bangladesh, page and section blueprints, and the tokens needed to build it. It is not a component library; component behaviour is described at specification level only.

**Contents**

1. Brand foundations
2. Voice and content
3. Colour
4. Typography
5. Spacing, grid and layout
6. Shape, borders and elevation
7. Iconography
8. Imagery and product visuals
9. Motion
10. Interaction states
11. Core UI element specs
12. Page and section blueprints
13. Accessibility
14. Bangladesh localization
15. Performance, SEO and analytics
16. Governance and QA
17. Appendix A: CSS tokens
18. Appendix B: Open items and placeholders

---

## 1. Brand foundations

### 1.1 Positioning

Neos VCard is a smart NFC business card plus a platform: a live profile, a network feed, a CV builder and tap analytics. The card is the entry point; the platform is the reason to stay. Competing local sites sell a card. Neos sells a way to be remembered and found, and the design must say so.

### 1.2 Personality

| Trait | Means | Does not mean |
| --- | --- | --- |
| Premium | Restraint, space, precise detail, real materials | Gold, gloss, ornament |
| Smart | Clear structure, live previews, instant feedback | Jargon, circuit-board visuals |
| Warm | Orange as a human signal, plain language, local context | Cartoonish, playful mascots |
| Confident | Short claims, proof next to every claim | Hype, superlatives, exclamation marks |

### 1.3 Design principles

1. **Show the product.** The NFC card is the hero. A live preview beats a paragraph describing it.
2. **One idea per section.** One headline, one lead, one group of content, at most one primary action.
3. **Informative, not crowded.** If a section needs two headlines, it is two sections. White space is a feature.
4. **Two grounds, one signal.** Black and white grounds carry the structure; orange is the only signal colour and is used sparingly.
5. **Small, smooth motion.** Every animation explains a change or confirms an action. Nothing moves just to move.
6. **Local first.** Prices in BDT, local payments and couriers, Bangla as a first-class language, WhatsApp as a primary channel.
7. **Honest numbers.** Only measured figures, real names and real photos.

### 1.4 Visual character in one paragraph

Large, tightly tracked Sora headlines in two tones; thin hairline borders and bordered cells; a centred 1200px column between faint rails; alternating black and white full-width sections; physical card renders that tilt and catch light; a single orange accent that glows behind the hero card and fills the one primary button.

### 1.5 Design decisions and why

| Decision | Reason |
| --- | --- |
| Alternate black and white grounds by section (not light/dark mode) | Gives rhythm and a premium feel without a mode switch; black sections make the card render and orange glow pop, white sections keep dense information readable |
| Orange only as a signal | Orange is 2.3:1 against white, so it cannot carry text there; keeping it rare also keeps it meaningful |
| Separate `brand-ink` for orange text | Gives a legal-contrast amber (5.8:1) on white while the pure orange (8.5:1) works on black |
| Hairlines instead of shadows | Reads as precise and technical; shadows are reserved for lift and hover |
| Sora + Instrument Sans + Hind Siliguri | Geometric display with a neutral body face; Hind Siliguri matches their proportions for Bangla |
| Live studio on the homepage | The customization flow is the strongest differentiator against local competitors who handle design after the order |

---

## 2. Voice and content

### 2.1 Voice

Confident, short, concrete. Claim first, proof second. Speak to one person ("you", "your card"). Never "users".

### 2.2 Writing rules

- Sentence case everywhere: headlines, buttons, labels, tabs, table headers.
- Buttons and links start with a verb: "Order your card", "See live demo", "Compare cards".
- Headlines end with a full stop when they are a statement. Questions end with a question mark. No exclamation marks.
- No emoji in product copy or UI.
- Headline: 3 to 7 words for the claim. Lead paragraph: one to two sentences, under 30 words. Card or cell description: one sentence, under 18 words. FAQ answer: under 40 words.
- Use "tap", "profile", "card", "update" as the core vocabulary. Avoid "revolutionary", "next-generation", "game-changing", "world-class", "cutting-edge".
- State the benefit before the mechanism: "Update once, everyone sees it" before "cloud-synced profile".
- Every claim has a proof next to it: a number, a name, a demo or a policy link.
- Avoid unsourced statistics (for example environmental claims). If it cannot be measured, do not publish it.

### 2.3 The two-tone headline formula

`**Claim in ink.** Elaboration in muted grey.`

| Part | Rule | Example |
| --- | --- | --- |
| Claim (ink) | A full sentence, 3 to 7 words | Your network, always updated. |
| Elaboration (muted) | Adds proof or detail, never repeats the claim | Promotion, new job, new number. Update once and your circle sees it. |

Use one two-tone headline per section. Hero uses the largest size; no other section may use it.

### 2.4 Eyebrows

A short mono uppercase label above a headline, with a small orange dot: "HOW IT WORKS", "NETWORK FEED", "CV BUILDER". Two words maximum. Eyebrows name the topic; headlines make the claim.

### 2.5 Calls to action

| Context | Primary label | Secondary label |
| --- | --- | --- |
| Hero | Order your card | See live demo |
| Product tile | Add to cart | Details |
| Studio | Order this card | Try in Bangla |
| Corporate | Request a team quote | Book a demo |
| Support | Chat on WhatsApp | Read the guide |
| Final CTA | Get your card | Compare cards |

Bangla equivalents (have a native copywriter review before launch): কার্ড অর্ডার করুন, লাইভ ডেমো দেখুন, কার্টে যোগ করুন, বিস্তারিত দেখুন, হোয়াটসঅ্যাপে কথা বলুন, টিম কোটেশন চান.

### 2.6 Microcopy patterns

| Moment | English | Notes |
| --- | --- | --- |
| Add to cart success | Added to cart | Check icon, returns to label after about 1.6s |
| Field hint | As it should appear on the card | Hint before the visitor types |
| Field valid | Looks good | With check icon |
| Field error | Enter a 10-digit number starting 13 to 19 | Say how to fix it, never just "Invalid" |
| Out of stock | Out of stock | Danger badge with icon; say when it returns if known |
| Order confirmed | Order received. We will confirm on WhatsApp. | Name the channel and the next step |
| Empty cart | Your cart is empty. Choose a card to begin. | One link to the shop |

### 2.7 Numbers, currency, dates, phone

| Item | Format | Example |
| --- | --- | --- |
| Currency | `৳` before the number, no space | ৳1,499 |
| Large amounts | South Asian grouping for amounts of one lakh and above | ৳1,25,000 |
| Percent | Number then `%`, no space | 64% |
| Date | Day Month Year | 6 October 2026 |
| Time | 12-hour with AM or PM | 4:30 PM |
| Phone | +880 1XXX XXXXXX | +880 1712 345678 |
| Bangla numerals | Optional, follows the language toggle | ৳১,৪৯৯ |

### 2.8 Bangla content rules

- Write Bangla natively; do not translate word by word. Keep brand and product words in Latin script where customers use them that way: NFC, QR, VCard, WhatsApp, CV.
- Bangla lines run about 10% longer than English; every container must tolerate that.
- Bangla headlines use the same two-tone structure.
- Do not mix English and Bangla in one sentence unless the word is a brand or technical term.
- Use "আপনি" (formal you) throughout.
- Both languages ship together, with the same section structure and the same calls to action.

---

## 3. Colour

### 3.1 Concept

The site has two grounds, **on-white** and **on-black**, applied per section. Every colour token has a value for each ground, so a component works on either without change. Orange (`#F3924D`) is the single brand signal.

### 3.2 Palette

| Token | On white | On black | Role |
| --- | --- | --- | --- |
| `surface-0` | `#FFFFFF` | `#0A0A0B` | Section ground |
| `surface-1` | `#F6F6F3` | `#151517` | Tinted band, raised card |
| `surface-2` | `#F1F1EE` | `#1D1D20` | Inputs, segmented controls |
| `ink` | `#0B0B0C` | `#FFFFFF` | Primary text and icons |
| `ink-muted` | `#66666B` | `#A1A1A8` | Secondary text, headline continuation |
| `hairline` | `#E6E6E2` | `#2A2A2E` | Decorative dividers and rails |
| `border-strong` | `#85858B` | `#75757C` | Edges of controls |
| `brand` | `#F3924D` | `#F3924D` | Orange fill, glow, accents |
| `brand-hover` | `#E8823A` | `#FFA564` | Primary hover |
| `brand-press` | `#D9722A` | `#E8823A` | Primary pressed |
| `on-brand` | `#0B0B0C` | `#0B0B0C` | Text on orange |
| `brand-ink` | `#A54B0A` | `#F3924D` | Orange used as text or meaningful icon |
| `brand-tint` | `#FDEBDD` | `#2A1B10` | Quiet orange wash |
| `brand-glow` | `rgba(243,146,77,0.35)` | same | Hero glow, decorative |
| `focus` | `#0B0B0C` | `#FFFFFF` | Focus ring |
| `success` | `#0A6E8A` | `#4FC3E8` | Confirmed state (blue-teal) |
| `danger` | `#C62828` | `#FF6B6B` | Error state |

Product material colours (only on card visuals):

| Token | Value | Text on it |
| --- | --- | --- |
| `card-matte` | `#131315` | `card-matte-ink` `#F2F2F2` |
| `card-steel` | `#C4C6CC` | `card-steel-ink` `#0B0B0C` |
| `card-bamboo` | `#D9B58A` | `card-bamboo-ink` `#1A1208` |

### 3.3 Rules of use

1. **Orange budget.** Orange appears as the one primary button per viewport, small accents (eyebrow dot, selected state, active step number, tab thumb), and the glow behind the hero card. It is never a full-section background.
2. **Text on orange is black.** Use `on-brand`, never white (8.5:1; white on orange is only 2.3:1).
3. **Orange as text.** Use `brand-ink`. On white this is the darker amber `#A54B0A`; on black it is the pure orange. Never set `brand` text on a white ground.
4. **Grounds.** Set the ground on the section. Use only tokens inside it; never hard-code hex values in components.
5. **No third ground.** Use `surface-1` for a tinted band within the same ground. Do not add mid-greys or gradients between sections.
6. **Status colours always carry an icon and a word.** Success is blue-teal so it never depends on a red-green difference.
7. **Borders.** `hairline` is decorative only; any control edge uses `border-strong` (3:1 or better).
8. **Gradients.** None, except the soft white glare on card visuals and the orange glow blur behind the hero card.

### 3.4 Contrast reference (WCAG 2.2, measured)

| Pair | On white | On black | Requirement | Pass |
| --- | --- | --- | --- | --- |
| `ink` on `surface-0` | 19.7:1 | 19.8:1 | 4.5:1 | Yes |
| `ink` on `surface-1` | 18.2:1 | 18.2:1 | 4.5:1 | Yes |
| `ink-muted` on `surface-0` | 5.7:1 | 7.7:1 | 4.5:1 | Yes |
| `ink-muted` on `surface-2` | 5.1:1 | 6.6:1 | 4.5:1 | Yes |
| `ink-muted` on `brand-tint` | 4.9:1 | 6.5:1 | 4.5:1 | Yes |
| `brand-ink` on `surface-0` | 5.8:1 | 8.5:1 | 4.5:1 | Yes |
| `brand-ink` on `brand-tint` | 5.0:1 | 7.2:1 | 4.5:1 | Yes |
| `on-brand` on `brand` | 8.5:1 | 8.5:1 | 4.5:1 | Yes |
| `border-strong` on `surface-0` | 3.7:1 | 4.3:1 | 3:1 | Yes |
| `border-strong` on `surface-2` | 3.2:1 | 3.7:1 | 3:1 | Yes |
| `success` on `surface-0` | 5.8:1 | 9.7:1 | 4.5:1 | Yes |
| `danger` on `surface-0` | 5.6:1 | 7.1:1 | 4.5:1 | Yes |
| `focus` on `surface-0` | 19.7:1 | 19.8:1 | 3:1 | Yes |
| `brand` fill on white (button boundary) | 2.3:1 | n/a | Label carries the control | Label passes at 8.5:1 |

The primary orange button on a white ground has a low-contrast fill edge (2.3:1) but a high-contrast label. Keep the label black, keep the button height at 44px or more, and never place orange text on white.

### 3.5 Colour do and don't

| Do | Don't |
| --- | --- |
| One primary orange button per viewport | Two orange buttons side by side |
| `brand-ink` for orange links on white | Pure orange body text on white |
| Black text on orange | White text on orange |
| Black and white sections alternate | Grey page backgrounds or gradient sections |
| Icon plus word for status | Colour-only status |

---

## 4. Typography

### 4.1 Families

| Role | Family | Fallbacks | Used for |
| --- | --- | --- | --- |
| Display | Sora | Hind Siliguri, system-ui, sans-serif | Headlines, numbers, wordmark, product names, prices |
| Text | Instrument Sans | Hind Siliguri, system-ui, sans-serif | Body, UI labels, buttons, forms |
| Mono | JetBrains Mono | ui-monospace, monospace | Eyebrows, URLs, order and tracking IDs |
| Bangla | Hind Siliguri | Noto Sans Bengali, system-ui | Bangla glyphs in every stack (automatic fallback) |

Sora and Instrument Sans have no Bangla glyphs; the fallback chain places Hind Siliguri second, so Bangla renders in a matching weight and proportion without extra markup. Set `lang="bn"` on Bangla content.

### 4.2 Type scale

| Style | Size / line height | Weight | Tracking | Family | Use |
| --- | --- | --- | --- | --- | --- |
| `display-xl` | 72 / 76 | 600 | -0.035em | Display | Hero headline only, one per page |
| `display-lg` | 56 / 60 | 600 | -0.03em | Display | Section headline |
| `display-md` | 44 / 48 | 600 | -0.03em | Display | Secondary section headline, feature panels |
| `heading-lg` | 32 / 40 | 600 | -0.02em | Display | Group titles |
| `heading-md` | 24 / 32 | 600 | -0.02em | Display | Product names, panel titles |
| `heading-sm` | 20 / 28 | 600 | -0.01em | Display | Cell titles, FAQ questions |
| `stat` | 56 / 56 | 600 | -0.04em | Display | Large figures, tabular numerals |
| `body-lg` | 18 / 28 | 400 | 0 | Text | Lead paragraph (muted) |
| `body` | 16 / 26 | 400 | 0 | Text | Default text |
| `body-sm` | 14 / 22 | 400 | 0 | Text | Descriptions, table cells |
| `caption` | 12 / 18 | 500 | 0 | Text | Badges, legal lines, hints |
| `button` | 15 / 20 | 600 | -0.005em | Text | Buttons, tabs |
| `label` | 13 / 18 | 600 | 0 | Text | Form labels, nav links |
| `eyebrow` | 12 / 16 | 500 | 0.12em, uppercase | Mono | Section eyebrows |
| `code` | 13 / 20 | 400 | 0 | Mono | URLs, IDs |

### 4.3 Responsive scale

| Style | Desktop (860px and up) | Tablet (640 to 859px) | Mobile (under 640px) |
| --- | --- | --- | --- |
| `display-xl` | 72 / 76 | 56 / 60 | 44 / 48 |
| `display-lg` | 56 / 60 | 44 / 48 | 36 / 40 |
| `display-md` | 44 / 48 | 36 / 40 | 30 / 36 |
| `heading-lg` | 32 / 40 | 28 / 36 | 26 / 34 |
| `stat` | 56 / 56 | 48 / 52 | 40 / 44 |
| Body styles | unchanged | unchanged | unchanged |

### 4.4 Rules

- Headlines are weight 600 with negative tracking; never go below 500 or above 700 (wordmark only).
- Body copy is `body` in `ink`; secondary copy is `ink-muted`. Never use `ink-muted` for text that must be read to complete a task.
- Maximum line length: 64 characters for paragraphs, 56 for lead text, 20 characters per heading line is a guide, not a rule. Use `text-wrap: balance` on headlines.
- Numerals in stats, prices and tables use tabular figures.
- Uppercase is used only for the mono eyebrow; apply it with CSS, not in the source copy.
- Bangla text: add about 4px of line height at the same size and avoid negative letter-spacing on Bangla headlines (set tracking to 0 or -0.01em); Bangla conjuncts crowd quickly.
- Links in running text use `brand-ink` with a 1px underline that draws in on hover; in navigation, links use `label` in `ink`.
- Never justify text. Left-align everything except short centred hero labels.

---

## 5. Spacing, grid and layout

### 5.1 Spacing scale

Base unit 4px. All spacing is taken from this scale.

| Token | Value | Typical use |
| --- | --- | --- |
| `space-1` | 4px | Icon-to-label nudges, badge padding |
| `space-2` | 8px | Gap inside buttons and chips |
| `space-3` | 12px | Label-to-input, gaps between small controls |
| `space-4` | 16px | Default gap, mobile card padding |
| `space-5` | 24px | Card padding, grid gap, page gutter |
| `space-6` | 32px | Headline block to content, panel padding |
| `space-7` | 48px | Between content groups |
| `space-8` | 64px | Section padding on mobile |
| `space-9` | 96px | Section padding on desktop |
| `space-10` | 128px | Hero top padding on desktop |

### 5.2 Breakpoints

| Name | Range | Columns | Notes |
| --- | --- | --- | --- |
| Mobile | under 640px | 4 | Single column, rails removed, section padding 64px |
| Tablet | 640 to 859px | 8 | Two-up grids, nav links collapse below 760px |
| Desktop | 860 to 1199px | 12 | Full layouts |
| Wide | 1200px and up | 12 | Content column fixed at 1200px |

Design mobile first. A large share of Bangladeshi traffic is mid-range Android; test at 360 x 800 first.

### 5.3 Grid and container

| Property | Value |
| --- | --- |
| Content column | 1200px max (`container-max`) |
| Narrow column | 760px max (`container-narrow`), for FAQ, policies, long text |
| Page gutter | 24px (`gutter`) |
| Column gap | 24px |
| Frame | 1px `hairline` rails at the column edges on desktop, 32px inner padding; removed on mobile |
| Header height | 72px (`nav-height`), sticky |

Common layouts: 3-up cards (`1fr 1fr 1fr`), 4-up bordered cells, split panel (`1.1fr 1fr`), studio (`320px 1fr`). All collapse to one column below 860px.

### 5.4 Section rhythm

- Section padding: 96px top and bottom on desktop, 64px on mobile.
- Headline block sits 48px above its content.
- Within a headline block: eyebrow, 16px, headline, 16px, lead.
- Two adjacent sections never share a ground. Use the soft band (`surface-1`) to break within a ground.
- Full-bleed sections hold their content in the 1200px column; only backgrounds and the marquee bleed.

### 5.5 Density

The system is spacious by default. Never reduce section padding below 64px or card padding below 16px to fit more content; remove content instead.

---

## 6. Shape, borders and elevation

### 6.1 Radius

| Token | Value | Use |
| --- | --- | --- |
| `radius-xs` | 4px | Tags, code chips |
| `radius-sm` | 8px | Inputs, small buttons, icon squares |
| `radius-md` | 12px | Buttons, tabs, menus |
| `radius-lg` | 20px | Cards, product tiles, accordion group |
| `radius-xl` | 28px | Large feature panels, phone preview |
| `radius-pill` | 999px | Badges, toggles, segmented controls |
| Card visual | 18px | The NFC card itself (matches a physical card ratio 1.586:1) |

### 6.2 Borders

| Border | Spec |
| --- | --- |
| Decorative | 1px `hairline` |
| Control | 1px `border-strong` |
| Focus | 2px solid `focus`, 2px offset |
| Selected or active | 1px `brand` |

### 6.3 Elevation

Prefer borders. Use shadow only to indicate lift or to seat a physical object.

| Token | On white | On black | Use |
| --- | --- | --- | --- |
| `shadow-sm` | `0 1px 2px rgba(11,11,12,0.08)` | `0 1px 2px rgba(0,0,0,0.6)` | Resting controls, scrolled header |
| `shadow-md` | `0 8px 24px rgba(11,11,12,0.10)` | `0 8px 24px rgba(0,0,0,0.55)` | Hover on cards, menus |
| `shadow-lift` | `0 24px 56px rgba(11,11,12,0.20)` | `0 24px 64px rgba(0,0,0,0.7)` | Card visuals, phone preview |
| `shadow-glow` | `0 0 96px rgba(243,146,77,0.35)` | same | Halo behind the hero card on black |

### 6.4 Layers

| Layer | z-index |
| --- | --- |
| Content | 0 |
| Sticky header | 10 |
| Floating chat button | 20 |
| Dropdowns, menus | 30 |
| Modal overlay | 40 |
| Toast | 50 |

---

## 7. Iconography

- Style: line icons on a 24px grid, 1.5px stroke, round caps and joins, `currentColor`. Filled icons only for star ratings.
- Sizes: 14px in badges and hints, 16px in links, 18px in buttons, 20px default, 24px in navigation, 28px NFC mark on the card.
- Container: in feature and trust cells the icon sits in a 40px outlined square (`radius-sm`, `hairline` border), glyph in `brand-ink`. On hover the square fills `brand` and the glyph becomes `on-brand`.
- Source: Lucide (open source, same style). Starter set: arrow-right, check, plus, chevron-down, alert, truck, shield-check, message, lock, nfc, user, chart, file, feed, phone, globe, qr, star, cart, leaf.
- Rules: every icon-only control needs an accessible label; icons never replace words for status; no emoji; no mixed icon families; do not redraw third-party logos (bKash, Nagad, WhatsApp, Visa); use official brand-kit marks only.
- Logo: the Neos VCard mark was not supplied. The interim wordmark is "Neos VCard" in Sora 700 with a 10px orange dot. Replace with the real mark and record its colour variants (full colour, single ink for white, single ink for black), minimum size and clear space (suggest clear space equal to the dot height on all sides).

---

## 8. Imagery and product visuals

### 8.1 The card render

- The NFC card is the hero image. Use true renders with correct aspect ratio 1.586:1 and rounded corners (18px at 340px wide, scaled).
- Hero placement: on a black ground with an orange glow (`brand-glow`, blurred 80px) behind the card, card tilted a few degrees.
- Materials: Matte (`card-matte`), Metal (`card-steel`), Eco (`card-bamboo`). Text on the card uses the matching `card-*-ink` token.
- Card text: wordmark top left, NFC mark top right, name and one meta line bottom left. Maximum three lines. Do not draw a chip; NFC cards have none.
- Matte on black needs a 1px inner highlight so its edge reads.
- Always use a believable sample name (Bangladeshi name, real-looking title) rather than lorem ipsum.

### 8.2 Photography

| Rule | Detail |
| --- | --- |
| Subjects | Real Bangladeshi professionals: doctors, agents, sales teams, job seekers, shop owners |
| Moment | The tap, handing over a card, a phone showing a profile |
| Light | Natural, warm, shallow depth of field |
| Avoid | Stock handshakes, generic office stock, heavily filtered images |
| Treatment | No overlays or duotones; add a hairline border on white grounds if an image is pale |
| Consent | Written permission for every identifiable person |

### 8.3 Screenshots and phone previews

Show the real profile, feed, CV and dashboard in a simple rounded phone frame (`radius-xl`, 1px `border-strong`, `shadow-lift`). Use real or realistic data; blur nothing meaningful. Keep one phone frame style site-wide.

### 8.4 Video

- Short product loops (under 15 seconds): tap, profile opens, save contact.
- Muted, autoplay, loop, `playsinline`, with a poster image and a static fallback under reduced motion.
- Compress for mobile networks: 720p, under 2MB, WebM and MP4.
- Add a longer setup video on the setup page and link it from the order confirmation.

### 8.5 Illustration and 3D

No illustrations, no abstract blobs, no stock 3D. Decoration comes from real product renders, type and hairlines.

### 8.6 Image specifications

| Use | Ratio | Format | Max weight |
| --- | --- | --- | --- |
| Hero card render | 4:3 | AVIF or WebP with PNG fallback | 120KB |
| Product tile | 1.4:1 | WebP | 60KB |
| Review photo | 1:1 | WebP | 20KB |
| Use-case photo | 4:3 | WebP | 80KB |
| Open Graph | 1200 x 630 | JPG | 150KB |

All images need descriptive alt text in the page language, explicit width and height, and `loading="lazy"` below the fold.

---

## 9. Motion

### 9.1 Principles

1. Motion confirms, guides or reveals; it never decorates.
2. Fast and soft: short durations, ease-out curves.
3. One ambient animation in view at a time (marquee or live dot, not both near each other).
4. Everything is optional: reduced motion removes movement and keeps content.

### 9.2 Timing and easing

| Token | Value | Use |
| --- | --- | --- |
| `--dur-1` | 120ms | Micro changes, text swaps |
| `--dur-2` | 220ms | Hover, colour, small transforms |
| `--dur-3` | 420ms | Reveals, accordion, tab thumb |
| `--dur-4` | 720ms | Tap ripple |
| `--ease-out` | `cubic-bezier(0.22, 1, 0.36, 1)` | Entrances, lifts |
| `--ease-soft` | `cubic-bezier(0.4, 0, 0.2, 1)` | Colour and opacity changes |

### 9.3 Interaction catalog

| Moment | Behaviour | Duration |
| --- | --- | --- |
| Scroll reveal | Fade in and rise 12px; siblings stagger 60ms (maximum six steps) | 420ms |
| Button hover | Lift 1px, `shadow-md`, arrow slides 3px | 220ms |
| Button press | Scale to 0.98, fill goes to `brand-press` | 120ms |
| Link hover | Underline draws from left | 420ms |
| Nav link hover | 1px orange underline scales in from left | 420ms |
| Header scroll | After 8px: hairline border and `shadow-sm` appear | 220ms |
| Card tilt | Follows pointer up to 8 degrees, moving glare | 220ms |
| Tap ripple | Two orange rings expand from the card centre | 720ms, 160ms apart |
| Product tile hover | Lift 4px, border to `border-strong`, card straightens and scales to 1.04 | 420ms |
| Feature cell hover | Lift 2px, fill `surface-1`, icon square turns orange, arrow slides 4px | 220ms to 420ms |
| Tabs | Pill thumb slides to selection; panel fades up 8px | 420ms |
| Accordion | Height animates 0 to content via grid rows; chevron turns 180 degrees | 420ms |
| Steps | Active step advances every 3.2s with a progress line; click jumps | 3.2s loop |
| Counters | Count from 0 once when 40% visible | 1200ms, ease-out cubic |
| Cart badge | Scales to 1.35 and settles when the count changes | 420ms |
| Add to cart | Label swaps to check plus "Added", returns after about 1.6s | 220ms |
| Language toggle | Thumb slides; document `lang` changes; text swaps without layout shift | 420ms |
| Live studio | Changed preview text fades 0.2 to 1 | 110ms |
| Marquee | Logos scroll one loop per 32s; pause on hover; faded edges | 32s loop |
| Live dot | Orange pulse ring every 2s on the chat button | 2s loop |
| Skeleton | Soft shimmer on placeholders | 1.4s loop |

### 9.4 Page and navigation transitions

- Page load: content is visible immediately; only below-the-fold sections reveal on scroll.
- No full-page loaders or "loading experience" screens. A branded splash costs seconds on mobile networks and is not needed.
- Route changes: instant, with a 120ms fade at most.

### 9.5 Reduced motion and performance

- Under `prefers-reduced-motion: reduce`: animations and transitions collapse to near zero, the marquee stops, tilt and ripple are disabled, counters show final values, steps do not autoplay (still clickable).
- Animate only `transform` and `opacity`. Avoid animating width, height (except the grid-row accordion), top or left.
- Do not run scroll listeners without passive flags; use IntersectionObserver for reveals.
- Cap simultaneous animations to what a mid-range Android phone sustains at 60fps; if a section stutters, remove the effect.

### 9.6 Don't

- No parallax, scroll-jacking or cursor-chasing effects.
- No bouncing or elastic easing.
- No auto-advancing carousels that hide content a visitor needs.
- No sound.

---

## 10. Interaction states

| State | Treatment |
| --- | --- |
| Default | Token colours, no shadow except `shadow-sm` where noted |
| Hover | Lift, tint or underline; never the only indicator of meaning |
| Focus-visible | 2px `focus` ring with 2px offset, on every interactive element, never removed |
| Active / pressed | Scale 0.98; primary fill to `brand-press` |
| Selected | `brand` border or fill with `on-brand` text; also set `aria-selected` or `aria-pressed` |
| Disabled | 40% opacity, no pointer events, reason given in nearby text |
| Loading | Button label stays; add an inline spinner and set `aria-busy`; lists use skeletons |
| Error | `danger` border, alert icon, message in words, focus moves to the first error |
| Success | `success` border or check icon with a word |
| Empty | One sentence plus one action; no illustration |

Touch targets are at least 40px (44px for primary buttons); spacing between targets at least 8px. Hover styles are enhancements; every hover state has a focus and touch equivalent.

---

## 11. Core UI element specs

These are the specifications the site's controls follow, independent of any code library.

### 11.1 Buttons

| Property | Spec |
| --- | --- |
| Heights | 36px (small), 44px (default), 52px (large) |
| Padding | 0 14px, 0 20px, 0 28px |
| Radius | `radius-md` (12px); small uses `radius-sm` |
| Label | `button` style, sentence case, verb first |
| Primary | `brand` fill, `on-brand` label |
| Secondary | Transparent, 1px `border-strong`, `ink` label; hover fills `surface-1` |
| Ghost | No border; hover fills `surface-1` |
| Link | `brand-ink`, animated underline, no padding |
| Icon | Optional trailing arrow (18px) that slides on hover |
| Limit | One primary per viewport |

### 11.2 Inputs

| Property | Spec |
| --- | --- |
| Height | 48px, `radius-sm` |
| Ground | `surface-2`; on focus lifts to `surface-0` |
| Border | 1px `border-strong`; hover `ink`; focus `ink` plus focus ring |
| Label | Always visible above the field, `label` style |
| Hint | 12px below, fixed height to avoid layout shift |
| Phone | `+880` prefix slot, accepts 01712…, 1712… and +880 1712… |
| Validation | While typing after the first character; error and success each have icon and message |

### 11.3 Cards and tiles

| Property | Spec |
| --- | --- |
| Surface | `surface-0` with 1px `hairline`; soft band uses `surface-1` |
| Radius | `radius-lg` (20px) |
| Padding | 24px (16px on mobile) |
| Hover | Lift 2 to 4px, `shadow-md`, border to `border-strong` |
| Content order | Visual, title, one sentence, optional badge, price and action |

### 11.4 Badges

24px pill, `caption` text, 1px `hairline` border (neutral), `brand-tint` fill with `brand-ink` text (brand), `success` or `danger` outline with icon (status). At most one or two per card.

### 11.5 Navigation

72px sticky header: wordmark left; five text links (`label` style); language toggle pill; cart button with count; one primary button. At rest flat; after 8px of scroll gains hairline and `shadow-sm`. Under 760px links move into a menu; cart and primary stay visible.

### 11.6 Tabs and segmented controls

Pill-shaped control on `surface-2`; the selected tab has an orange thumb with `on-brand` text. Keyboard: arrow keys move, Home and End jump, Enter selects. Use for switching content within a topic, never for steps in a sequence.

### 11.7 Accordion

Bordered group, 24px padding, `heading-sm` questions, 15px muted answers (max 64 characters wide). One open at a time. First item open by default.

### 11.8 Tables

Bordered with `radius-lg`; header row on `surface-1`; 16px by 24px cell padding; row hover tint. The Neos column is marked with an orange header and `brand-tint` cells. Under 640px tables become stacked cards.

### 11.9 Overlays and feedback

| Element | Spec |
| --- | --- |
| Modal | Centred, `radius-xl`, `surface-0`, overlay `rgba(0,0,0,0.6)`, focus trapped, Escape closes |
| Toast | Bottom centre, `ink` fill with `surface-0` text, 4s, includes icon and word, never the only confirmation |
| Tooltip | Only for supplementary information, 12px, appears on hover and focus |
| Sticky chat | Pill bottom-right, 24px from edges, `ink` fill, orange live dot |

---

## 12. Page and section blueprints

### 12.1 Homepage order

| # | Section | Ground | Purpose |
| --- | --- | --- | --- |
| 1 | Header | Matches hero (black) | Orientation, language, cart |
| 2 | Hero | Black | Claim, live card, primary action |
| 3 | Trust strip | Black | Delivery, warranty, support, payment |
| 4 | Cards and pricing | White | Choose material, see price |
| 5 | How it works | Black | Three-step explanation |
| 6 | Live studio | White | Customize with preview |
| 7 | Platform features | Black | Network feed, CV builder, analytics |
| 8 | Key Ring | White | Second product |
| 9 | Use cases | White (soft) | Doctors, real estate, teams, job seekers |
| 10 | Paper vs VCard | White | Cost and update comparison |
| 11 | Corporate and bulk | Black | Team orders, quote request |
| 12 | Social proof | White (soft) | Clients and reviews |
| 13 | FAQ | White | Objection handling |
| 14 | Final call to action | Black | Close |
| 15 | Footer | Black | Contact, policies |

Adjust the order if testing shows otherwise, but keep grounds alternating.

### 12.2 Section specifications

**Header.** Wordmark, five links (Cards, Features, CV Builder, Network, Pricing), language toggle (EN | বাংলা), cart with count, primary "Get the card". Sticky. The primary goes to the shop, never to a login wall.

**Hero (black).**
- Eyebrow: "Smart. Connected." or a short topic line.
- Headline: `display-xl`, two-tone. Example: **One tap shares everything you are.** No app, no friction, just an instant contact.
- Lead (one sentence), then primary "Order your card" and secondary "See live demo".
- Visual: tilting NFC card with orange glow; a small price line ("From ৳1,499") below the buttons.
- Interaction: card tilts on pointer; clicking the card sends a tap ripple; tap or mouse hint underneath.
- Mobile: headline 44px, card above the copy, buttons stack.

**Trust strip (black, hairline top).** Four cells: delivery time (Dhaka and nationwide), replacement warranty, WhatsApp support, secure payment methods (named in text). Only publish terms the business honours.

**Cards and pricing (white).**
- Headline: "Choose your material."
- Three to five tiers: entry (about ৳500 to ৳1,000 to match local competitors), Matte, Metal (best seller), Eco, Key Ring. Each tile: card visual, name, one sentence, one badge, BDT price with "one-time", add to cart.
- Below tiles: bulk pricing link and "Need a custom design? Use the studio."
- Primary button only on the recommended tier.

**How it works (black).** Three steps that loop: Tap the card, Profile opens, They save you. Active step has an orange number and progress line. Card above fires the ripple on step one. Add a 15-second looping video or screenshot per step if available.

**Live studio (white, dark stage).**
- Left: name, title, company, material, logo upload, colour. Right: live card plus phone profile.
- "Try in Bangla" shortcut. Price updates with material and quantity.
- One primary: "Order this card".
- No account required to use the preview.

**Platform features (black).** Three cells: Network Feed, Instant CV, Tap analytics, each with an outlined icon, title, one sentence and a link. Support each with a real screenshot below or beside the grid. Replace placeholder stats with measured values or remove them.

**Key Ring (white).** Product shot, one sentence on use (bags, keys, event badges), price, add to cart. Same tile pattern as the cards section.

**Use cases (white soft).** Tabs: Doctors, Real estate, Sales teams, Job seekers (add shop owners, students, freelancers as needed). Each panel: a specific benefit headline, two ticks, one button, a card visual with a relevant sample name. Each tab should also exist as its own landing page for search.

**Paper vs VCard (white).** Table with four to six rows (cost, updating, content, lifespan, effort). Show local figures: cost of printing 1,000 cards in BDT against one Neos card. Place the "Order your card" button below.

**Corporate and bulk (black).** Headline on one brand across the whole team. Three points: central brand control, admin dashboard, team analytics. Form or button: "Request a team quote". Add a bulk price table (1, 5, 10, 50 and more cards) and mention VAT or invoice support if offered.

**Social proof (white soft).** Client logo marquee (real logos, supplied files), then three named reviews with photo, name, role or city. Include at least one Bangla review and one video review when available.

**FAQ (white, narrow column).** Delivery time, payment options (bKash, Nagad, COD), NFC vs QR, phone compatibility, lost card, update details, any monthly fee, how to set up. Link to the help centre.

**Final call to action (black).** Headline: one sentence. Primary "Get your card", secondary "Chat on WhatsApp".

**Footer (black).** Wordmark and one-line description; links (Cards, Features, Corporate, Help centre, Track order, Affiliate); contact block with phone, WhatsApp, email and registered address; social links; policy links (Privacy, Terms, Returns, Shipping, Cookies); payment method names or official marks; copyright line. Include trade licence or company registration number if available.

### 12.3 Other pages

| Page | Key content | Notes |
| --- | --- | --- |
| Shop | Filter by material and price; tile grid; sort | Default sort: best seller first |
| Product detail | Large render with material switch, price, quantity, studio shortcut, specs, delivery estimate, reviews | Add-to-cart sticky on mobile |
| Cart | Line items, quantity, delivery zone selector, coupon | Show delivery cost before checkout |
| Checkout | Contact (phone first), address (division, district, upazila), delivery method, payment methods (bKash, Nagad, Rocket, cards, COD) | Guest checkout; WhatsApp confirmation |
| Order confirmation | Order number, next steps, setup video link, WhatsApp link | Set expectation for design proof timing |
| Order tracking | Order number or phone lookup, courier status | Link from SMS and WhatsApp |
| Setup guide | Video plus three steps | Bangla and English |
| Compatibility | Phone model checker and list | State clearly that QR works on all phones |
| Corporate | Benefits, process, bulk table, quote form, case studies | Separate landing page for search |
| Use-case pages | One per profession | Local copy and photography |
| Blog and guides | Bangla and English | SEO driven |
| Help centre | Searchable FAQ | Mirrors the on-page FAQ |
| Policies | Shipping, returns and warranty, privacy, terms, cookies | Plain language, `container-narrow` |
| Affiliate / reseller | Programme terms, sign-up form | Link from footer |

---

## 13. Accessibility

Target: WCAG 2.2 level AA across the site.

| Area | Requirement |
| --- | --- |
| Contrast | Text 4.5:1 (3:1 for 24px and above, or 19px bold); control edges, focus rings and meaningful icons 3:1; see 3.4 |
| Focus | Visible 2px ring on all interactive elements; focus never hidden by the sticky header; logical order |
| Keyboard | Everything reachable and operable; tabs and accordions follow ARIA patterns; skip link to main content |
| Screen readers | Semantic landmarks (`header`, `nav`, `main`, `footer`), one `h1` per page, ordered headings, labels on all controls |
| Images | Alt text in the page language; decorative images empty alt; card renders describe the card |
| Motion | Honour `prefers-reduced-motion`; no flashing; autoplay media muted and pausable |
| Language | `lang="en"` or `lang="bn"` on the document and on mixed-language fragments; update when the toggle changes |
| Forms | Visible labels, error summary, errors in text with icon, input purpose via `autocomplete` |
| Targets | At least 40px; 44px for primary actions |
| Zoom | Layout works at 200% zoom and 320px width without horizontal scroll |
| Colour | Status never colour-only; success (blue-teal) and danger (red) are also distinguished by icon and word |
| Timing | No time limits; the steps autoplay can be paused by interaction |

---

## 14. Bangladesh localization

### 14.1 Language

- Ship English and Bangla at launch with a visible toggle in the header; remember the choice.
- Use `hreflang` tags for both. Keep identical URL structure (`/bn/…`).
- Provide Bangla search terms in page titles and headings: ডিজিটাল ভিজিটিং কার্ড, এনএফসি বিজনেস কার্ড, স্মার্ট কার্ড.

### 14.2 Money and payments

| Topic | Guidance |
| --- | --- |
| Currency | BDT only; show `৳` and amounts without decimals unless needed |
| Grouping | Use lakh and crore grouping for 1,00,000 and above (check `Intl.NumberFormat` with `en-BD` or `bn-BD`; the starter helper groups in thousands and needs a lakh option before large team quotes are shown) |
| Methods | bKash, Nagad, Rocket, Upay, Visa and Mastercard, bank transfer, cash on delivery; display them by name in text and add official marks only from provider brand kits |
| Gateways | Choose a local aggregator that supports mobile wallets and cards; confirm payout and refund terms before launch |
| COD | Allow COD for standard cards; for custom-design orders ask for a small advance or a confirmation call to cover cancellation risk |
| Receipts | Send an order summary by SMS and WhatsApp as well as email |

### 14.3 Delivery and addresses

- Delivery zones: Dhaka city, outside Dhaka, nationwide; give an estimate for each ("Dhaka 1 to 2 days, outside 3 to 5 days").
- Courier options: name the real partners (for example Pathao, Steadfast, RedX, Paperfly, Sundarban) and offer tracking links.
- Address form: division, district, upazila or thana, area, address line, landmark; phone required; allow a Bangla address.
- Show delivery cost on the cart page, before checkout.

### 14.4 Channels

- WhatsApp is the primary support and order-assist channel. Keep the sticky chat button on every page with a prefilled message.
- Facebook and Messenger matter for discovery and trust. Link them in the footer and show the page's reviews.
- Show a phone number and a physical address. Local buyers look for them first.
- TikTok and YouTube for short demo clips, unboxing and customer stories.

### 14.5 Trust signals for this market

Registered company name and address, trade licence number, named customers with photos, short video reviews, clear return and warranty terms, a real hotline, delivery estimates, visible payment method names, and a replacement policy for damaged cards.

### 14.6 Devices and networks

- Design for mid-range Android and 4G with variable coverage. Keep first load light (see 15.1).
- NFC support varies by phone: always present the QR code as the equal alternative, and offer a compatibility checker.
- Test in Chrome Android, Samsung Internet and iOS Safari; test with Bangla system fonts disabled and enabled.

### 14.7 Calendar and campaigns

Plan promotions around Eid-ul-Fitr, Eid-ul-Adha, Pohela Boishakh and year-end corporate gifting; offer corporate gift bundles for events and new-employee kits. Use local festive greetings sparingly and respectfully; do not use national symbols decoratively on commercial pages.

---

## 15. Performance, SEO and analytics

### 15.1 Performance budget

| Metric | Target |
| --- | --- |
| Largest Contentful Paint | under 2.5s on mid-range Android over 4G |
| Interaction to Next Paint | under 200ms |
| Cumulative Layout Shift | under 0.1 |
| First-load weight | under 1.5MB total |
| JavaScript | under 150KB gzipped on first load |
| Fonts | Self-host WOFF2, subset to Latin plus Bengali, `font-display: swap`, preload the display face, limit to the weights in 4.2 |
| Images | Responsive `srcset`, AVIF or WebP, explicit dimensions, lazy-load below the fold |
| Video | Poster first, load on interaction on slow connections |

### 15.2 SEO basics

- One `h1` per page; title under 60 characters; description under 155, written in the page language.
- Product structured data (name, price in BDT, availability, rating when real); organisation and local business data with address and phone.
- Separate landing pages for each use case and for corporate orders.
- Clean URLs, sitemap, `hreflang` for en and bn, Open Graph images per page.
- Bilingual content strategy: guides in Bangla for search terms people actually use.

### 15.3 Analytics events

| Event | Fires when |
| --- | --- |
| `view_item` | A product tile or page is viewed |
| `studio_edit` | A visitor changes any studio field |
| `add_to_cart` | Add to cart is clicked |
| `begin_checkout` | Checkout starts |
| `purchase` | Order is placed (include payment method, zone) |
| `whatsapp_click` | Chat button or WhatsApp link is clicked (include page) |
| `language_switch` | Toggle changes (from, to) |
| `demo_interaction` | Card is tapped or tilted in the hero |
| `quote_submit` | Corporate quote form is submitted |
| `faq_open` | An FAQ item is opened (which) |

Respect consent: show a cookie notice where required and load analytics after consent.

---

## 16. Governance and QA

### 16.1 Naming

- Tokens are semantic, not literal: `surface-1`, not `grey-100`; `brand-ink`, not `dark-orange`.
- CSS variables use the token name with `--` (`--surface-1`). Component classes use the `nv-` prefix.
- Section themes use `data-theme="on-white"` or `data-theme="on-black"`.

### 16.2 Versioning and changes

- Semantic versions: major for token renames or ground changes, minor for new patterns, patch for fixes.
- Every change records the reason and the affected pages. Update this document in the same change as the design.
- A new colour, type size or radius must be justified against existing tokens before being added.

### 16.3 New page checklist

1. Grounds alternate; no two adjacent sections share one.
2. One primary action per viewport; orange only as signal.
3. One two-tone headline per section; eyebrow optional.
4. Copy in both languages, same structure; Bangla checked by a native reader.
5. Prices in BDT; delivery and payment shown where relevant.
6. All numbers, names and photos are real.
7. Contrast, focus and keyboard checked; reduced motion tested.
8. Tested at 360px, 768px and 1280px; no horizontal scroll.
9. Images optimised; page within the performance budget.
10. Analytics events attached; metadata and hreflang set.

### 16.4 Do and don't summary

| Do | Don't |
| --- | --- |
| Alternate black and white sections | Add grey or gradient page backgrounds |
| Use orange as a signal | Fill whole sections with orange |
| Show a live card or demo | Describe the product in long paragraphs |
| Use BDT, local payments and couriers | Show USD or generic global shipping text |
| Write short claims with proof | Use hype words or unsourced statistics |
| Give Bangla equal weight | Treat Bangla as a late translation |
| Keep motion small and smooth | Add parallax, loaders or bouncing effects |
| Use real people and names | Use stock handshakes or anonymous quotes |

---

## 17. Appendix A: CSS tokens

Both grounds are defined as theme scopes. Set `data-theme="on-white"` (default) or `data-theme="on-black"` on a section.

```css
/* Colours and shadows: on-white is the default ground */
:root, [data-theme="on-white"] {
  --surface-0: #ffffff;
  --surface-1: #f6f6f3;
  --surface-2: #f1f1ee;
  --ink: #0b0b0c;
  --ink-muted: #66666b;
  --hairline: #e6e6e2;
  --border-strong: #85858b;
  --brand: #f3924d;
  --brand-hover: #e8823a;
  --brand-press: #d9722a;
  --on-brand: #0b0b0c;
  --brand-ink: #a54b0a;
  --brand-tint: #fdebdd;
  --brand-glow: rgba(243,146,77,0.35);
  --focus: #0b0b0c;
  --success: #0a6e8a;
  --danger: #c62828;
  --card-matte: #131315;
  --card-matte-ink: #f2f2f2;
  --card-steel: #c4c6cc;
  --card-steel-ink: #0b0b0c;
  --card-bamboo: #d9b58a;
  --card-bamboo-ink: #1a1208;
  --shadow-sm: 0 1px 2px rgba(11,11,12,0.08);
  --shadow-md: 0 8px 24px rgba(11,11,12,0.10);
  --shadow-lift: 0 24px 56px rgba(11,11,12,0.20);
  --shadow-glow: 0 0 96px rgba(243,146,77,0.35);
}

/* On-black overrides (apply to a section) */
[data-theme="on-black"] {
  --surface-0: #0a0a0b;
  --surface-1: #151517;
  --surface-2: #1d1d20;
  --ink: #ffffff;
  --ink-muted: #a1a1a8;
  --hairline: #2a2a2e;
  --border-strong: #75757c;
  --brand-hover: #ffa564;
  --brand-press: #e8823a;
  --brand-ink: #f3924d;
  --brand-tint: #2a1b10;
  --focus: #ffffff;
  --success: #4fc3e8;
  --danger: #ff6b6b;
  --shadow-sm: 0 1px 2px rgba(0,0,0,0.6);
  --shadow-md: 0 8px 24px rgba(0,0,0,0.55);
  --shadow-lift: 0 24px 64px rgba(0,0,0,0.7);
}

/* Scales, layout and families */
:root {
  --space-1: 4px;
  --space-2: 8px;
  --space-3: 12px;
  --space-4: 16px;
  --space-5: 24px;
  --space-6: 32px;
  --space-7: 48px;
  --space-8: 64px;
  --space-9: 96px;
  --space-10: 128px;
  --radius-xs: 4px;
  --radius-sm: 8px;
  --radius-md: 12px;
  --radius-lg: 20px;
  --radius-xl: 28px;
  --radius-pill: 999px;
  --container-max: 1200px;
  --container-narrow: 760px;
  --gutter: 24px;
  --nav-height: 72px;
  --font-display: "Sora", "Hind Siliguri", system-ui, sans-serif;
  --font-sans: "Instrument Sans", "Hind Siliguri", system-ui, sans-serif;
  --font-mono: "JetBrains Mono", ui-monospace, monospace;
}
```

### Motion variables

```css
:root {
  --ease-out: cubic-bezier(0.22, 1, 0.36, 1);
  --ease-soft: cubic-bezier(0.4, 0, 0.2, 1);
  --dur-1: 120ms;
  --dur-2: 220ms;
  --dur-3: 420ms;
  --dur-4: 720ms;
}

@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
}
```

### Google Fonts (development)

```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Hind+Siliguri:wght@400;500;600;700&family=Instrument+Sans:wght@400;500;600&family=JetBrains+Mono:wght@400;500&family=Sora:wght@500;600;700&display=swap" rel="stylesheet">
```

Self-host WOFF2 subsets for production (see 15.1).

### Tailwind mapping (optional)

```js
// tailwind.config.js (extend)
module.exports = {
  theme: {
    extend: {
      colors: {
        surface: { 0: 'var(--surface-0)', 1: 'var(--surface-1)', 2: 'var(--surface-2)' },
        ink: { DEFAULT: 'var(--ink)', muted: 'var(--ink-muted)' },
        hairline: 'var(--hairline)',
        strong: 'var(--border-strong)',
        brand: { DEFAULT: 'var(--brand)', hover: 'var(--brand-hover)', press: 'var(--brand-press)', ink: 'var(--brand-ink)', tint: 'var(--brand-tint)', on: 'var(--on-brand)' },
        success: 'var(--success)',
        danger: 'var(--danger)'
      },
      fontFamily: {
        display: ['Sora', 'Hind Siliguri', 'system-ui', 'sans-serif'],
        sans: ['Instrument Sans', 'Hind Siliguri', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'ui-monospace', 'monospace']
      },
      borderRadius: { xs: '4px', sm: '8px', md: '12px', lg: '20px', xl: '28px', pill: '999px' },
      spacing: { 1: '4px', 2: '8px', 3: '12px', 4: '16px', 5: '24px', 6: '32px', 7: '48px', 8: '64px', 9: '96px', 10: '128px' },
      maxWidth: { container: '1200px', narrow: '760px' },
      screens: { sm: '640px', md: '860px', lg: '1200px' }
    }
  }
}
```

---

## 18. Appendix B: Open items and placeholders

| Item | Status | Action |
| --- | --- | --- |
| Logo and wordmark | Not supplied; interim wordmark in Sora 700 with orange dot | Supply the real mark, colour variants, minimum size and clear space |
| Prices (৳1,499, ৳5,499, ৳1,999) | Samples | Replace with real BDT pricing; add an entry tier near ৳500 to ৳1,000 |
| Trust claims (delivery 2 to 4 days, warranty, response time) | Placeholders | Publish only terms the business honours |
| Stat figures (12,400+, 540+, 120, 64%) | Samples | Use measured values or remove |
| Reviews | One real quote from the existing site; two samples | Collect named reviews with photos and permission |
| Client logos | Not supplied | Provide logo files and usage permission |
| Bangla copy | Starter strings only | Native copywriter to review and complete |
| Payment marks (bKash, Nagad, Rocket) | Text only | Obtain official brand-kit marks |
| Icons | Hand-set Lucide-style glyphs | Replace with the Lucide package |
| Lakh/crore number grouping | Not implemented in the helper | Add locale-aware formatting before showing large totals |
| Photography | None | Commission real Bangladeshi customer photography |
| Delivery and return policies | Not written | Draft shipping, return and warranty policies |
| Fonts | Loaded from Google Fonts in development | Self-host WOFF2 subsets for production |
