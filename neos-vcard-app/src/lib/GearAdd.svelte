<script module lang="ts">
	import { t as tr } from '#lib/i18n.svelte.js';
	import type { Product } from '#lib/products.js';

	// [name, detail]: cards by design and material, other types by type and colour (also used by Gears)
	export const nameOf = (p: Product): [string, string] =>
		p.type === 'card' ? [tr(`design_${p.finish}`), tr(`material_${p.texture}`)] : [tr(`type_${p.type}`), tr(`colour_${p.colour}`)];
</script>

<script lang="ts">
	// Add a gear, as a page of its own (/preview/gears/add): Back at the top, then the steps. It opens on
	// Tap your gear: a looping tap animation, reading NFC at once where the browser can (Chrome on
	// Android; if it wants a press first, a Start button), with Scan QR code instead fixed at the bottom.
	// The simulator's Simulate gear tap stands in for a tap. The code is looked up: new gear
	// go on to set-up; gear already yours or someone else's, and unknown codes, get a message. Set-up asks
	// what it should show: the default profile (follows the active one), an existing profile, or a new one
	// (opens Me's editor via pairing; the gear is added when the editor closes). code: start from a read.
	// onboarding: the first-run version (Skip at the top on every step, Back only on inner steps, and
	// everything that would go to My gear, Skip included, goes on to the basic profile step).
	import { onMount } from 'svelte';
	import { goto } from '$app/navigation';
	import { HugeiconsIcon } from '@hugeicons/svelte';
	import { ArrowLeft01Icon, Copy01Icon, FileAddIcon, QrCodeScanIcon, Tick02Icon } from '@hugeicons/core-free-icons';
	import GearTapLoop from '#lib/GearTapLoop.svelte';
	import ProductArt from '#lib/ProductArt.svelte';
	import QrScanner from '#lib/QrScanner.svelte';
	import SkipLink from '#lib/SkipLink.svelte';
	import { addGear, lookupGear, freshCode, nextCode, pairing, sheet } from '#lib/gear.svelte.js';
	import { gearUrl, type Outcome } from '#lib/gear-rules.js';
	import { i18n, t } from '#lib/i18n.svelte.js';
	import { byId } from '#lib/products.js';
	import { MAX_PROFILES } from '#lib/profile-rules.js';
	import { draftProfile, profile, store, type Mine } from '#lib/profile.svelte.js';

	let { code = '', onboarding = false }: { code?: string; onboarding?: boolean } = $props();
	const exit = $derived(onboarding ? '/preview/welcome/profile' : '/preview/gears');

	type Step = 'tap' | 'qr' | 'result' | 'setup' | 'new' | 'done';
	let step = $state<Step>('tap');
	let outcome = $state<Outcome>({ kind: 'unknown' });
	let canTap = $state(false);
	let needsPress = $state(false);
	let nfcFailed = $state(false);
	let shows = $state<'default' | 'existing' | 'new'>('default');
	let existing = $state(store.profiles[0]?.id ?? '');
	let ctrl: AbortController | null = null;

	const full = $derived(store.profiles.length >= MAX_PROFILES);
	const num = (n: number) => n.toLocaleString(i18n.lang === 'bn' ? 'bn-BD' : 'en');
	const target = $derived(outcome.kind === 'new' ? outcome : null);
	const product = $derived(target ? byId(target.product) : outcome.kind === 'mine' ? byId(outcome.gear.product) : null);
	const title = $derived(
		{ tap: t('gear_tap'), qr: t('gear_scan'), result: t('gear_add'), setup: t('gear_setup'), new: t('new_profile'), done: t('gear_added') }[step]
	);

	function read(text: string) {
		ctrl?.abort();
		outcome = lookupGear(text);
		step = outcome.kind === 'new' ? 'setup' : 'result';
	}

	// Web NFC: the first URL record is the gear's link. A browser that wants a press first throws
	// NotAllowedError, so the tap step then shows Start.
	async function listen() {
		ctrl?.abort();
		ctrl = new AbortController();
		nfcFailed = false;
		try {
			const reader = new (window as any).NDEFReader();
			reader.onreading = (e: any) => {
				const rec = [...e.message.records].find((r: any) => r.recordType === 'url' || r.recordType === 'absolute-url');
				read(rec ? new TextDecoder().decode(rec.data) : '');
			};
			reader.onreadingerror = () => (nfcFailed = true);
			await reader.scan({ signal: ctrl.signal });
			needsPress = false;
		} catch (e) {
			const n = (e as DOMException).name;
			if (n === 'NotAllowedError') needsPress = true;
			else if (n !== 'AbortError') nfcFailed = true; // NFC is off or the reader failed
		}
	}
	function toTap() {
		step = 'tap';
		if (canTap) listen();
	}

	function back() {
		if (step === 'tap' || step === 'done') goto(exit);
		else toTap();
	}

	function setUp() {
		if (!target) return;
		if (shows === 'new') {
			step = 'new';
			return;
		}
		addGear(target.code, target.product, shows === 'existing' ? existing : 'active');
		step = 'done';
	}
	// A new profile: Me opens its editor on this draft and adds the gear when the editor closes
	function startNew(from?: Mine) {
		if (!target) return;
		pairing.pending = { ...target };
		pairing.draft = draftProfile(from);
		goto('/preview/me');
	}

	onMount(() => {
		sheet.open = true;
		canTap = 'NDEFReader' in window;
		if (code) read(gearUrl(code));
		else if (canTap) listen();
		const onMessage = (e: MessageEvent) => {
			if (e.origin === location.origin && e.data?.type === 'vc-gear' && (step === 'tap' || step === 'qr')) read(gearUrl(e.data.fresh ? freshCode() : nextCode()));
		};
		addEventListener('message', onMessage);
		return () => {
			sheet.open = false;
			ctrl?.abort();
			removeEventListener('message', onMessage);
		};
	});

	const row =
		'flex min-h-14 w-full items-center gap-3 rounded-sm border border-line px-3 py-2.5 text-left transition-colors duration-(--dur-base) ease-(--ease-out) hover:bg-surface-sunken';
	const choice =
		'flex min-h-14 cursor-pointer items-center gap-3 rounded-sm border border-line px-3 py-2.5 has-[:checked]:border-brand-ink has-[:checked]:bg-brand-tint has-[:disabled]:cursor-default has-[:disabled]:opacity-50';
