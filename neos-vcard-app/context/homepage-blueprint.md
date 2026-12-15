# Neos VCard: Homepage Blueprint

Section-by-section plan for the homepage: what the visitor sees, which elements each section holds, how it is laid out, and why it is there. Built on the Neos VCard Design System (two grounds, orange signal, Sora and Instrument Sans, English and Bangla).

**Source tags** show where each idea comes from:
**[Stripe]** layout style · **[INTRO]** introcardbd.com · **[Info]** infocardbd.com · **[Swap]** swapkaart.com · **[Neos]** something only Neos has · **[Gap]** something none of the reviewed sites do.

---

## 1. Flow at a glance

| # | Section | Ground | Job it does | Primary action |
| --- | --- | --- | --- | --- |
| 1 | Header | Black | Orient, switch language, reach cart | Get the card |
| 2 | Hero | Black | Make the claim, show the card | Order your card |
| 3 | Trust strip | Black | Remove buying fears early | none |
| 4 | Cards and pricing | White | Pick a material, see the price | Add to cart |
| 5 | How it works | Black | Explain in three steps | none |
| 6 | Live studio | White | Let the visitor try their own card | Order this card |
| 7 | Platform features | Black | Show why Neos is more than a card | Learn more links |
| 8 | Key Ring | White | Second product | Add to cart |
| 9 | Use cases | White soft | "This is for people like me" | Order for [profession] |
| 10 | Paper vs VCard | White | Justify the price | Order your card |
| 11 | Corporate and bulk | Black | Capture team orders | Request a team quote |
| 12 | Social proof | White soft | Prove others trust you | none |
| 13 | FAQ | White | Answer last objections | Chat on WhatsApp |
| 14 | Final call to action | Black | Close | Get your card |
| 15 | Footer | Black | Contact, policies, trust | none |

**Reading order logic:** what is it → can I trust it → which one → how does it work → can I try it → what more do I get → is it for me → is it worth it → who else uses it → any doubts → buy.

**Always on screen:** sticky WhatsApp pill (bottom right), mobile bottom order bar after the hero, cookie notice where required.

---

## 2. Page-wide rules

| Rule | Detail |
| --- | --- |
| Grounds | Black and white sections alternate; never two of the same ground in a row (use the soft band instead) |
| Column | 1200px content column, hairline rails on desktop, removed on mobile |
| Section padding | 96px desktop, 64px mobile |
| Headline block | Eyebrow, two-tone headline, one-line lead, 48px above the content |
| Primary button | One orange primary per viewport |
| Language | Every section ships in English and Bangla with the same structure |
| Currency | ৳ BDT only |
| Reveal | Each section fades up 12px as it enters, children staggered 60ms |
| Mobile first | Design at 360 x 800 first |

---

## 3. Section details

### 3.1 Header

| Item | Spec |
| --- | --- |
| Ground | Black, matching the hero |
| Layout | 72px sticky bar. Wordmark left, five links centre, actions right |
| Elements | Wordmark, links (Cards, Features, CV Builder, Network, Pricing), **EN \| বাংলা** toggle, cart with count, primary "Get the card" |
| Mobile | Wordmark, language toggle, cart, menu icon; primary moves into the menu and the bottom order bar |

**Visitor sees:** a quiet bar that gains a hairline and soft shadow after about 8px of scroll. Nav links draw an orange underline on hover. The cart count bumps when an item is added.

**Notes:** the primary button goes to the shop, never to a login page (the current site sends it to login). The Bangla toggle is a **[Gap]**.

---

### 3.2 Hero

| Item | Spec |
| --- | --- |
| Ground | Black |
| Desktop layout | Two columns: 55% text, 45% card visual. Top padding 128px |
| Mobile layout | Card (max 280px high) above the text; buttons stack full width |

