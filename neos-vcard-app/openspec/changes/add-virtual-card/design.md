## Context

`NfcCard` draws the real card face (finish, texture, live motion). `ProfileHeader` picks a cover from a passed finish/texture, else the user's first owned card, and renders nothing when there is none, while still pulling the photo row up 44px. `HomeHero` picks the card tied to the active profile, else the first card. Gear lives in `gear.svelte.ts` with ties in `store.ties`. See proposal.md for why.

## Goals / Non-Goals

**Goals:** one rule for "which card shows this profile", one plain component for the virtual card, no layout change between carded and cardless.

**Non-Goals:** choosing a virtual card design, upgrading the virtual look by paying, tags and keychains as faces.

## Decisions

**One rule: `cardFor(profileId)`.** In `gear.svelte.ts`: the first added card gear tied to that profile, else (if that profile is active) the first card gear on Follow active, else none. `HomeHero` and the owner's `ProfileHeader` use it instead of "first owned card". Other people's profiles keep using the finish and texture on their contact; a contact with none shows the virtual card.

**`VirtualCard.svelte` copies `NfcCard`'s box, not its effects.** Same aspect ratio, radius and text positions so it drops into every slot; flat `bg-surface-sunken`, 1.5px dashed `border-line-control`, `Logo` in `text-ink-muted` (no accent), a `caption` "Virtual" tag top right, name and meta in `ink` and `ink-muted`. No props for finish or motion. Alternative: a "virtual" finish inside `NfcCard`; rejected, it would carry the texture and motion code it must not use.

**Prompt lives with the owner's surfaces.** `ProfileHeader` gets nothing new; Home and Me render the Get the real card link under the hero / header when `cardFor(active)` is none. `PersonProfile` and Preview never render it.

**Shipping removed at the root.** `Gear.status` and the `shipping` outcome go from `gear-rules.ts`; `claim` only adds. The sample keychain becomes an added gear. Callers drop their shipping branches; `check-gear.ts` drops its shipping cases and adds `cardFor` cases (pure helper in `gear-rules.ts` taking gear, ties and the active id).

## Risks / Trade-offs

- [A plain card could read as broken rather than basic] → the "Virtual" tag and the Get the real card prompt say it is on purpose.
- [Per-profile rule surprises someone with one card and two profiles] → the prompt on the cardless profile explains it; can switch to per account by changing `cardFor` alone.
- [Removing shipping changes `add-gear-pairing`'s spec] → recorded in the proposal; its spec is updated in the same pass.
