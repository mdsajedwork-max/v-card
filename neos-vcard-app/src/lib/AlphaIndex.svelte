<script lang="ts">
	// A to Z (+ #) rail beside the contact list. Click or tap a letter to jump to its section; on touch,
	// drag along the rail to scrub through letters. Letters without contacts are dimmed and do nothing.
	import { t } from '#lib/i18n.svelte.js';

	let { letters, present }: { letters: string[]; present: Set<string> } = $props();

	let last = '';
	const jump = (l: string) => {
		if (!present.has(l) || l === last) return;
		last = l;
		document.getElementById(`letter-${l}`)?.scrollIntoView({ block: 'start' });
	};

	// Touch and pen: capture the pointer and follow the finger across letters. Mouse uses click.
	function down(e: PointerEvent) {
		if (e.pointerType === 'mouse') return;
		(e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
		last = '';
		move(e);
	}
	function move(e: PointerEvent) {
		if (e.pointerType === 'mouse' || !(e.currentTarget as HTMLElement).hasPointerCapture(e.pointerId)) return;
		const l = (document.elementFromPoint(e.clientX, e.clientY) as HTMLElement | null)?.dataset.letter;
		if (l) jump(l);
	}
</script>

<nav
	aria-label={t('jump_letter')}
	onpointerdown={down}
	onpointermove={move}
	class="flex h-full touch-none flex-col select-none"
>
	{#each letters as l (l)}
		{@const on = present.has(l)}
		<button
			type="button"
			data-letter={l}
			aria-disabled={!on}
			tabindex={on ? 0 : -1}
			onclick={() => {
				last = '';
				jump(l);
			}}
			class="grid min-h-3.5 flex-1 place-items-center rounded-sm text-[11px] leading-none font-medium {on
				? 'text-brand-ink hover:bg-brand-tint'
				: 'cursor-default text-ink-subtle opacity-40'}"
		>
			{l}
		</button>
	{/each}
</nav>