**Elements, in order**
1. Eyebrow: "Smart. Connected."
2. Headline, 72px, two-tone: **One tap shares everything you are.** No app, no friction, just an instant contact.
3. Lead: one sentence on what happens when someone taps.
4. Buttons: "Order your card" (orange) and "See live demo" (outline).
5. Price line: "From ৳___ · Delivery in 2 to 4 days".
6. Payment names in small text: bKash · Nagad · Rocket · Cash on delivery.

**Visitor sees:** a matte card with an orange glow behind it. It tilts toward the pointer and catches a soft glare. Clicking it sends an orange tap ripple. "See live demo" scrolls to the studio or opens a sample profile.

**Why:** shows the product immediately **[Stripe]**; price and payment names answer the first local questions **[Gap]**.

---

### 3.3 Trust strip

| Item | Spec |
| --- | --- |
| Ground | Black, directly under the hero, hairline top |
| Layout | One row of four cells divided by hairlines; two by two on mobile |

**Cells (icon square, title, one line)**
1. Delivery: "Delivery in 2 to 4 days" / Dhaka and nationwide
2. Warranty: "Replacement warranty" / If your card is damaged
3. Support: "WhatsApp support" / Replies within the hour
4. Payment: "Secure payment" / bKash, Nagad, cards, COD

**Visitor sees:** cells fill softly on hover.

**Notes:** publish only terms the business honours. Pattern from **[Swap]**, localised.

---

### 3.4 Cards and pricing

| Item | Spec |
| --- | --- |
| Ground | White |
| Layout | Centred headline block, then three tiles across (extra tiles scroll sideways on mobile) |
| Headline | **Choose your material.** One card, three finishes. |

**Each tile:** tilted card render, product name, one sentence (max 12 words), one badge, ৳ price with "one-time", add-to-cart button.

**Tiers**
- Entry: about ৳500 to ৳1,000, to meet InfoCard's price level **[Info]**
- Matte
- Metal, with the "Best seller" badge and the only orange button in the row
- Eco (bamboo)

**Below the tiles:** link "Buying 10 or more? See team pricing."

**Visitor sees:** the tile lifts 4px on hover, the card straightens, the button turns to "Added" with a check, and the header cart count bumps.

**Notes:** show prices in ৳ only; no struck-through prices you cannot justify.

---

### 3.5 How it works

| Item | Spec |
| --- | --- |
| Ground | Black |
| Layout | Card visual centred at the top, three step cards in a row beneath (stacked on mobile) |

**Steps:** 1 Tap the card · 2 Profile opens · 3 They save you. Each has a number, a 2 to 4 word title and one sentence.

**Visitor sees:** the active step has an orange number and a thin progress line; it advances every 3 seconds, or the visitor clicks a step to jump. Step 1 fires the tap ripple on the card.

**Notes:** add a 15-second looping video or screenshot per step later. **[INTRO]** has a three-step flow but static.

---

### 3.6 Live studio

| Item | Spec |
| --- | --- |
| Ground | White section, dark stage for the preview |
| Layout | One third form (left), two thirds preview (right). On mobile the preview comes first, then the form |

**Form:** name, title, company, material toggle, logo upload, colour, "Try in Bangla" shortcut.

**Preview:** the card and a phone showing the exact profile a tap opens, both updating as the visitor types. Below: live price for the chosen material and one button, "Order this card".

**Visitor sees:** text fades briefly as it changes (about 110ms); the card still tilts; changing material swaps the card finish instantly.

**Why:** local competitors design after payment **[Gap]**; Swapkaart has only a design upload form **[Swap]**; the live preview is the strongest differentiator.

**Rule:** no account needed to use it.

---

### 3.7 Platform features

| Item | Spec |
| --- | --- |
| Ground | Black |
| Layout | Headline block, three bordered cells, then one wide band with a phone screenshot of the selected feature |

**Cells (icon square, title, one sentence, link)**
- Network Feed **[Neos]**: "Your network, always updated."
- Instant CV **[Neos]**: recruiter-ready PDF from the profile
- Tap analytics: who viewed, when, who saved your contact

