<script lang="ts">
	// Forgot password, from login: find the account (phone or email), enter the 6-digit code sent to it,
	// choose a new password, then sign in. One page, the step in state; the same layout and card stage as
	// login. The phone or email is shared with login (session.login), so it carries both ways. It never
	// says whether an account exists: any well-formed phone or email goes on to the code.
	// Try another way (on the code step) lists the ways to verify: the code, or tapping a card or tag on
	// the account (Web NFC where the browser has it, the simulator's gear tap, or the demo button).
	// ponytail: sends nothing; the code is DEMO.code (shown in a note) and Save sets the demo password for
	// this session. The account API sends real codes and sets the password when there is a backend.
	import { onMount, tick } from 'svelte';
	import { goto } from '$app/navigation';
	import { HugeiconsIcon } from '@hugeicons/svelte';
	import { ArrowLeft01Icon, ArrowRight01Icon, CheckmarkCircle02Icon, Message01Icon, NfcIcon, Tick02Icon, ViewIcon, ViewOffSlashIcon } from '@hugeicons/core-free-icons';
	import GearTapLoop from '#lib/GearTapLoop.svelte';
	import { freshCode, owned, sheet } from '#lib/gear.svelte.js';
	import { codeOf, gearUrl } from '#lib/gear-rules.js';
	import LoginStage from '#lib/LoginStage.svelte';
	import Logo from '#lib/Logo.svelte';
	import { t } from '#lib/i18n.svelte.js';
	import { DEMO, login, session } from '#lib/session.svelte.js';

	type Step = 'find' | 'code' | 'ways' | 'tap' | 'password' | 'done';
	const WAIT = 30; // seconds before Resend

	let step = $state<Step>('find');
	let error = $state('');
	let note = $state('');
	let digits = $state(['', '', '', '', '', '']);
	let boxes: HTMLInputElement[] = $state([]);
	let next = $state('');
	let again = $state('');
	let show = $state({ next: false, again: false });
	let focus = $state<'id' | 'password' | null>(null);
	let sentAt = $state(0);
	let now = $state(Date.now());
	let stage: LoginStage;
	let canTap = $state(false);
	let needsPress = $state(false);
	let ctrl: AbortController | null = null;
	onMount(() => {
		canTap = 'NDEFReader' in window;
		// The simulator's gear tap: read as a tap of the account's first gear while the tap step is open (an
		// empty card tap is a card nobody owns)
		const onMessage = (e: MessageEvent) => {
			if (e.origin === location.origin && e.data?.type === 'vc-gear' && step === 'tap') tapped(gearUrl(e.data.fresh ? freshCode() : (owned[0]?.code ?? '')));
		};
		addEventListener('message', onMessage);
		return () => removeEventListener('message', onMessage);
	});

	// Already signed in: Home
	$effect(() => {
		if (session.ready && session.signedIn) goto('/preview', { replaceState: true });
	});
	// While the tap step is open a gear tap verifies here instead of opening the gear's link
	$effect(() => {
		if (step !== 'tap') return;
		sheet.open = true;
		if (canTap) listen();
		return () => {
			sheet.open = false;
			ctrl?.abort();
		};
	});
	// The Resend countdown ticks only on the code step
	$effect(() => {
		if (step !== 'code') return;
		const id = setInterval(() => (now = Date.now()), 1000);
		return () => clearInterval(id);
	});

	const phone = $derived(login.id.replace(/[\s-]/g, '').replace(/^\+?88/, ''));
	const isPhone = $derived(/^01[3-9]\d{8}$/.test(phone));
	const isEmail = $derived(/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(login.id.trim()));
	const masked = $derived(isPhone ? `${phone.slice(0, 3)}•••••${phone.slice(-2)}` : login.id.trim().replace(/^(.)[^@]*/, '$1•••'));
	const left = $derived(Math.max(0, WAIT - Math.floor((now - sentAt) / 1000)));
	const code = $derived(digits.join(''));
	// Steps that take the whole phone screen, without the card stage below
	const full = $derived(step === 'tap' || step === 'password');
	const rules = $derived([
		{ ok: next.length >= 8, label: t('pw_rule_length') },
		{ ok: /\d/.test(next) && /[a-z]/i.test(next), label: t('pw_rule_mix') },
		{ ok: !!again && again === next, label: t('pw_rule_match') }
	]);

	// Change step and put focus on the step's first control
	async function go(s: Step, target: string) {
		step = s;
		error = '';
		note = '';
		await tick();
		document.getElementById(target)?.focus();
	}
	function fail(message: string) {
		error = message;
		stage.shake();
	}

	function send(e: SubmitEvent) {
		e.preventDefault();
		if (!isPhone && !isEmail) return fail(t('fp_bad_id'));
		sentAt = now = Date.now();
		digits = ['', '', '', '', '', ''];
		go('code', 'fp-d0');
	}
	function resend() {
		sentAt = now = Date.now();
		note = t('fp_resent');
	}

	// Spread typed or pasted digits from box i on, and move focus past the last one
	function fill(i: number, text: string) {
		const ds = text.replace(/\D/g, '').slice(0, 6 - i).split('');
		ds.forEach((d, k) => (digits[i + k] = d));
		error = '';
		boxes[Math.min(i + ds.length, 5)]?.focus();
	}
	function typed(i: number, e: Event & { currentTarget: HTMLInputElement }) {
		const v = e.currentTarget.value.replace(/\D/g, '');
		// Typing into a filled box gives two digits: keep the new one. More than two is a paste or autofill
		if (v.length > 1) fill(i, v.length === 2 && digits[i] ? v.replace(digits[i], '') : v);
		else {
			digits[i] = v;
			if (v) boxes[i + 1]?.focus();
		}
		e.currentTarget.value = digits[i];
	}
	function key(i: number, e: KeyboardEvent) {
		if (e.key === 'Backspace' && !digits[i] && i > 0) {
			e.preventDefault();
			digits[i - 1] = '';
			boxes[i - 1].focus();
		}
	}
	function verify(e: SubmitEvent) {
		e.preventDefault();
		if (code.length < 6) return;
		if (code !== DEMO.code) {
			digits = ['', '', '', '', '', ''];
			boxes[0]?.focus();
			return fail(t('fp_wrong_code'));
		}
		go('password', 'fp-next');
	}

	// Web NFC: the first URL record is the gear's link. A browser that wants a press first throws
	// NotAllowedError, so the step then shows Start (same as Add a gear)
	async function listen() {
		ctrl?.abort();
		ctrl = new AbortController();
		try {
			const reader = new (window as any).NDEFReader();
			reader.onreading = (e: any) => {
				const rec = [...e.message.records].find((r: any) => r.recordType === 'url' || r.recordType === 'absolute-url');
				tapped(rec ? new TextDecoder().decode(rec.data) : '');
			};
			reader.onreadingerror = () => fail(t('fp_tap_failed'));
			await reader.scan({ signal: ctrl.signal });
			needsPress = false;
		} catch (e) {
			const n = (e as DOMException).name;
			if (n === 'NotAllowedError') needsPress = true;
			else if (n !== 'AbortError') fail(t('fp_tap_failed')); // NFC is off or the reader failed
		}
	}
	function tapped(text: string) {
		const code = codeOf(text);
		if (code && owned.some((g) => g.code === code)) go('password', 'fp-next');
		else fail(t('fp_tap_other'));
	}

	function save(e: SubmitEvent) {
		e.preventDefault();
		if (!rules.every((r) => r.ok)) return;
		DEMO.password = next;
		go('done', 'fp-heading');
	}

	const back: Partial<Record<Step, [Step, string]>> = { code: ['find', 'fp-id'], ways: ['code', 'fp-d0'], tap: ['ways', 'fp-heading'], password: ['code', 'fp-d0'] };
	const field =
		'h-12 w-full min-w-0 rounded-sm border border-line-control bg-ground px-3 text-ink placeholder:text-ink-subtle focus:border-brand-ink focus:ring-4 focus:ring-brand-tint-strong focus:outline-none';
	const digit =
		'heading-sm h-12 w-full min-w-0 rounded-sm border border-line-control bg-ground text-center text-ink tabular-nums focus:border-brand-ink focus:ring-4 focus:ring-brand-tint-strong focus:outline-none';
	const quiet = 'label rounded-sm text-brand-ink transition-colors duration-(--dur-base) ease-(--ease-out) hover:text-ink disabled:text-ink-subtle';
