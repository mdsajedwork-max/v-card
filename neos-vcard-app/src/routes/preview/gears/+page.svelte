<script lang="ts">
	// Gears: My gears (what the user holds, Add a gear (its own page), what each shows, Unlink) and Shop
	// (the animated hero, then My orders and Cart buttons above the filter chips; Details and Order open the product's own page).
	import { onMount } from 'svelte';
	import { HugeiconsIcon } from '@hugeicons/svelte';
	import { ArrowDown01Icon, DeliveryTruck01Icon, MoreHorizontalIcon, PlusSignIcon, ShoppingCart01Icon } from '@hugeicons/core-free-icons';
	import { nameOf } from '#lib/GearAdd.svelte';
	import ShopHero from '#lib/ShopHero.svelte';
	import { ui } from '#lib/ui.svelte.js';
	import VirtualCard from '#lib/VirtualCard.svelte';
	import ProductArt from '#lib/ProductArt.svelte';
	import Ready from '#lib/Ready.svelte';
	import Skeleton from '#lib/Skeleton.svelte';
	import { i18n, t } from '#lib/i18n.svelte.js';
	import { cartCount, taka } from '#lib/cart.svelte.js';
	import { isOwned, owned, pairing, unlinkGear } from '#lib/gear.svelte.js';
	import { byId, catalogue, orderUrl, priceOf, types, type Product, type ProductType } from '#lib/products.js';
	import { active, sharedBy, store, tie } from '#lib/profile.svelte.js';

	// [name, detail]: cards by design and material, other types by type and colour
	const label = nameOf;

	// Unlink asks first, in a small sheet
	let unlinkSheet = $state<HTMLDialogElement>();
	let unlinking = $state('');
	// The three-dot menu under each gear's date: one popover, placed under the button that opened it
	let gearMenu = $state<HTMLDivElement>();
	let menuFor = $state('');
	let menuBtn: HTMLElement | null = null;
	// After a new profile was cancelled during set-up, say the gear is on the default profile (once)
	let defaulted = $state(false);
	onMount(() => {
		if (new URLSearchParams(location.search).get('tab') === 'shop') tab = 'shop'; // Get the real card
		defaulted = pairing.defaulted;
		pairing.defaulted = false;
	});

	const since = (iso: string) =>
		t('card_since').replace(
			'{date}',
			new Date(iso).toLocaleDateString(i18n.lang === 'bn' ? 'bn-BD' : 'en-GB', { day: 'numeric', month: 'short', year: 'numeric' })
		);

	// Two tabs, same segmented control as the feed; the tab names the view, so no visible headings
	type Tab = 'mine' | 'shop';
	let tab = $state<Tab>('mine');
	$effect(() => {
		ui.shop = tab === 'shop';
		return () => (ui.shop = false);
	});
	const tabs = $derived<[Tab, string][]>([
		['mine', t('my_gears')],
		['shop', t('shop')]
	]);

	let filter = $state<'all' | ProductType>('all');
	const shown = $derived(filter === 'all' ? catalogue : catalogue.filter((p) => p.type === filter));
	const chips = $derived<['all' | ProductType, string][]>([['all', t('filter_all')], ...types.map((k) => [k, t(`types_${k}`)] as [ProductType, string])]);

	// Owned and Coming soon: plain disabled buttons, button height, solid and readable (no fade)
	const off = 'vc-btn cursor-default border border-line bg-surface-sunken text-ink-muted';
</script>