**Visitor sees:** the icon square turns orange on hover and the arrow slides. Clicking a cell swaps the screenshot beneath.

**Notes:** use real screenshots. Remove placeholder stats until real numbers exist.

---

### 3.8 Key Ring

| Item | Spec |
| --- | --- |
| Ground | White |
| Layout | 50/50 split: product image one side, text the other. Alternate the image side from the previous product section |

**Elements:** eyebrow, headline, three ticks (bags, keys, event badges), price, add-to-cart.

---

### 3.9 Use cases

| Item | Spec |
| --- | --- |
| Ground | White soft band |
| Layout | Pill tabs, then a split panel (text left, card with a sample person right) |

**Tabs:** Doctors · Real estate · Sales teams · Job seekers (add shop owners, students and freelancers as the product grows).

**Each panel:** a specific benefit headline, two ticks, one button, a card showing a Bangladeshi sample name and role.

**Visitor sees:** the orange thumb slides between tabs and the panel fades up 8px.

**Notes:** each tab should also exist as its own landing page for search. **[Gap]**

---

### 3.10 Paper vs VCard

| Item | Spec |
| --- | --- |
| Ground | White |
| Layout | Centred narrow table, three columns (Feature, Paper cards, Neos VCard) |

**Rows:** Cost (recurring per batch vs one-time) · Updating (reprint vs instant) · Content (text only vs social links, CV, files, feed) · Lifespan.

**Extra line below:** "1,000 printed cards cost ৳___. One Neos card costs ৳___." using real figures. Then "Order your card".

**Notes:** the Neos column has an orange header and a soft orange tint. Drop the unsourced "10k trees" claim. **[Neos]**

---

### 3.11 Corporate and bulk

| Item | Spec |
| --- | --- |
| Ground | Black |
| Layout | Split: left headline, three ticks and button; right team dashboard screenshot over a small price table |

**Ticks:** one brand across the team · admin dashboard · team analytics.
**Table:** 1, 5, 10, 50+ cards.
**Button:** "Request a team quote", opening a short form (name, company, phone, quantity).

**Notes:** mention VAT or invoice support if offered. **[INTRO]** and **[Swap]** have corporate pages, but not on the homepage.

---

### 3.12 Social proof

| Item | Spec |
| --- | --- |
| Ground | White soft band |
| Layout | Logo marquee on top; three review cards below; optional wide video review |

**Review card:** stars, one or two sentence quote, photo, name, role or city.

**Visitor sees:** logos drift slowly and pause on hover; cards lift 3px on hover.

**Notes:** use named reviews with photos and include at least one in Bangla. InfoCard's anonymous screenshots weaken trust.

---

### 3.13 FAQ

| Item | Spec |
| --- | --- |
| Ground | White |
| Layout | Two columns: left headline and "Still unsure? Chat on WhatsApp"; right the accordion. Narrow single column on mobile |

**Questions:** delivery time · payment methods · NFC vs QR · phone compatibility · lost card · changing details · any monthly fee.

**Visitor sees:** one answer opens at a time with a smooth height animation and a turning chevron.

**Notes:** state clearly that the QR code works on every phone. **[Info]**

---

### 3.14 Final call to action

| Item | Spec |
| --- | --- |
| Ground | Black |
| Layout | Centred, with a small card render and a faint orange glow |

**Elements:** one two-tone headline, "Get your card" (orange), "Chat on WhatsApp" (outline).

---

### 3.15 Footer

| Item | Spec |
| --- | --- |
| Ground | Black |
| Layout | Four link columns plus a contact block; stacked on mobile |

**Elements:** wordmark and one-line description; links (Cards, Features, Corporate, Help centre, Track order, Affiliate); phone, WhatsApp, email, registered address; social links; policy links (Privacy, Terms, Returns, Shipping); payment method names; trade licence number if available.

**Notes:** a real address and hotline are the strongest local trust signal. **[INTRO]**

---

## 4. Wireframes (desktop)

