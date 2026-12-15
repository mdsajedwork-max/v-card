## 1. Create the project

- [x] 1.1 Copy `neos-vcard-app` to `C:\Users\md.sajed\Music\device-simulator`, excluding `node_modules`, `build`, `.svelte-kit`, `.git`, `context/`, `openspec/` and `CLAUDE.md`; verify the folder did not exist before and the copy has `src/`, `package.json` and `vite.config.ts`
- [x] 1.2 Rename the package to `device-simulator`, run `git init` and `npm install`; verify the install succeeds

## 2. Split simulator and project

- [x] 2.1 Move the simulator to `src/routes/(sim)/+page.svelte` and the inspector to `src/lib/sim/`; update imports; verify `npm run check` passes
- [x] 2.2 Create `src/lib/sim/sim.css` (`source(none)` and its own `@source`, `--sim-*` tokens, `@theme inline` mapping, chrome utilities, `.sim-btn`) and load it plus Geist from `(sim)/+layout.svelte`; verify `npm run check` passes
- [x] 2.3 Make the root layout bare, add `preview/+layout.svelte` that imports the project's `app.css` (Tailwind import plus `@source not` for the sim folders), set `/preview` to the plain "Preview" text, and remove fonts and the intro script from `app.html`; verify `npm run build` passes and the built `/preview` CSS has no `--sim-` variables

## 3. Neutralise

- [x] 3.1 Replace i18n with an English `src/lib/sim/strings.ts` and update every `t()` call; rename storage keys to `sim` and `sim-code`; verify `npm run check` passes
- [x] 3.2 Remove the type-utility list, chip and Tailwind shortcut; set breakpoints to 640/768/1024/1280/1536 with names base, sm, md, lg, xl, 2xl; verify `npm run check` passes
- [x] 3.3 Replace `app.css?raw` token lookup with runtime `scan(doc)` (`:root`, `:host`, `[data-*]` rules, grouping rules, cross-origin safe), Tailwind-convention utilities, and "no token" only when colour tokens exist; read `--spacing` for Tailwind steps; verify `npm run check` passes and `node src/lib/sim/read.check.ts` passes

## 4. Docs and verify

- [x] 4.1 Write the README (start a project from a copy, what not to edit, how to change presets and breakpoints), a neutral CLAUDE.md, and `openspec/config.yaml` with schema only plus empty `specs/` and `changes/`; verify the files exist
- [x] 4.2 Run `npm run check` and `npm run build` with zero errors, and a case-insensitive search for vcard, "v card", neos, anek and `vc-` (excluding node_modules) that returns nothing; the user checks the UI manually against specs/simulator-starter/spec.md
