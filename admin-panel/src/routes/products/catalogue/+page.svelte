<script lang="ts">
	// Catalogue: every product grouped by type, each opening the editor; Add product starts a new one.
	// Retired products stay listed, dimmed, with Restore.
	import { HugeiconsIcon } from '@hugeicons/svelte';
	import { ArrowRight01Icon, PlusSignIcon } from '@hugeicons/core-free-icons';
	import { i18n, t } from '#lib/i18n.svelte.js';
	import { TYPES, type Product } from '#lib/products.ts';
	import { catalog, draft, materialOf, nameOf, restore } from '#lib/products.svelte.js';
	import ProductThumb from '#lib/ProductThumb.svelte';
	import ProductPanel from '#lib/ProductPanel.svelte';

	let editing = $state<Product | null>(null);
	let isNew = $state(false);
	const num = $derived(new Intl.NumberFormat(i18n.lang === 'bn' ? 'bn-BD' : 'en-US'));
	const open = (p: Product, fresh = false) => ((isNew = fresh), (editing = p));
</script>

<svelte:head>
	<title>{t('prod_catalogue')} · {t('products')} · {t('app')}</title>
</svelte:head>

<div class="flex flex-col gap-(--section-gap) py-(--page-pad)">
	<div class="flex flex-wrap items-center justify-between gap-4">
		<h1 class="heading-lg text-ink">{t('prod_catalogue')}</h1>
		<button
			type="button"
			onclick={() => open(draft('card'), true)}
			class="label inline-flex h-11 items-center gap-2 rounded-sm bg-brand px-5 text-on-brand transition-[background-color,transform] duration-(--dur-fast) ease-(--ease-out) hover:bg-brand-hover active:scale-[0.98]"
		>
			<HugeiconsIcon icon={PlusSignIcon} size={18} strokeWidth={1.5} />
			{t('add_product')}
		</button>
	</div>

	{#each TYPES as type (type)}
		{@const list = catalog.products.filter((p) => p.type === type)}
		{#if list.length}
			<section class="flex flex-col gap-(--block-gap)">
				<h2 class="heading-sm text-ink">{t(`group_${type}`)}</h2>
				<ul>
					{#each list as p (p.id)}
						<li class="flex items-center gap-5 border-t border-line py-4 first:border-t-0 {p.status === 'retired' ? 'opacity-60' : ''}">
							<button type="button" onclick={() => open(p)} class="group flex min-w-0 flex-1 items-center gap-5 rounded-sm text-left">
								<ProductThumb product={p} class="w-24" />
								<span class="flex min-w-0 flex-1 flex-col gap-1">
									<span class="label flex items-center gap-1 truncate text-ink group-hover:text-brand-ink">
										{nameOf(p)}
										<HugeiconsIcon icon={ArrowRight01Icon} size={14} strokeWidth={1.5} class="opacity-0 transition-[opacity,transform] duration-(--dur-base) ease-(--ease-out) group-hover:translate-x-[3px] group-hover:opacity-100" />
									</span>
									<span class="caption truncate text-ink-muted">{materialOf(p)}{#if p.status === 'retired'} · {t('retired')}{/if}</span>
								</span>
								<span class="label text-ink tabular-nums">৳{num.format(p.price)}</span>
							</button>
							{#if p.status === 'retired'}
								<button type="button" onclick={() => restore(p.id)} class="label h-9 rounded-sm border border-line-control px-3 text-brand-ink hover:bg-brand-tint">{t('restore')}</button>
							{/if}
						</li>
					{/each}
				</ul>
			</section>
		{/if}
	{/each}
</div>

<ProductPanel product={editing} {isNew} onclose={() => (editing = null)} />