<!-- Gear art fills a card-shaped box; its skeleton holds the same box until the art is ready -->
{#snippet artSkeleton()}<Skeleton ratio="1.586" />{/snippet}

<!-- Order (the product's page), or why it can't be ordered -->
{#snippet orderButton(p: Product, name: string, cls: string)}
	{#if isOwned(p)}
		<button type="button" disabled class="{off} {cls}">{t('card_yours')}</button>
	{:else if orderUrl(p)}
		<a href="/preview/shop/{p.id}" aria-label="{t('card_order')}: {name}" class="vc-btn vc-btn--primary {cls}">{t('order')}</a>
	{:else}
		<button type="button" disabled class="{off} {cls}">{t('coming_soon')}</button>
	{/if}
{/snippet}

<!-- Off-white page with white cards, like Feed; one centred column like Feed and Me -->
<div class="bg-ground-alt">
<section class="vc-frame flex min-h-[calc(100dvh-var(--layout-nav-h)-var(--bottom-nav-h))] flex-col items-center py-10 max-nav:pt-0">
	<div class="flex w-full max-w-[720px] flex-col gap-6">
	<h1 class="sr-only">{t('nav_gears')}</h1>
	<fieldset>
		<legend class="sr-only">{t('nav_gears')}</legend>
		<div class="flex gap-0.5 rounded-sm border border-line bg-surface-card p-0.5 max-nav:-mx-(--layout-gutter) max-nav:rounded-none max-nav:border-x-0 max-nav:border-t-0">
			{#each tabs as [k, tabLabel] (k)}
				<label
					class="label flex h-10 flex-1 cursor-pointer items-center justify-center rounded-sm px-3 text-ink-muted transition-colors duration-(--dur-base) ease-(--ease-out) hover:text-ink has-[:checked]:bg-brand-tint has-[:checked]:text-brand-ink has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-(--focus-ring)"
				>
					<input type="radio" class="sr-only" name="gears-tab" value={k} checked={tab === k} onchange={() => (tab = k)} />
					{tabLabel}
				</label>
			{/each}
		</div>
	</fieldset>

	{#if tab === 'mine'}
		<div class="flex flex-col gap-4">
			<a href="/preview/gears/add" class="vc-btn vc-btn--secondary w-full bg-surface-card nav:w-fit">
				<HugeiconsIcon icon={PlusSignIcon} size={20} strokeWidth={1.5} />
				{t('gear_add')}
			</a>
			{#if defaulted}<p role="status" class="body-sm rounded-sm bg-surface-sunken px-3 py-2.5 text-ink">{t('gear_defaulted')}</p>{/if}
			{#if !owned.length}
				<!-- No gear: the active profile's virtual card, and how to get a real one -->
				<div class="flex flex-col gap-4 bg-surface-card p-5 max-nav:-mx-(--layout-gutter) nav:rounded-md nav:flex-row nav:items-center nav:gap-8">
					<div class="w-full nav:max-w-[400px]"><VirtualCard name={active().name} meta={active().occupation} /></div>
					<div class="flex flex-col gap-3">
						<p class="body-lg text-ink-muted">{t('no_gear')}</p>
						<button type="button" onclick={() => (tab = 'shop')} class="vc-btn vc-btn--primary w-full nav:w-fit">{t('get_real_card')}</button>
					</div>
				</div>
			{/if}
			{#each owned as o (o.id)}
				{@const p = byId(o.product)}
				{@const [name, detail] = label(p)}
				<!-- Each gear on a white card -->
				<div class="flex flex-col gap-5 bg-surface-card p-5 max-nav:-mx-(--layout-gutter) nav:rounded-md nav:flex-row nav:items-center nav:gap-8">
					<div class="w-full nav:max-w-[400px]">
						<Ready skeleton={artSkeleton}><ProductArt product={p} live={p.type === 'card'} who={sharedBy(o.id)} /></Ready>
					</div>
					<div class="flex w-full flex-col gap-3 nav:flex-1">
						<!-- Name and material on the left; when it was added on the right -->
						<div class="flex items-start justify-between gap-3">
							<div class="flex min-w-0 flex-col">
								<p class="heading-sm">{name}</p>
								<p class="body-sm text-ink-muted">{detail}</p>
							</div>
							<!-- Date, and under it a quiet menu (Unlink gear lives here, not in the open) -->
							<div class="flex shrink-0 flex-col items-end">
								<p class="caption text-ink-muted">{since(o.since)}</p>
								<button
									type="button"
									popovertarget="gear-menu"
									aria-label="{t('more_options')}: {name}"
									onclick={(e) => {
										menuFor = o.id;
										menuBtn = e.currentTarget;
									}}
									class="-mr-2 -mb-2 grid size-9 place-items-center rounded-sm text-ink-muted transition-colors duration-(--dur-base) ease-(--ease-out) hover:text-ink"
								>
									<HugeiconsIcon icon={MoreHorizontalIcon} size={20} strokeWidth={1.5} />
								</button>
							</div>
						</div>
						<!-- Which profile a tap on this gear opens: the active one, or always one profile -->
						<!-- One compact row: label left, a quiet select right with the app's own chevron -->
						<label class="flex w-full items-center justify-between gap-3 border-t border-line pt-3">
							<span class="caption shrink-0 text-ink-muted">{t('gear_shows')}</span>
							<span class="relative min-w-0 flex-1 nav:max-w-[240px]">
								<select
									value={store.ties[o.id] ?? 'active'}
									onchange={(e) => tie(o.id, e.currentTarget.value)}
									class="label h-10 w-full cursor-pointer appearance-none truncate rounded-sm bg-surface-sunken pr-9 pl-3 text-ink transition-colors duration-(--dur-base) ease-(--ease-out) hover:bg-line focus:ring-4 focus:ring-brand-tint-strong focus:outline-none"
								>
									<option value="active">{t('follow_active')}</option>
									{#each store.profiles as pr (pr.id)}<option value={pr.id}>{pr.label}</option>{/each}
								</select>
								<span aria-hidden="true" class="pointer-events-none absolute inset-y-0 right-2.5 grid place-items-center text-ink-muted">
									<HugeiconsIcon icon={ArrowDown01Icon} size={16} strokeWidth={1.5} />
								</span>
							</span>
						</label>
					</div>
				</div>
			{/each}
		</div>
	{:else}
		<div class="flex flex-col gap-4">
			<ShopHero />
			<!-- From 760px My orders and the cart as two labelled buttons (phones have them in the top bar), then the filters on one line (it scrolls sideways on narrow phones) -->
			<div class="flex justify-end gap-2 max-nav:hidden">
				<a href="/preview/orders" class="vc-btn vc-btn--secondary bg-surface-card">
					<HugeiconsIcon icon={DeliveryTruck01Icon} size={20} strokeWidth={1.5} />
					{t('ord_title')}
				</a>
				<a href="/preview/cart" class="vc-btn vc-btn--secondary bg-surface-card">
					<HugeiconsIcon icon={ShoppingCart01Icon} size={20} strokeWidth={1.5} />
					{t('cart')}
					{#if cartCount()}<span class="caption grid h-5 min-w-5 place-items-center rounded-full bg-brand px-1.5 text-on-brand tabular-nums">{cartCount().toLocaleString(i18n.lang === 'bn' ? 'bn-BD' : 'en')}</span>{/if}
				</a>
			</div>
			<fieldset class="max-nav:-mx-(--layout-gutter)">
				<legend class="sr-only">{t('shop')}</legend>
				<div class="flex gap-2 overflow-x-auto max-nav:px-(--layout-gutter) [scrollbar-width:none]">
					{#each chips as [k, chipLabel] (k)}
						<label
							class="caption inline-flex h-8 shrink-0 cursor-pointer items-center rounded-sm border border-line bg-surface-card px-3 text-ink-muted transition-colors duration-(--dur-base) ease-(--ease-out) hover:text-ink has-[:checked]:border-transparent has-[:checked]:bg-brand-tint has-[:checked]:text-brand-ink has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-[-2px] has-[:focus-visible]:outline-(--focus-ring)"
						>
							<input type="radio" class="sr-only" name="shop-filter" value={k} checked={filter === k} onchange={() => (filter = k)} />
							{chipLabel}
						</label>
					{/each}
				</div>
			</fieldset>
			<ul class="grid grid-cols-1 gap-4 sm:grid-cols-3">
				{#each shown as p (p.id)}
					{@const [name, detail] = label(p)}
					<li class="flex min-w-0 flex-col gap-3 bg-surface-card p-3 max-sm:-mx-(--layout-gutter) max-sm:px-(--layout-gutter) sm:rounded-md">
						<Ready skeleton={artSkeleton}><ProductArt product={p} /></Ready>
						<!-- Name and price on the left, Details and Order on the right (they wrap under on narrow tiles) -->
						<div class="flex flex-wrap items-center justify-between gap-x-3 gap-y-2">
							<div class="flex min-w-0 flex-col gap-0.5">
								<p class="label text-ink">{name}</p>
								<p class="body-sm text-ink-muted">{detail} · {taka(priceOf(p))}</p>
							</div>
							<div class="flex items-center gap-2">
								<a href="/preview/shop/{p.id}" aria-label="{t('details')}: {name}" class="vc-btn vc-btn--secondary">{t('details')}</a>
								{@render orderButton(p, name, '')}
							</div>
						</div>
					</li>
				{/each}
			</ul>
		</div>
	{/if}
	</div>
</section>
</div>

<!-- Native popover: Escape and a tap outside close it -->
<div
	bind:this={gearMenu}
	id="gear-menu"
	popover
	onbeforetoggle={(e) => {
		const r = menuBtn?.getBoundingClientRect();
		if (e.newState === 'open' && r && gearMenu) Object.assign(gearMenu.style, { top: `${r.bottom + 4}px`, right: `${innerWidth - r.right}px` });
	}}
	class="inset-auto m-0 w-48 rounded-md border border-line bg-surface-card p-1 text-ink shadow-float"
>
	<button
		type="button"
		onclick={() => {
			gearMenu?.hidePopover();
			unlinking = menuFor;
			unlinkSheet?.showModal();
		}}
		class="caption flex h-9 w-full items-center rounded-sm px-2 text-left text-critical transition-colors duration-(--dur-base) ease-(--ease-out) hover:bg-surface-sunken focus-visible:bg-surface-sunken"
	>
		{t('gear_unlink')}
	</button>
</div>

<dialog
	bind:this={unlinkSheet}
	aria-labelledby="unlink-title"
	class="m-0 mt-auto w-full max-w-none rounded-t-lg border-t border-line bg-surface-card p-0 text-ink shadow-float backdrop:bg-ink/40 nav:m-auto nav:max-w-[440px] nav:rounded-lg nav:border"
>
	<div class="flex flex-col gap-4 p-5 pb-[calc(20px+env(safe-area-inset-bottom))]">
		<h2 id="unlink-title" class="heading-sm">{t('gear_unlink_q')}</h2>
		<p class="body-sm text-ink-muted">{t('gear_unlink_body')}</p>
		<div class="grid grid-cols-2 gap-2">
			<button type="button" onclick={() => unlinkSheet?.close()} class="vc-btn vc-btn--secondary w-full">{t('cancel')}</button>
			<button
				type="button"
				onclick={() => {
					unlinkGear(unlinking);
					unlinkSheet?.close();
				}}
				class="vc-btn w-full bg-critical text-ground hover:opacity-90">{t('unlink')}</button
			>
		</div>
	</div>
</dialog>
