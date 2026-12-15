<script lang="ts">
	// Store: business details, delivery fee and trial length (new orders and subscribers only), payment
	// methods (one stays on) and the cancel reasons Orders offers. Edits a copy; Save checks and applies it.
	import { HugeiconsIcon } from '@hugeicons/svelte';
	import { Delete02Icon, PlusSignIcon } from '@hugeicons/core-free-icons';
	import { t } from '#lib/i18n.svelte.js';
	import { lastOn, LIMITS, METHODS, validateStore, type StoreReason } from '#lib/settings.ts';
	import { reasonLabel, store } from '#lib/settings.svelte.js';
	import SettingGroup from '#lib/SettingGroup.svelte';
	import SettingRow from '#lib/SettingRow.svelte';
	import Switch from '#lib/Switch.svelte';
	import TextField from '#lib/TextField.svelte';

	let draft = $state(structuredClone($state.snapshot(store)));
	let tried = $state(false);
	let saved = $state('');
	const errors = $derived(validateStore(draft, reasonLabel));
	const text: Record<string, string> = {
		required: 'err_required',
		email: 'err_email',
		phone: 'err_phone',
		one: 'err_methods',
		count: 'err_reasons_count',
		empty: 'err_reasons_empty',
		duplicate: 'err_reasons_dup'
	};
	const err = (f: keyof typeof errors) => {
		const e = errors[f];
		if (!e || (!tried && f !== 'methods' && f !== 'reasons')) return '';
		return t((e === 'range' ? (f === 'delivery' ? 'err_delivery' : 'err_trial') : text[e]) as Parameters<typeof t>[0]);
	};
	const methodsOn = $derived(METHODS.map((m) => draft.methods[m]));

	let n = 0;
	function addReason() {
		if (draft.reasons.length < LIMITS.reasons[1]) draft.reasons.push({ id: `custom-${Date.now().toString(36)}-${++n}`, label: '' });
	}
	// Renaming a default reason gives it its own text; clearing it brings back the default name
	const shown = (r: StoreReason) => (r.label || r.id.startsWith('custom-') ? r.label : reasonLabel(r));
	function rename(r: StoreReason, v: string) {
		r.label = !r.id.startsWith('custom-') && v === reasonLabel({ id: r.id, label: '' }) ? '' : v;
	}
	function save() {
		tried = true;
		saved = '';
		if (Object.keys(errors).length) return;
		Object.assign(store, structuredClone($state.snapshot(draft)));
		saved = t('saved');
	}
</script>

<svelte:head>
	<title>{t('set_store')} · {t('settings')} · {t('app')}</title>
</svelte:head>

<form
	novalidate
	onsubmit={(e) => {
		e.preventDefault();
		save();
	}}
	class="flex flex-col gap-(--section-gap) py-(--page-pad)"
>
	<h1 class="heading-lg text-ink">{t('set_store')}</h1>

	<SettingGroup id="g-business" title={t('st_business')} desc={t('sg_business_d')} pad>
		<div class="grid gap-4 sm:grid-cols-2">
			<div class="sm:col-span-2"><TextField id="s-name" label={t('st_name')} bind:value={draft.name} error={err('name')} /></div>
			<TextField id="s-email" label={t('st_contact_email')} type="email" inputmode="email" bind:value={draft.email} error={err('email')} />
			<TextField id="s-phone" label={t('st_contact_phone')} type="tel" inputmode="tel" bind:value={draft.phone} error={err('phone')} />
			<div class="sm:col-span-2"><TextField id="s-address" label={t('st_address')} area bind:value={draft.address} /></div>
		</div>
	</SettingGroup>

	<SettingGroup id="g-orders" title={t('orders')} desc={t('st_delivery_hint')} pad>
		<TextField id="s-delivery" label={t('st_delivery')} type="number" inputmode="numeric" prefix="৳" width="w-40" bind:value={draft.delivery} error={err('delivery')} />
	</SettingGroup>

	<SettingGroup id="g-reasons" title={t('st_reasons')} pad>
		<ul class="flex flex-col gap-2">
			{#each draft.reasons as r (r.id)}
				<li class="flex items-center gap-2">
					<input
						value={shown(r)}
						oninput={(e) => rename(r, e.currentTarget.value)}
						placeholder={t('new_reason')}
						aria-label={t('st_reasons')}
						class="label h-10 min-w-0 flex-1 rounded-sm border border-line-control bg-surface-card px-3 text-ink hover:border-ink-muted"
					/>
					<button
						type="button"
						aria-label="{t('remove_reason')}: {shown(r)}"
						disabled={draft.reasons.length <= LIMITS.reasons[0]}
						onclick={() => (draft.reasons = draft.reasons.filter((x) => x.id !== r.id))}
						class="grid size-10 shrink-0 place-items-center rounded-sm text-ink-subtle hover:bg-surface-sunken hover:text-critical disabled:pointer-events-none disabled:opacity-30"
					>
						<HugeiconsIcon icon={Delete02Icon} size={18} strokeWidth={1.5} />
					</button>
				</li>
			{/each}
		</ul>
		{#if draft.reasons.length < LIMITS.reasons[1]}
			<button type="button" onclick={addReason} class="label mt-3 inline-flex h-9 items-center gap-2 rounded-sm px-2 text-brand-ink hover:bg-brand-tint">
				<HugeiconsIcon icon={PlusSignIcon} size={16} strokeWidth={1.5} />
				{t('add_reason')}
			</button>
		{/if}
		{#if err('reasons')}<p aria-live="polite" class="caption mt-2 text-critical">{err('reasons')}</p>{/if}
	</SettingGroup>

	<SettingGroup id="g-payments" title={t('st_methods')} desc={t('st_methods_hint')}>
		{#each METHODS as m, i (m)}
			<SettingRow id="pay-{m}" name={t(`pay_${m}`)}>
				<Switch checked={draft.methods[m]} label={t(`pay_${m}`)} locked={lastOn(methodsOn, i)} lockedBy="g-payments-desc" onchange={(on) => (draft.methods[m] = on)} />
			</SettingRow>
		{/each}
	</SettingGroup>

	<SettingGroup id="g-subs" title={t('sg_subs')} pad>
		<div class="flex items-end gap-2">
			<TextField id="s-trial" label={t('store_trial')} type="number" inputmode="numeric" width="w-28" bind:value={draft.trial} error={err('trial')} />
			<span class="body-sm pb-2.5 text-ink-muted">{t('days')}</span>
		</div>
	</SettingGroup>

	<div class="flex items-center justify-end gap-4 border-t border-line pt-6">
		<span aria-live="polite" class="body-sm text-positive">{saved}</span>
		<button type="submit" class="label h-11 rounded-sm bg-brand px-5 text-on-brand transition-[background-color,transform] duration-(--dur-fast) ease-(--ease-out) hover:bg-brand-hover active:scale-[0.98]">{t('save')}</button>
	</div>
</form>
