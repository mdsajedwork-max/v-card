## Why

Me is only a settings page today, but in a social product it should be the user's profile: what people see when they tap their V Card or scan their QR. The user also needs to decide which details each audience can see. Settings belong one step away, behind a gear, not on the profile itself.

## What Changes

- **Me becomes the profile page:**
  - **Cover:** the user's own V Card, full width at card proportions, with the same tilt (PC) and showcase motion (phone) as on Gears.
  - **Profile photo** overlapping the cover's lower edge.
  - **Basic info:** name, occupation, and the bio as a paragraph right under them.
  - **Contact:** phone, WhatsApp, email and address (area and city).
  - **Links:** any number of web and social links (Website, LinkedIn, Facebook, Instagram, X, YouTube, TikTok, GitHub, Behance, Dribbble, Medium, Telegram, Pinterest, Threads, or Other with a label).
  - Every Contact and Links item is a design-system row (icon tile, label over value, hairline), with the visibility control in one aligned right-hand column.
- **Visibility per item** (bio, phone, WhatsApp, email, address, each link): **Public** (anyone who taps the card or scans the QR), **Saved contacts** (only people the user has saved), or **Hidden** (only the user), changed **inline** from a menu on each row. Name, occupation and photo are always public.
- **Preview (stranger's view):** shows only Public items, no audience switch. Top of the profile unchanged; the bio cut to three lines with Read more; then every Public contact item and link as icon-only tiles in a grid (tap to call, chat, email, open a map or open the link/app). The bottom navigation is hidden and a fixed bottom bar holds Edit profile and Close. (Redesigned at review; the earlier preview with an audience switch and labelled rows is replaced.)
- **Edit profile:** a form for name, occupation, bio, phone, email, address and the link list (add, change type and address, remove). Values last for the visit (no backend).
- **Page actions:** Edit profile and Preview are full width on phones and centred side by side from 760px.
- **Settings behind a gear:** a gear icon button in the top bar, left of the Me avatar on every page, opens **Settings** (`/preview/me/settings`) holding the language and theme switches, moved unchanged from Me. The profile page has no label or gear above the cover.
- Decisions recorded: option A from exploration (three-level visibility with Preview and Edit); redesign after review: bio under the name, Contact then Links, dynamic links, inline visibility menus (option A), aligned controls, full-width actions on phone. Address is assumed to be an optional area line plus city.

## Capabilities

### New Capabilities
- `my-profile`: the Me profile page: card cover, photo, basic info, contact details, address, dynamic links, per-item visibility with inline menus, Preview as others see it, Edit profile, page actions, and the gear entry to Settings.

### Modified Capabilities
- `app-navigation`: Me is described as the user's profile; language and theme move to Settings under Me.
- `app-theme`: the theme switch lives on the Settings page.

## Impact

- Depends on archiving the open chain whose specs it edits: `add-app-home` → `add-app-navigation` → `add-qr-page` → `add-card-collection` → `add-card-showcase-motion` → `rework-products-tab` (navigation and theme).
- `src/routes/preview/me/+page.svelte` becomes the profile; new `src/routes/preview/me/settings/+page.svelte` takes the switches.
- New `src/lib/profile.svelte.ts` (profile state, visibility, audience filter) built on `holder` and the owned card from `products.ts`; new `src/lib/ProfileView.svelte` (shared by Me and Preview) and `src/lib/ProfileEditor.svelte`.
- `src/lib/i18n.svelte.ts`: profile, visibility, preview, edit and settings strings (en and bn).
- The Me avatar in the top bar stays active on both `/preview/me` and its Settings page. No new dependencies.