```
HEADER   [Neos VCard]  Cards Features CV Network Pricing    [EN|বাংলা] [cart] [Get the card]

HERO     eyebrow                                  ┌───────────────┐
(black)  ONE TAP SHARES EVERYTHING YOU ARE.       │   glowing     │
         lead sentence                            │   NFC card    │
         [Order your card] [See live demo]        └───────────────┘
         From ৳___ · Delivery 2–4 days

TRUST    [Delivery] │ [Warranty] │ [WhatsApp support] │ [Secure payment]

CARDS    CHOOSE YOUR MATERIAL.
(white)  ┌─────────┐ ┌─────────┐ ┌─────────┐
         │ Matte   │ │ Metal ★ │ │ Eco     │
         │ ৳___    │ │ ৳___    │ │ ৳___    │
         │ [Add]   │ │ [Add]   │ │ [Add]   │
         └─────────┘ └─────────┘ └─────────┘

HOW      [ card ]
(black)  ① Tap the card │ ② Profile opens │ ③ They save you

STUDIO   ┌ form ───────┐ ┌ live card + phone profile ──────┐
(white)  │ name        │ │                                 │
         │ title       │ │   updates as you type           │
         │ material    │ │   ৳___   [Order this card]      │
         └─────────────┘ └─────────────────────────────────┘

FEATURES [Network Feed] │ [Instant CV] │ [Tap analytics]
(black)  ┌─────────── phone screenshot of selected feature ──────────┐

KEY RING [image]  |  headline · 3 ticks · ৳___ · [Add]
USE CASES (Doctors | Real estate | Sales | Job seekers)  ▸ split panel
PAPER vs VCARD   table + local cost line
CORPORATE        headline · ticks · [Quote]   |   dashboard + bulk table
PROOF            logo marquee ▸ 3 reviews
FAQ              headline + WhatsApp   |   accordion
FINAL CTA        headline · [Get your card] [Chat on WhatsApp]
FOOTER           columns · contact · policies · payment names
```

---

## 5. What the visitor feels on the way down

Black hero with the glowing card, white pricing, black explanation, white try-it studio, then alternating proof sections until the black close. Information is easy to read on white; the showpiece moments sit on black. Each section has one idea, one headline and at most one primary action.

---

## 6. Content and assets needed per section

| Section | Needs from the business |
| --- | --- |
| Hero | Real price floor, delivery promise, accepted payment methods |
| Trust strip | Warranty and support terms the business honours |
| Cards and pricing | Product photos or renders, final BDT prices, entry-tier product |
| How it works | Short screen recording of a real tap |
| Live studio | Logo upload handling, colour options, price per material |
| Platform features | Real screenshots of feed, CV and analytics |
| Key Ring | Product photo, price |
| Use cases | Permission-based photos, sample names and roles |
| Paper vs VCard | Local printing cost comparison |
| Corporate | Bulk price table, dashboard screenshot, quote form fields |
| Social proof | Client logo files and permission; named reviews with photos |
| FAQ | Real answers on delivery, payment, compatibility, fees |
| Footer | Address, hotline, WhatsApp number, trade licence, policy pages |

---

## 7. Build priority

| Phase | Sections | Outcome |
| --- | --- | --- |
| 1 | Header, hero, trust strip, cards and pricing, FAQ, footer, WhatsApp pill | A complete, sellable page |
| 2 | Live studio, how it works, platform features, Paper vs VCard | Differentiation and conversion lift |
| 3 | Use cases, corporate, social proof, Key Ring, final CTA | Authority and growth |

---

## 8. Success checks

- A new visitor can say what the product is within 5 seconds of landing.
- Price, delivery and payment methods are visible without scrolling past the trust strip.
- The studio works with no account and updates in real time.
- Every claim has a proof beside it: a number, a name, a demo or a policy link.
- The page works at 360px wide, in both languages, with reduced motion on.
- Only one primary orange button is visible per viewport.
