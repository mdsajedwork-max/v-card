<script lang="ts">
	// Checkout, from the cart's Place order: where to deliver (name, mobile number, then the address one
	// step at a time: division, district, upazila, area, and the house and road; delivery costs the Dhaka
	// rate when the district is Dhaka), how to pay (Cash on delivery by default, or SSLCommerz as a demo gateway) and a
	// receipt-style summary (each item, subtotal, delivery, cash on delivery fee, total). Problems show
	// beside their field and focus goes to the first. Cash on delivery places the order at once; a gateway
	// first opens its demo payment sheet. Then the order is confirmed with its number and the cart empties.
	// ponytail: demo gateways only, nothing is charged; replace with the real SSLCommerz API.
	import { onMount } from 'svelte';
	import { HugeiconsIcon } from '@hugeicons/svelte';
	import { ArrowLeft01Icon, Tick02Icon } from '@hugeicons/core-free-icons';
	import { nameOf } from '#lib/GearAdd.svelte';
	import { cart, DELIVERY, subtotal, taka } from '#lib/cart.svelte.js';
	import { i18n, t } from '#lib/i18n.svelte.js';
	import { byId, priceOf } from '#lib/products.js';
	import { addOrder, type Pay as OrderPay } from '#lib/orders.svelte.js';
	import { profile } from '#lib/profile.svelte.js';

	type Pay = OrderPay;
	const PAYS: Pay[] = ['cod', 'ssl'];
	type Line = { name: string; detail: string; qty: number; amount: number };

	let name = $state(profile.name);
	let phone = $state(profile.phone);
	// Every division, district, upazila and union in Bangladesh, as [English, Bangla, children], loaded
	// when the page opens (from the open nuhil/bangladesh-geocode lists)
	type Place = [string, string, Place[]?];
	let places = $state<Place[]>([]);
	onMount(async () => {
		places = (await import('#lib/bd-places.json')).default as Place[];
	});
	// Each step holds the English name; choosing one clears the steps after it
	let division = $state('');
	let district = $state('');
	let upazila = $state('');
	let union = $state('');
	let address = $state(profile.address.area);
	const kids = (list: Place[] | undefined, name: string) => list?.find((p) => p[0] === name)?.[2] ?? [];
	const districts = $derived(kids(places, division));
	const upazilas = $derived(kids(districts, district));
	const unions = $derived(kids(upazilas, upazila));
	const placeName = (p: Place) => (i18n.lang === 'bn' ? p[1] : p[0]);
	const area = $derived<'dhaka' | 'outside'>(district === 'Dhaka' ? 'dhaka' : 'outside');
	let pay = $state<Pay>('cod');
	let errors = $state<Record<string, string>>({});
	let form = $state<HTMLFormElement>();
	let gateway = $state<HTMLDialogElement>();
	// The placed order, kept as it was so the receipt still shows after the cart empties
	let placed = $state<{ no: string; lines: Line[]; sub: number; delivery: number; total: number; pay: Pay; phone: string } | null>(null);

	const lines = $derived<Line[]>(
		cart.items.map((i) => {
			const p = byId(i.id);
			const [n, d] = nameOf(p);
			return { name: n, detail: d, qty: i.qty, amount: priceOf(p) * i.qty };
		})
	);
	const delivery = $derived(DELIVERY[area]);
	const total = $derived(subtotal() + delivery);
	const num = (n: number) => n.toLocaleString(i18n.lang === 'bn' ? 'bn-BD' : 'en');
	const method = (p: Pay) => t(`co_${p}`);
	// BD mobile: 01 then 3-9 then 8 digits, after removing spaces, dashes and a leading +88
	const mobile = (v: string) => /^01[3-9]\d{8}$/.test(v.replace(/[\s-]/g, '').replace(/^\+?88/, ''));

	function submit(ev: SubmitEvent) {
		ev.preventDefault();
		const e: Record<string, string> = {};
		if (!name.trim()) e.name = t('reg_name_needed');
		if (!mobile(phone)) e.phone = t('co_phone_needed');
		if (!division) e.division = t('co_division_needed');
		else if (!district) e.district = t('co_district_needed');
		else if (!upazila) e.upazila = t('co_upazila_needed');
		else if (unions.length && !union) e.union = t('co_union_needed');
		if (!address.trim()) e.address = t('co_address_needed');
		errors = e;
		const first = Object.keys(e)[0];
		if (first) return form?.querySelector<HTMLElement>(`#co-${first}`)?.focus();
		if (pay === 'cod') place();
		else gateway?.showModal();
	}

	function place() {
		gateway?.close();
		placed = { no: `VC-${Date.now().toString().slice(-6)}`, lines, sub: subtotal(), delivery, total, pay, phone: phone.trim() };
		const where = [address, union, upazila, district].filter((v) => v.trim()).join(', ');
		addOrder({ no: placed.no, at: Date.now(), items: cart.items.map((i) => ({ ...i, price: priceOf(byId(i.id)) })), delivery, pay, phone: placed.phone, address: where });
		cart.items.splice(0);
		scrollTo({ top: 0 });
	}

	const field =
		'h-12 w-full min-w-0 rounded-sm border border-line-control bg-ground px-3 text-ink placeholder:text-ink-subtle focus:border-brand-ink focus:ring-4 focus:ring-brand-tint-strong focus:outline-none aria-invalid:border-critical';
	const choice =
		'flex min-h-14 cursor-pointer items-center gap-3 rounded-sm border border-line px-3 py-2.5 has-[:checked]:border-brand-ink has-[:checked]:bg-brand-tint';
	const labelCls = 'caption text-ink-muted';
