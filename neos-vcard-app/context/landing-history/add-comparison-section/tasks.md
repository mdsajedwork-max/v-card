## 1. Content

- [x] 1.1 Add EN/BN strings (headline parts, column labels, row labels, cell texts, summary, mobile switch labels) to `i18n.svelte.ts`; create `src/lib/data/compare.ts` (ten rows with value kinds); verify `npm run check` passes

## 2. Section 8

- [x] 2.1 Create `Comparison.svelte` (id `compare`, black ground, `vc-frame`): headline, accessible table with the highlighted V Card column (overlay edge and glow), value rendering per kind, summary; static fallback; mount after `AppShowcase` in `+page.svelte`; verify via check/build
- [x] 2.2 Animated mode: pinned stage; headers in and the column edge drawn; all rows visible on arrival; a 2-step orange focus sweep down the rows (row wash, V Card tick glow); headline glow at the end (revised: info no longer hidden behind scroll); 200px hold; scroll-linked and reversible; verify via check
- [x] 2.3 Pointer: row hover highlight; V Card column lift and tilt toward the pointer anywhere in the section (fine pointer, no reduced motion); verify via check
- [x] 2.4 Mobile (< 860px): switch "vs Paper" | "vs Other NFC" and full paired list, not pinned (revised), same row reveal, no horizontal scroll; verify via check

## 3. Verification

- [x] 3.1 Run `npm run check` and `npm run build`; both succeed with 0 errors and 0 warnings
- [ ] 3.2 Hand off to the user for manual testing (1920px, a laptop, 360px; EN/BN; scroll down, stop mid-way, up; reduced motion; mobile switch); record the result before archiving
