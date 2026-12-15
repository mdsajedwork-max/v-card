<script lang="ts">
	// One reported profile or post in a side panel (native <dialog>, slides in from the right): what was
	// reported, every report (reporters are not named), the history, and the actions it allows, each
	// confirmed first.
	import { HugeiconsIcon } from '@hugeicons/svelte';
	import { Cancel01Icon } from '@hugeicons/core-free-icons';
	import { i18n, t, type Key } from '#lib/i18n.svelte.js';
	import { PEOPLE } from '#lib/feed.ts';
	import { actionsFor, type Action, type Item } from '#lib/moderation.ts';
	import { act } from '#lib/feedadmin.svelte.js';

	let { item, typeName, onclose }: { item: Item | null; typeName: (id: string) => string; onclose: () => void } = $props();

	let panel = $state<HTMLDialogElement>();
	let ask = $state<HTMLDialogElement>();
	let action = $state<Action>('dismiss');

	$effect(() => {
		if (!panel) return;
		if (item && !panel.open) panel.showModal();
		else if (!item && panel.open) panel.close();
	});

	const loc = $derived(i18n.lang === 'bn' ? 'bn-BD' : 'en-US');
	const num = $derived(new Intl.NumberFormat(loc));
	const when = $derived(new Intl.DateTimeFormat(loc, { month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' }));
	const histText = (h: Item['history'][number]) => t(`hist_${h.kind}`);

	function open(a: Action) {
		action = a;
		ask?.showModal();
	}
	function confirm() {
		if (item) act(item, action);
		ask?.close();
	}
</script>

<!-- svelte-ignore a11y_click_events_have_key_events, a11y_no_noninteractive_element_interactions -->
<dialog
	bind:this={panel}
	aria-labelledby="report-title"
	{onclose}
	onclick={(e) => e.target === panel && panel?.close()}
	class="fixed inset-y-0 right-0 left-auto m-0 h-dvh max-h-none w-[460px] max-w-full translate-x-full border-l border-line bg-ground p-0 text-ink transition-transform duration-(--dur-slow) ease-(--ease-out) backdrop:bg-art-matte/40 open:flex open:translate-x-0 open:flex-col starting:open:translate-x-full"
>
	{#if item}
		{@const who = PEOPLE[item.person]}
		<header class="flex h-(--layout-nav-h) shrink-0 items-center justify-between gap-3 border-b border-line px-6">
			<div class="flex min-w-0 flex-col">
				<h2 id="report-title" class="heading-sm truncate text-ink">{who[0]}</h2>
				<span class="caption text-ink-muted">{t(`kind_${item.kind}`)} · {t(`is_${item.status}`)}</span>
			</div>
			<button type="button" onclick={() => panel?.close()} aria-label={t('close')} class="grid size-10 place-items-center rounded-sm text-ink-muted hover:bg-surface-sunken hover:text-ink">
				<HugeiconsIcon icon={Cancel01Icon} size={20} strokeWidth={1.5} />
			</button>
		</header>

		<div class="flex min-h-0 flex-1 flex-col gap-8 overflow-y-auto px-6 py-6">
			<!-- What was reported -->
			<section class="flex flex-col gap-2 rounded-md border border-line p-4">
				<span class="label text-ink">{who[0]} <span class="font-normal text-ink-muted">· {who[1]} · {who[2]}</span></span>
				{#if item.post}
					<span class="caption w-fit rounded-sm bg-surface-sunken px-1.5 text-ink-muted">{typeName(item.post.type)}</span>
					<p class="body-sm text-ink">{item.post.text}</p>
					<span class="caption text-ink-subtle tabular-nums">{when.format(item.post.at)}</span>
				{/if}
			</section>

			<section class="flex flex-col gap-3">
				<h3 class="caption text-ink-muted">{t('n_reports').replace('{n}', num.format(item.reports.length))} · {t('anon_note')}</h3>
				<ul class="flex flex-col">
					{#each item.reports as r, i (i)}
						<li class="flex flex-col gap-0.5 border-b border-line py-3">
							<span class="flex items-baseline justify-between gap-3">
								<span class="label text-ink">{t(`rp_${r.reason}` as Key)}</span>
								<span class="caption text-ink-subtle tabular-nums">{when.format(r.at)}</span>
							</span>
							{#if r.details}<span class="body-sm text-ink-muted">{r.details}</span>{/if}
						</li>
					{/each}
				</ul>
			</section>

			<section class="flex flex-col gap-3">
				<h3 class="caption text-ink-muted">{t('history')}</h3>
				<ol class="flex flex-col gap-2">
					{#each [...item.history].reverse() as h, i (i)}
						<li class="flex items-baseline justify-between gap-3">
							<span class="label text-ink">{histText(h)}</span>
							<span class="caption text-ink-subtle tabular-nums">{when.format(h.at)}</span>
						</li>
					{/each}
				</ol>
			</section>
		</div>

		{#if actionsFor(item).length}
			<footer class="flex shrink-0 flex-wrap items-center gap-2 border-t border-line px-6 py-4">
				{#each actionsFor(item) as a (a)}
					<button
						type="button"
						onclick={() => open(a)}
						class="label h-10 rounded-sm px-3 transition-[background-color,transform] duration-(--dur-fast) ease-(--ease-out) active:scale-[0.98] {a === 'hide' ? 'bg-brand text-on-brand hover:bg-brand-hover' : 'border border-line-control text-ink hover:bg-surface-sunken'}"
					>
						{t(`act_${a}`)}
					</button>
				{/each}
			</footer>
		{/if}

		<dialog bind:this={ask} aria-labelledby="act-title" class="m-auto w-[360px] max-w-[calc(100vw-2rem)] rounded-md border border-line bg-ground p-6 text-ink backdrop:bg-art-matte/40">
			<h3 id="act-title" class="heading-sm text-ink">{t(`act_${action}`)}?</h3>
			<div class="mt-6 flex justify-end gap-3">
				<button type="button" onclick={() => ask?.close()} class="label h-10 rounded-sm px-4 text-ink-muted hover:bg-surface-sunken hover:text-ink">{t('go_back')}</button>
				<button type="button" onclick={confirm} class="label h-10 rounded-sm bg-brand px-4 text-on-brand hover:bg-brand-hover">{t('confirm')}</button>
			</div>
		</dialog>
	{/if}
</dialog>
