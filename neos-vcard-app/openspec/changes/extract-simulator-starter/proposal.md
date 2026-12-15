## Why

The device simulator and design inspector built in this app are useful for any project, and rebuilding them each time wastes days. The user wants a clean, reusable starter: a folder they copy at the start of a new project and build the project inside. It must carry no V Card content, copy or design, so each new project can grow its own design system from a blank page.

## What Changes

- A new standalone SvelteKit project is created at `C:\Users\md.sajed\Music\device-simulator` (a sibling of `V Card`), with its own git repo. Reuse means copying this folder.
- The simulator shell is carried over with today's look and behaviour: the left panel (device dropdown, size, rotate), the toolbar (panel toggle, size and breakpoint readout, zoom, Inspect), the canvas (ruler, centred frame, drag handles), and the inspector (overlay, measurements, panel, Code tabs, copy).
- The simulator's styles move into their own stylesheet, loaded only by the simulator page. The project at `/preview` gets a separate, empty stylesheet, so the two never share tokens, fonts or utilities.
- `/preview` starts as a plain, unstyled text page ("Preview").
- Everything V Card is removed: copy, Bangla strings, `context/`, landing references, OpenSpec history, the type-utility list, `vc-` names and storage keys, the Anek Bangla font, and the project's tokens and fonts.
- The inspector's token matching changes from reading V Card's `app.css` to discovering custom properties in the preview's own stylesheets at runtime. Tailwind code output reads the preview's spacing step instead of assuming 4px.
- Breakpoints become one constant with Tailwind's defaults (640, 768, 1024, 1280, 1536). Device presets are kept.
- The starter gets a short README (how to start a project from it) and a neutral CLAUDE.md and OpenSpec setup.

## Capabilities

### New Capabilities
- `simulator-starter`: the reusable, design-system-neutral starter project: simulator shell and inspector isolated from a blank project at `/preview`.

### Modified Capabilities
<!-- none -->

## Impact

- New folder `C:\Users\md.sajed\Music\device-simulator`, which is created and must not already exist. The existing `unisim` folder is unrelated and not touched.
- The V Card app (`neos-vcard-app`) is unchanged; its simulator keeps working as it is. Only this planning change lives here.
- Dependencies are the same as the V Card app minus nothing (SvelteKit, Tailwind 4, Hugeicons); no new packages.