</script>

{#snippet problem(k: string)}
	{#if errors[k]}<p id="co-{k}-err" class="body-sm text-critical">{errors[k]}</p>{/if}
{/snippet}

<!-- The receipt: items, then the cost lines, then the total, between dashed rules like a till slip -->
{#snippet receipt(ls: Line[], sub: number, del: number, tot: number, p: Pay)}
	<div class="flex flex-col gap-3 rounded-md border border-line bg-surface-card p-4">
		<h2 class="label">{t('co_summary')}</h2>
		<ul class="flex flex-col gap-2 border-y border-dashed border-line py-3">
			{#each ls as l, i (i)}
				<li class="flex justify-between gap-3">
					<span class="min-w-0">
						<span class="body-sm block text-ink">{l.name} × {num(l.qty)}</span>
						<span class="caption block text-ink-muted">{l.detail} · {taka(l.amount / l.qty)}</span>
					</span>
					<span class="body-sm shrink-0 text-ink tabular-nums">{taka(l.amount)}</span>
				</li>
			{/each}
		</ul>
		<dl class="flex flex-col gap-1.5">
			<div class="flex justify-between"><dt class="body-sm text-ink-muted">{t('co_subtotal')}</dt><dd class="body-sm tabular-nums">{taka(sub)}</dd></div>
			<div class="flex justify-between"><dt class="body-sm text-ink-muted">{t('co_delivery')} ({t(del === DELIVERY.dhaka ? 'co_dhaka' : 'co_outside')})</dt><dd class="body-sm tabular-nums">{taka(del)}</dd></div>
			{#if p === 'cod'}<div class="flex justify-between"><dt class="body-sm text-ink-muted">{t('co_cod_fee')}</dt><dd class="body-sm">{t('co_free')}</dd></div>{/if}
		</dl>
		<p class="flex justify-between border-t border-dashed border-line pt-3">
			<span class="label">{t('co_total')}</span>
			<span class="heading-sm tabular-nums">{taka(tot)}</span>
		</p>
		<p class="caption text-ink-muted">{t(p === 'cod' ? 'co_due' : 'co_paid')} · {method(p)}</p>
	</div>
{/snippet}

<svelte:head><title>{t('co_title')} · V Card</title></svelte:head>

<section class="vc-frame flex min-h-dvh flex-col items-center pt-[env(safe-area-inset-top)] pb-[calc(24px+env(safe-area-inset-bottom))]">
	<div class="flex w-full max-w-[560px] flex-1 flex-col">
		<header class="flex h-14 items-center gap-1">
			{#if !placed}
				<a href="/preview/cart" aria-label={t('back')} class="-ml-2 grid size-11 place-items-center rounded-sm text-ink transition-colors duration-(--dur-base) ease-(--ease-out) hover:bg-surface-sunken">
					<HugeiconsIcon icon={ArrowLeft01Icon} size={20} strokeWidth={1.5} />
				</a>
			{/if}
			<h1 class="label truncate">{t('co_title')}</h1>
		</header>

		{#if placed}
			<div class="flex flex-col gap-5 pt-2">
				<div class="flex flex-col gap-2">
					<span class="grid size-11 place-items-center rounded-full bg-brand-tint text-positive"><HugeiconsIcon icon={Tick02Icon} size={24} strokeWidth={2} /></span>
					<p class="heading-lg" aria-live="polite">{t('co_done')} <span class="text-ink-muted">{t('co_order_no').replace('{n}', placed.no)}</span></p>
					<p class="body-lg text-ink-muted">
						{t(placed.pay === 'cod' ? 'co_done_cod' : 'co_done_paid').replace('{phone}', placed.phone).replace('{total}', taka(placed.total)).replace('{method}', method(placed.pay))}
					</p>
				</div>
				{@render receipt(placed.lines, placed.sub, placed.delivery, placed.total, placed.pay)}
				<div class="grid grid-cols-2 gap-2">
					<a href="/preview" class="vc-btn vc-btn--secondary w-full">{t('co_home')}</a>
					<a href="/preview/orders?no={placed.no}" class="vc-btn vc-btn--primary w-full">{t('ord_track')}</a>
				</div>
			</div>
		{:else if !cart.items.length}
			<div class="flex flex-1 flex-col items-center justify-center gap-4 text-center">
				<p class="body-lg text-ink-muted">{t('cart_empty')}</p>
				<a href="/preview/gears?tab=shop" class="vc-btn vc-btn--primary">{t('cart_browse')}</a>
			</div>
		{:else}
			<form bind:this={form} onsubmit={submit} novalidate class="flex flex-col gap-6 pt-2">
				<fieldset class="flex flex-col gap-4">
					<legend class="label mb-4">{t('co_deliver_to')}</legend>
					<div class="flex flex-col gap-2">
						<label for="co-name" class={labelCls}>{t('col_name')}</label>
						<input id="co-name" bind:value={name} autocomplete="name" aria-invalid={!!errors.name} aria-describedby={errors.name ? 'co-name-err' : undefined} class={field} />
						{@render problem('name')}
					</div>
					<div class="flex flex-col gap-2">
						<label for="co-phone" class={labelCls}>{t('co_phone')}</label>
						<input id="co-phone" type="tel" bind:value={phone} autocomplete="tel" inputmode="tel" placeholder="01712345678" aria-invalid={!!errors.phone} aria-describedby={errors.phone ? 'co-phone-err' : undefined} class={field} />
						{@render problem('phone')}
					</div>
					{#snippet step(id: string, label: string, list: Place[], value: string, set: (v: string) => void)}
						<div class="flex flex-col gap-2">
							<label for="co-{id}" class={labelCls}>{label}</label>
							<select
								id="co-{id}"
								{value}
								onchange={(e) => set(e.currentTarget.value)}
								disabled={!list.length}
								aria-invalid={!!errors[id]}
								aria-describedby={errors[id] ? `co-${id}-err` : undefined}
								class="{field} disabled:opacity-50"
							>
								<option value="" disabled>{t('co_choose')}</option>
								{#each list as p (p[0])}<option value={p[0]}>{placeName(p)}</option>{/each}
							</select>
							{@render problem(id)}
						</div>
					{/snippet}
					<div class="grid gap-4 sm:grid-cols-2">
						{@render step('division', t('co_division'), places, division, (v) => ((division = v), (district = upazila = union = '')))}
						{@render step('district', t('co_district'), districts, district, (v) => ((district = v), (upazila = union = '')))}
						{@render step('upazila', t('co_upazila'), upazilas, upazila, (v) => ((upazila = v), (union = '')))}
						{#if !upazila || unions.length}{@render step('union', t('co_union'), unions, union, (v) => (union = v))}{/if}
					</div>
					<div class="flex flex-col gap-2">
						<label for="co-address" class={labelCls}>{t('co_address')}</label>
						<input id="co-address" bind:value={address} autocomplete="street-address" placeholder={t('co_detail')} aria-invalid={!!errors.address} aria-describedby={errors.address ? 'co-address-err' : undefined} class={field} />
						{@render problem('address')}
					</div>
				</fieldset>

				<fieldset class="flex flex-col gap-2">
					<legend class="label mb-4">{t('co_pay')}</legend>
					{#each PAYS as p (p)}
						<label class={choice}>
							<input type="radio" name="co-pay" value={p} bind:group={pay} class="size-4 shrink-0 accent-(--brand)" />
							<span class="flex flex-col">
								<span class="label">{method(p)}</span>
								<span class="caption text-ink-muted">{t(`co_${p}_hint`)}</span>
							</span>
						</label>
					{/each}
				</fieldset>

				{@render receipt(lines, subtotal(), delivery, total, pay)}

				<button type="submit" class="vc-btn vc-btn--primary w-full">
					{pay === 'cod' ? t('co_place').replace('{total}', taka(total)) : t('co_pay_with').replace('{total}', taka(total)).replace('{method}', method(pay))}
				</button>
			</form>
		{/if}
	</div>
</section>

<!-- The demo gateway: a stand-in for the SSLCommerz payment screen -->
<dialog
	bind:this={gateway}
	aria-labelledby="co-gw-title"
	class="m-0 mt-auto w-full max-w-none rounded-t-lg border-t border-line bg-surface-card p-0 text-ink shadow-float backdrop:bg-ink/40 nav:m-auto nav:max-w-[440px] nav:rounded-lg nav:border"
>
	<div class="flex flex-col gap-4 p-5 pb-[calc(20px+env(safe-area-inset-bottom))]">
		<h2 id="co-gw-title" class="heading-sm">{t('co_demo_title').replace('{method}', method(pay))}</h2>
		<p class="flex justify-between"><span class="body-sm text-ink-muted">{t('co_total')}</span><span class="heading-sm tabular-nums">{taka(total)}</span></p>
		<p class="body-sm text-ink-muted">{t('co_demo')}</p>
		<div class="grid grid-cols-2 gap-2">
			<button type="button" onclick={() => gateway?.close()} class="vc-btn vc-btn--secondary w-full">{t('cancel')}</button>
			<button type="button" onclick={place} class="vc-btn vc-btn--primary w-full">{t('co_confirm')}</button>
		</div>
	</div>
</dialog>
