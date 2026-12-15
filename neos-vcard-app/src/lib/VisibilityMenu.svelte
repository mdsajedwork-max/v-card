<script module lang="ts">
	// Only one visibility menu open at a time across the page
	let closeOpen: (() => void) | null = null;
</script>

<script lang="ts">
	// Who-can-see control for one profile row: a fixed-width button showing the current choice, opening
	// a menu of Public / Hidden. Choosing applies at once. Arrow keys move, Enter or
	// Space choose, Escape or a tap outside closes, and focus goes back to the button. Design-system menu:
	// card surface, medium radius, float shadow, fades in and rises 6px.
	import { tick } from 'svelte';
	import { HugeiconsIcon } from '@hugeicons/svelte';
	import { ArrowDown01Icon, Globe02Icon, ViewOffSlashIcon } from '@hugeicons/core-free-icons';
	import { t } from '#lib/i18n.svelte.js';
	import { VISIBILITIES, type Visibility } from '#lib/profile.svelte.js';

	let { value, name, onpick }: { value: Visibility; name: string; onpick: (v: Visibility) => void } = $props();

	const icons = { public: Globe02Icon, hidden: ViewOffSlashIcon };
	let open = $state(false);
	let wrap: HTMLDivElement;
	let button: HTMLButtonElement;
	let menu: HTMLDivElement;

	const items = () => [...menu.querySelectorAll<HTMLButtonElement>('[role="menuitemradio"]')];

	const mine = () => close(false);

	async function show() {
		if (closeOpen && closeOpen !== mine) closeOpen();
		closeOpen = mine;
		open = true;
		await tick();
		items()[VISIBILITIES.indexOf(value)]?.focus();
	}
	function close(refocus = true) {
		if (!open) return;
		open = false;
		if (closeOpen === mine) closeOpen = null;
		if (refocus) button.focus();
	}
	function pick(v: Visibility) {
		onpick(v);
		close();
	}
	function onKey(e: KeyboardEvent) {
		const list = items();
		const i = list.indexOf(document.activeElement as HTMLButtonElement);
		if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
			e.preventDefault();
			list[(i + (e.key === 'ArrowDown' ? 1 : list.length - 1)) % list.length].focus();
		} else if (e.key === 'Escape') {
			e.preventDefault();
			close();
		} else if (e.key === 'Tab') {
			close(false);
		}
	}
</script>

<svelte:window onpointerdown={(e) => open && !wrap.contains(e.target as Node) && close(false)} />

<div bind:this={wrap} class="relative shrink-0">
	<button
		bind:this={button}
		type="button"
		aria-haspopup="menu"
		aria-expanded={open}
		aria-label="{t('who_sees').replace('{field}', name)}: {t(`vis_${value}`)}"
		onclick={() => (open ? close() : show())}
		class="caption flex h-7 w-[100px] items-center gap-1 rounded-sm border border-line px-1.5 text-ink-muted transition-colors duration-(--dur-base) ease-(--ease-out) hover:border-line-control hover:text-ink aria-expanded:border-line-control aria-expanded:text-ink"
	>
		<HugeiconsIcon icon={icons[value]} size={14} strokeWidth={1.5} />
		<span class="min-w-0 flex-1 truncate text-left">{t(`vis_${value}`)}</span>
		<span class="chev grid" class:is-open={open}><HugeiconsIcon icon={ArrowDown01Icon} size={14} strokeWidth={1.5} /></span>
	</button>

	<div
		bind:this={menu}
		role="menu"
		tabindex="-1"
		aria-label={t('who_sees').replace('{field}', name)}
		inert={!open}
		onkeydown={onKey}
		class="menu absolute top-full right-0 z-30 mt-1 w-32 rounded-md border border-line bg-surface-card p-1 shadow-float"
		class:is-open={open}
	>
		{#each VISIBILITIES as v (v)}
			<button
				type="button"
				role="menuitemradio"
				aria-checked={value === v}
				tabindex="-1"
				onclick={() => pick(v)}
				class="caption flex h-9 w-full items-center gap-2 rounded-sm px-2 text-left transition-colors duration-(--dur-base) ease-(--ease-out) {value === v
					? 'bg-brand-tint text-brand-ink'
					: 'text-ink hover:bg-surface-sunken focus-visible:bg-surface-sunken'}"
			>
				<HugeiconsIcon icon={icons[v]} size={16} strokeWidth={1.5} />
				{t(`vis_${v}`)}
			</button>
		{/each}
	</div>
</div>

<style>
	.chev {
		transition: transform var(--dur-base) var(--ease-out);
	}
	.chev.is-open {
		transform: rotate(180deg);
	}
	/* Fades in and rises 6px; visibility waits for the fade so closing animates too */
	.menu {
		opacity: 0;
		transform: translateY(6px);
		visibility: hidden;
		transition:
			opacity var(--dur-base) var(--ease-out),
			transform var(--dur-base) var(--ease-out),
			visibility 0s var(--dur-base);
	}
	.menu.is-open {
		opacity: 1;
		transform: none;
		visibility: visible;
		transition-delay: 0s;
	}
</style>
