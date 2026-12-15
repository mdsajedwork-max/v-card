## 1. Card motion

- [x] 1.1 Add the `live` prop to `src/lib/NfcCard.svelte` and port the landing tilt (pointer handlers, `--rx` / `--ry` / `--gx` / `--gy`, glare following the pointer), active only from 760px with a fine hovering pointer and without reduced motion; verify `npm run check` passes
- [x] 1.2 Add the showcase loop for `live` cards under 760px: sway keyframes and the sheen layer, 6s seamless, off under `html.reduced`; verify `npm run check` passes
- [x] 1.3 Pause the loop off screen with an `IntersectionObserver` and hold it after a tap; verify `npm run check` passes

## 2. Card tab

- [x] 2.1 Pass `live` to the My cards card in `src/routes/preview/card/+page.svelte` only; verify `npm run check` and `npm run build` pass
- [ ] 2.2 Hand off to the user for a manual check in the simulator: tilt and glare at 1440 wide, showcase loop at 393 wide, pause when scrolled away, tap holds it, collection cards stay still, reduced motion shows a flat card