</script>

<section class="vc-frame flex min-h-dvh flex-col items-center pt-[env(safe-area-inset-top)]">
	<div class="flex w-full max-w-[560px] flex-1 flex-col">
		<header class="flex h-14 items-center gap-1">
			{#if !onboarding || (step !== 'tap' && step !== 'done')}
				<button type="button" onclick={back} aria-label={t('back')} class="-ml-2 grid size-11 place-items-center rounded-sm text-ink transition-colors duration-(--dur-base) ease-(--ease-out) hover:bg-surface-sunken">
					<HugeiconsIcon icon={ArrowLeft01Icon} size={20} strokeWidth={1.5} />
				</button>
			{/if}
			<h1 class="label truncate">{title}</h1>
			{#if onboarding}<SkipLink href={exit} class="ml-auto shrink-0" />{/if}
		</header>

		{#if step === 'tap'}
			<!-- Room at the bottom for the fixed Scan QR code bar -->
			<div class="flex flex-1 flex-col items-center justify-center gap-6 pb-[calc(69px+env(safe-area-inset-bottom)+24px)] text-center">
				<GearTapLoop name={profile.name} meta={profile.occupation} />
				<div class="flex max-w-[360px] flex-col gap-2">
					<h2 class="heading-sm">{t(canTap ? 'gear_tapping' : 'gear_tap_title_qr')}</h2>
					<p aria-live="polite" class="body-sm text-ink-muted">
						{nfcFailed ? t('gear_nfc_failed') : t(canTap ? 'gear_tap_body' : 'gear_add_body_qr')}
					</p>
				</div>
				{#if canTap && (needsPress || nfcFailed)}
					<button type="button" onclick={listen} class="vc-btn vc-btn--primary">{t('gear_tap_start')}</button>
				{/if}
			</div>
			<div class="fixed inset-x-0 bottom-0 z-20 border-t border-line bg-ground pb-[env(safe-area-inset-bottom)]">
				<div class="vc-frame py-3">
					<button
						type="button"
						onclick={() => {
							ctrl?.abort();
							step = 'qr';
						}}
						class="vc-btn {canTap ? 'vc-btn--secondary' : 'vc-btn--primary'} mx-auto w-full nav:max-w-[560px]"
					>
						<HugeiconsIcon icon={QrCodeScanIcon} size={20} strokeWidth={1.5} />
						{t('gear_scan_instead')}
					</button>
				</div>
			</div>
		{:else}
			<div class="flex flex-col gap-5 pt-2 pb-[calc(24px+env(safe-area-inset-bottom))]">
				{#if step === 'qr'}
					<QrScanner onread={read} />
				{:else if step === 'result'}
					{#if product}<div class="mx-auto w-full max-w-[400px]"><ProductArt {product} /></div>{/if}
					<p aria-live="polite" class="body-lg">{t(outcome.kind === 'mine' ? 'gear_mine' : outcome.kind === 'other' ? 'gear_other' : 'gear_unknown')}</p>
					{#if outcome.kind === 'unknown'}
						<button type="button" onclick={toTap} class="vc-btn vc-btn--primary w-full">{t('qr_retry')}</button>
					{:else}
						<a href={exit} class="vc-btn vc-btn--secondary w-full">{t(onboarding ? 'done' : 'my_gears')}</a>
					{/if}
				{:else if step === 'setup' && product}
					{@const [name, detail] = nameOf(product)}
					<!-- Full width like My gears: the card face is not built to shrink to a thumbnail -->
					<div class="flex flex-col gap-3">
						<div class="mx-auto w-full max-w-[400px]"><ProductArt {product} live={product.type === 'card'} /></div>
						<div class="flex flex-col">
							<p class="heading-sm">{name}</p>
							<p class="body-sm text-ink-muted">{detail}</p>
						</div>
					</div>
					<fieldset class="flex flex-col gap-2">
						<legend class="caption mb-2 text-ink-muted">{t('gear_what')}</legend>
						<label class={choice}>
							<input type="radio" name="gear-shows" value="default" bind:group={shows} class="size-4 accent-(--brand)" />
							<span class="flex flex-col"><span class="label">{t('gear_show_default')}</span><span class="caption text-ink-muted">{t('gear_show_default_hint')}</span></span>
						</label>
						<label class={choice}>
							<input type="radio" name="gear-shows" value="existing" bind:group={shows} class="size-4 accent-(--brand)" />
							<span class="label">{t('gear_show_existing')}</span>
						</label>
						{#if shows === 'existing'}
							<select
								bind:value={existing}
								aria-label={t('gear_show_existing')}
								class="h-11 w-full rounded-sm border border-line-control bg-ground px-3 text-ink focus:border-brand-ink focus:ring-4 focus:ring-brand-tint-strong focus:outline-none"
							>
								{#each store.profiles as pr (pr.id)}<option value={pr.id}>{pr.label}</option>{/each}
							</select>
						{/if}
						<label class={choice}>
							<input type="radio" name="gear-shows" value="new" bind:group={shows} disabled={full} class="size-4 accent-(--brand)" />
							<span class="flex flex-col">
								<span class="label">{t('gear_show_new')}</span>
								<span class="caption text-ink-muted">{full ? t('gear_new_full').replace('{n}', num(MAX_PROFILES)) : t('gear_show_new_hint')}</span>
							</span>
						</label>
					</fieldset>
					<button type="button" onclick={setUp} class="vc-btn vc-btn--primary w-full">{t('gear_continue')}</button>
				{:else if step === 'new'}
					<p class="body-sm text-ink-muted">{t('new_profile_how')}</p>
					<div class="flex flex-col gap-2">
						<button type="button" onclick={() => startNew()} class={row}>
							<span aria-hidden="true" class="grid size-10 shrink-0 place-items-center rounded-sm bg-surface-sunken text-ink-muted"><HugeiconsIcon icon={FileAddIcon} size={20} strokeWidth={1.5} /></span>
							<span class="flex flex-col"><span class="label">{t('start_empty')}</span><span class="caption text-ink-muted">{t('start_empty_hint')}</span></span>
						</button>
						{#each store.profiles as pr (pr.id)}
							<button type="button" onclick={() => startNew(pr)} class={row}>
								<span aria-hidden="true" class="grid size-10 shrink-0 place-items-center rounded-sm bg-surface-sunken text-ink-muted"><HugeiconsIcon icon={Copy01Icon} size={20} strokeWidth={1.5} /></span>
								<span class="flex flex-col"><span class="label">{t('copy_profile').replace('{name}', pr.label)}</span><span class="caption text-ink-muted">{t('copy_profile_hint')}</span></span>
							</button>
						{/each}
					</div>
				{:else if step === 'done'}
					{#if product}<div class="mx-auto w-full max-w-[400px]"><ProductArt {product} live={product.type === 'card'} /></div>{/if}
					<p aria-live="polite" class="body-lg flex items-center gap-2"><span class="grid text-positive"><HugeiconsIcon icon={Tick02Icon} size={20} strokeWidth={2} /></span>{t('gear_added_body')}</p>
					<a href={exit} class="vc-btn vc-btn--primary w-full">{t('done')}</a>
				{/if}
			</div>
		{/if}
	</div>
</section>
