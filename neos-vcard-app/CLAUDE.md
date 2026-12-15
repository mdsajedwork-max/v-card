# V Card app

SvelteKit app for V Card (Neos VCard, NFC smart business cards, Bangladesh, English and Bangla). What it becomes is not decided yet.

- Read `context/README.md` first, then the files it points to, before planning or designing anything.
- `../neos-vcard` (the landing page) is read-only. Never edit it.
- Plan changes with OpenSpec (`/opsx:explore`, `/opsx:propose`, `/opsx:apply`); project context is in `openspec/config.yaml`.
- Verify with `npm run check` and `npm run build`. The user tests the UI manually; do not start a browser or dev server to verify.

## Simulator (`src/routes/+page.svelte`, `src/lib/inspector/`)

- **Mind map** draws `src/routes/preview/flow.ts` live (node shapes and edge format in `src/lib/inspector/flow.ts`). When a change adds, removes or reroutes a preview page, update `flow.ts` in the same change; pages not in it show as "Unmapped".
- Map buttons open `route?mock=<state>`. A page that lists `mocks` reads the state with `mock()` from `src/routes/preview/mock.ts` inside `onMount`, renders mock data and skips guards.
- Optional project buttons go in `src/routes/preview/sim-tools.ts` (type `ToolFile` in `src/lib/inspector/tools.ts`), not in the simulator code.
- A pasted block starting "UI change notes from the device simulator" lists elements as `file:line:column` plus tag, text and classes. Open that line, confirm the element, apply only the requested change; for `item N of M` the change usually belongs to the loop template. If an element can't be found, say which note.