</script>

{#snippet pw(k: 'next' | 'again', label: string)}
	<div class="flex flex-col gap-2">
		<label for="fp-{k}" class="caption text-ink-muted">{label}</label>
		<div class="relative">
			{#if k === 'next'}
				<input
					id="fp-next"
					bind:value={next}
					onfocus={() => (focus = 'password')}
					onblur={() => (focus = null)}
					type={show.next ? 'text' : 'password'}
					autocomplete="new-password"
					aria-describedby="fp-rules"
					class="{field} pr-12"
				/>
			{:else}
				<input id="fp-again" bind:value={again} type={show.again ? 'text' : 'password'} autocomplete="new-password" class="{field} pr-12" />
			{/if}
			<button
				type="button"
				onclick={() => (show[k] = !show[k])}
				aria-label={t('login_show')}
				aria-pressed={show[k]}
				class="absolute inset-y-0 right-0 grid w-12 place-items-center rounded-sm text-ink-muted transition-colors duration-(--dur-base) ease-(--ease-out) hover:text-ink"
			>
				<HugeiconsIcon icon={show[k] ? ViewOffSlashIcon : ViewIcon} size={20} strokeWidth={1.5} />
			</button>
		</div>
	</div>
{/snippet}

<!-- A way to verify: icon, name and what happens, chevron -->
{#snippet way(icon: typeof NfcIcon, label: string, hint: string, pick: () => void)}
	<li>
		<button type="button" onclick={pick} class="flex min-h-16 w-full items-center gap-3 px-4 py-3 text-left transition-colors duration-(--dur-base) ease-(--ease-out) hover:bg-surface-sunken">
			<span aria-hidden="true" class="grid size-9 shrink-0 place-items-center rounded-sm bg-surface-sunken text-ink-muted">
				<HugeiconsIcon {icon} size={20} strokeWidth={1.5} />
			</span>
			<span class="flex min-w-0 flex-1 flex-col">
				<span class="label text-ink">{label}</span>
				<span class="body-sm text-ink-muted">{hint}</span>
			</span>
			<span aria-hidden="true" class="grid shrink-0 text-ink-subtle"><HugeiconsIcon icon={ArrowRight01Icon} size={20} strokeWidth={1.5} /></span>
		</button>
	</li>
{/snippet}

<svelte:head><title>{t('fp_title_find')} · V Card</title></svelte:head>

<!-- Same layout as login: phones have the form on top (clear of the keyboard), PC has the stage left -->
<main class="grid min-h-dvh grid-rows-[1fr_auto] nav:grid-cols-2 nav:grid-rows-1">
	<!-- Tap (its own animation) and New password drop the stage on phones and take the whole screen -->
	<div class="max-nav:order-2 {full ? 'max-nav:hidden' : ''}"><LoginStage bind:this={stage} name={login.id} {focus} shown={show.next} /></div>

	<div class="vc-frame flex w-full flex-col items-center py-8 max-nav:order-1 nav:py-10">
		<div class="flex w-full max-w-[400px] flex-1 flex-col">
			<div class="relative flex items-center justify-center">
				{#if step === 'find'}
					<a href="/preview/login" class="label absolute left-0 -ml-1 flex h-11 items-center gap-1 rounded-sm px-1 text-ink-muted transition-colors duration-(--dur-base) ease-(--ease-out) hover:text-ink">
						<HugeiconsIcon icon={ArrowLeft01Icon} size={20} strokeWidth={1.5} />
						<span class="max-nav:sr-only">{t('back')}</span>
					</a>
				{:else if back[step]}
					{@const [to, target] = back[step]!}
					<button type="button" onclick={() => go(to, target)} class="label absolute left-0 -ml-1 flex h-11 items-center gap-1 rounded-sm px-1 text-ink-muted transition-colors duration-(--dur-base) ease-(--ease-out) hover:text-ink">
						<HugeiconsIcon icon={ArrowLeft01Icon} size={20} strokeWidth={1.5} />
						<span class="max-nav:sr-only">{t('back')}</span>
					</button>
				{/if}
				<Logo label="V Card" class="h-7 w-auto" />
			</div>

			<div class="flex flex-1 flex-col gap-7 py-8 max-nav:py-6 {full ? 'max-nav:pb-0' : 'justify-center'}">
				{#if step === 'find'}
					<div class="flex flex-col gap-2 max-nav:items-center max-nav:text-center">
						<h1 class="heading-lg">{t('fp_title_find')}</h1>
						<p class="body-sm text-ink-muted">{t('fp_sub_find')}</p>
					</div>
					<form onsubmit={send} novalidate class="flex flex-col gap-5">
						<div class="flex flex-col gap-2">
							<label for="fp-id" class="caption text-ink-muted">{t('login_id')}</label>
							<input
								id="fp-id"
								bind:value={login.id}
								oninput={() => (error = '')}
								onfocus={() => (focus = 'id')}
								onblur={() => (focus = null)}
								autocomplete="username"
								inputmode="email"
								aria-invalid={!!error}
								aria-describedby={error ? 'fp-error' : undefined}
								class="{field} {error ? 'border-critical' : ''}"
							/>
							<p id="fp-error" aria-live="polite" class="body-sm text-critical empty:hidden">{error}</p>
						</div>
						<button type="submit" class="vc-btn vc-btn--primary w-full">{t('fp_send')}</button>
					</form>
				{:else if step === 'code'}
					<div class="flex flex-col gap-2 max-nav:items-center max-nav:text-center">
						<h1 class="heading-lg">{t('fp_title_code')}</h1>
						<p class="body-sm text-ink-muted">
							{t(isPhone ? 'fp_sub_phone' : 'fp_sub_email').replace('{to}', masked)}
							<button type="button" onclick={() => go('find', 'fp-id')} class={quiet}>{t('fp_change')}</button>
						</p>
					</div>
					<form onsubmit={verify} novalidate class="flex flex-col gap-5">
						<div role="group" aria-label={t('fp_code_group')} aria-describedby={error ? 'fp-error' : undefined} class="grid grid-cols-6 gap-2">
							{#each digits as d, i (i)}
								<input
									id="fp-d{i}"
									bind:this={boxes[i]}
									value={d}
									oninput={(e) => typed(i, e)}
									onkeydown={(e) => key(i, e)}
									onpaste={(e) => {
										e.preventDefault();
										fill(i, e.clipboardData?.getData('text') ?? '');
									}}
									onfocus={(e) => e.currentTarget.select()}
									inputmode="numeric"
									autocomplete={i === 0 ? 'one-time-code' : 'off'}
									maxlength={6}
									aria-label={t('fp_code_label').replace('{i}', String(i + 1))}
									class="{digit} {error ? 'border-critical' : ''}"
								/>
							{/each}
						</div>
						<p id="fp-error" aria-live="polite" class="body-sm text-critical empty:hidden">{error}</p>
						<button type="submit" disabled={code.length < 6} class="vc-btn vc-btn--primary w-full">{t('fp_verify')}</button>
						<div class="flex flex-col items-center gap-1 text-center">
							<button type="button" onclick={resend} disabled={left > 0} class={quiet}>
								{left > 0 ? t('fp_resend_in').replace('{s}', String(left)) : t('fp_resend')}
							</button>
							<p aria-live="polite" class="caption text-ink-muted empty:hidden">{note}</p>
							<button type="button" onclick={() => go('ways', 'fp-heading')} class={quiet}>{t('fp_other_way')}</button>
							<p class="caption text-ink-subtle">{t('fp_demo').replace('{code}', DEMO.code)}</p>
						</div>
					</form>
				{:else if step === 'ways'}
					<div class="flex flex-col gap-2 max-nav:items-center max-nav:text-center">
						<h1 id="fp-heading" tabindex="-1" class="heading-lg outline-none">{t('fp_ways_title')}</h1>
						<p class="body-sm text-ink-muted">{t('fp_ways_sub')}</p>
					</div>
					<ul class="flex flex-col divide-y divide-line overflow-hidden rounded-md border border-line bg-surface-card">
						{@render way(Message01Icon, t('fp_way_code'), t(isPhone ? 'fp_way_code_sms' : 'fp_way_code_email').replace('{to}', masked), () => go('code', 'fp-d0'))}
						{#if owned.length}
							{@render way(NfcIcon, t('fp_way_tap'), t('fp_way_tap_hint'), () => go('tap', 'fp-heading'))}
						{/if}
					</ul>
				{:else if step === 'tap'}
					<!-- Fills the column: heading, the animation in the free space, the actions at the bottom -->
					<div class="flex flex-1 flex-col gap-6">
						<div class="flex flex-col gap-2 max-nav:items-center max-nav:text-center">
							<h1 id="fp-heading" tabindex="-1" class="heading-lg outline-none">{t('fp_tap_title')}</h1>
							<p class="body-sm text-ink-muted">{t('fp_tap_sub')}</p>
						</div>
						<div class="grid flex-1 place-items-center">
							<GearTapLoop class="w-full max-w-[260px] nav:max-w-[240px]" />
						</div>
						<div class="flex flex-col gap-3">
							<p id="fp-error" aria-live="polite" class="body-sm text-center text-critical empty:hidden">{error}</p>
							{#if !canTap}
								<p class="body-sm text-center text-ink-muted">{t('fp_tap_none')}</p>
							{:else if needsPress}
								<button type="button" onclick={listen} class="vc-btn vc-btn--primary w-full">{t('fp_tap_start')}</button>
							{/if}
							<button type="button" onclick={() => go('code', 'fp-d0')} class="vc-btn vc-btn--secondary w-full">{t('fp_tap_code')}</button>
							<button type="button" onclick={() => tapped(gearUrl(owned[0]?.code ?? ''))} class="caption flex h-11 items-center justify-center rounded-sm text-ink-subtle transition-colors duration-(--dur-base) ease-(--ease-out) hover:text-ink">{t('sim_gear')}</button>
						</div>
					</div>
				{:else if step === 'password'}
					<div class="flex flex-col gap-2 max-nav:items-center max-nav:text-center">
						<h1 class="heading-lg">{t('fp_title_password')}</h1>
						<p class="body-sm text-ink-muted">{t('pw_sub')}</p>
					</div>
					<form onsubmit={save} novalidate class="flex flex-col gap-5">
						{@render pw('next', t('pw_new'))}
						{@render pw('again', t('pw_again'))}
						<ul id="fp-rules" class="flex flex-col gap-2">
							{#each rules as r (r.label)}
								<li class="body-sm flex items-center gap-2 {r.ok ? 'text-ink' : 'text-ink-muted'}">
									<span
										aria-hidden="true"
										class="grid size-5 shrink-0 place-items-center rounded-full transition-colors duration-(--dur-base) ease-(--ease-out) {r.ok ? 'bg-positive text-ground' : 'border border-line-control'}"
									>
										{#if r.ok}<HugeiconsIcon icon={Tick02Icon} size={12} strokeWidth={2.5} />{/if}
									</span>
									{r.label}
									<span class="sr-only">{r.ok ? t('pw_rule_ok') : t('pw_rule_todo')}</span>
								</li>
							{/each}
						</ul>
						<button type="submit" disabled={!rules.every((r) => r.ok)} class="vc-btn vc-btn--primary w-full">{t('fp_save')}</button>
					</form>
				{:else}
					<div role="status" class="flex flex-col items-center gap-3 text-center">
						<span class="grid size-14 place-items-center rounded-full bg-brand-tint text-brand-ink">
							<HugeiconsIcon icon={CheckmarkCircle02Icon} size={28} strokeWidth={1.5} />
						</span>
						<h1 id="fp-heading" tabindex="-1" class="heading-lg outline-none">{t('fp_done')}</h1>
						<p class="body-sm text-ink-muted">{t('fp_done_body')}</p>
					</div>
					<a href="/preview/login" class="vc-btn vc-btn--primary w-full">{t('login_submit')}</a>
				{/if}
			</div>
		</div>
	</div>
</main>
