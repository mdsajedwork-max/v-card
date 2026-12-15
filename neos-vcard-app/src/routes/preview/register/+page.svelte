<script lang="ts">
	// Register: a new account with a name, an email and a password, card or no card. The same layout and
	// card stage as Login (the typed name traces onto the X-ray card, a failed try shakes it, success fills
	// it with colour before onboarding (Meet V Card) opens). Checks run on Create account: each problem shows beside its
	// field and focus goes to the first. A new account starts with one profile, no gear and no contacts
	// (session.register). No top bar or bottom nav; reachable signed out.
	import { goto } from '$app/navigation';
	import { HugeiconsIcon } from '@hugeicons/svelte';
	import { ArrowLeft01Icon, ViewIcon, ViewOffSlashIcon } from '@hugeicons/core-free-icons';
	import LoginStage from '#lib/LoginStage.svelte';
	import Logo from '#lib/Logo.svelte';
	import { t } from '#lib/i18n.svelte.js';
	import { register, session } from '#lib/session.svelte.js';

	let name = $state('');
	let email = $state('');
	let password = $state('');
	let agree = $state(false);
	let show = $state(false);
	let focus = $state<'id' | 'password' | null>(null);
	let busy = $state(false);
	let errors = $state<Record<string, string>>({});
	// Already signed in: Home. Not while this page's own sign-up is going on to onboarding
	$effect(() => {
		if (session.ready && session.signedIn && !busy) goto('/preview', { replaceState: true });
	});
	let stage: LoginStage;
	let form: HTMLFormElement;

	function check() {
		const e: Record<string, string> = {};
		if (!name.trim()) e.name = t('reg_name_needed');
		if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) e.email = t('reg_email_needed');
		if (password.length < 8) e.password = t('reg_password_needed');
		if (!agree) e.agree = t('reg_agree_needed');
		return e;
	}

	async function submit(ev: SubmitEvent) {
		ev.preventDefault();
		if (busy) return;
		errors = check();
		const first = Object.keys(errors)[0];
		if (first) {
			stage.shake();
			form.querySelector<HTMLElement>(`#reg-${first}`)?.focus();
			return;
		}
		busy = true;
		await Promise.race([stage.success(), new Promise((r) => setTimeout(r, 1200))]);
		register(name.trim(), email.trim());
		goto('/preview/welcome', { replaceState: true });
	}

	const field =
		'h-12 w-full min-w-0 rounded-sm border border-line-control bg-ground px-3 text-ink placeholder:text-ink-subtle focus:border-brand-ink focus:ring-4 focus:ring-brand-tint-strong focus:outline-none aria-invalid:border-critical';
</script>

{#snippet problem(k: string)}
	{#if errors[k]}<p id="reg-{k}-err" class="body-sm text-critical">{errors[k]}</p>{/if}
{/snippet}

<svelte:head><title>{t('reg_title')} · V Card</title></svelte:head>

<!-- Phones: the form alone; PC: stage left, form right (as Login) -->
<main class="grid min-h-dvh nav:grid-cols-2">
	<!-- The card stage only from 760px; phones get just the form -->
	<div class="max-nav:hidden"><LoginStage bind:this={stage} {name} {focus} shown={show} /></div>

	<div class="vc-frame flex w-full flex-col items-center py-6 max-nav:order-1 nav:py-10">
		<div class="flex w-full max-w-[400px] flex-1 flex-col">
			<div class="relative flex h-11 items-center justify-center">
				<a href="/preview/login" aria-label={t('reg_back')} class="absolute left-0 -ml-2 grid size-11 place-items-center rounded-sm text-ink transition-colors duration-(--dur-base) ease-(--ease-out) hover:bg-surface-sunken">
					<HugeiconsIcon icon={ArrowLeft01Icon} size={20} strokeWidth={1.5} />
				</a>
				<Logo label="V Card" class="h-7 w-auto" />
			</div>

			<div class="flex flex-1 flex-col justify-center gap-6 py-6">
				<div class="flex flex-col gap-1 max-nav:items-center max-nav:text-center">
					<h1 class="heading-lg">{t('reg_title')}</h1>
					<p class="body-lg text-ink-muted">{t('reg_sub')}</p>
				</div>

				<form bind:this={form} onsubmit={submit} novalidate class="flex flex-col gap-4">
					<div class="flex flex-col gap-2">
						<label for="reg-name" class="caption text-ink-muted">{t('reg_name')}</label>
						<input
							id="reg-name"
							bind:value={name}
							onfocus={() => (focus = 'id')}
							onblur={() => (focus = null)}
							autocomplete="name"
							required
							aria-invalid={!!errors.name}
							aria-describedby={errors.name ? 'reg-name-err' : undefined}
							class={field}
						/>
						{@render problem('name')}
					</div>
					<div class="flex flex-col gap-2">
						<label for="reg-email" class="caption text-ink-muted">{t('email')}</label>
						<input
							id="reg-email"
							type="email"
							bind:value={email}
							autocomplete="email"
							inputmode="email"
							required
							aria-invalid={!!errors.email}
							aria-describedby={errors.email ? 'reg-email-err' : undefined}
							class={field}
						/>
						{@render problem('email')}
					</div>
					<div class="flex flex-col gap-2">
						<label for="reg-password" class="caption text-ink-muted">{t('login_password')}</label>
						<div class="relative">
							<input
								id="reg-password"
								bind:value={password}
								onfocus={() => (focus = 'password')}
								onblur={() => (focus = null)}
								type={show ? 'text' : 'password'}
								autocomplete="new-password"
								minlength="8"
								required
								aria-invalid={!!errors.password}
								aria-describedby={errors.password ? 'reg-password-err' : 'reg-password-hint'}
								class="{field} pr-12"
							/>
							<button
								type="button"
								onclick={() => (show = !show)}
								aria-label={t('login_show')}
								aria-pressed={show}
								class="absolute inset-y-0 right-0 grid w-12 place-items-center rounded-sm text-ink-muted transition-colors duration-(--dur-base) ease-(--ease-out) hover:text-ink"
							>
								<HugeiconsIcon icon={show ? ViewOffSlashIcon : ViewIcon} size={20} strokeWidth={1.5} />
							</button>
						</div>
						{#if errors.password}{@render problem('password')}{:else}<p id="reg-password-hint" class="caption text-ink-muted">{t('reg_password_hint')}</p>{/if}
					</div>
					<div class="flex flex-col gap-2">
						<label class="flex items-start gap-3">
							<input
								id="reg-agree"
								type="checkbox"
								bind:checked={agree}
								aria-invalid={!!errors.agree}
								aria-describedby={errors.agree ? 'reg-agree-err' : undefined}
								class="mt-0.5 size-5 shrink-0 accent-(--brand)"
							/>
							<span class="body-sm text-ink">
								{t('reg_agree')}
								<a href="/preview/me/settings/terms" class="label rounded-sm text-brand-ink hover:text-ink">{t('set_terms')}</a>
								{t('reg_and')}
								<a href="/preview/me/settings/privacy" class="label rounded-sm text-brand-ink hover:text-ink">{t('set_privacy')}</a>
							</span>
						</label>
						{@render problem('agree')}
					</div>
					<button type="submit" disabled={busy} class="vc-btn vc-btn--primary mt-1 w-full">{t('reg_submit')}</button>
				</form>
			</div>

			<p class="body-sm text-center text-ink-muted">
				{t('reg_have_account')}
				<a href="/preview/login" class="label rounded-sm text-brand-ink hover:text-ink">{t('login_submit')}</a>
			</p>
		</div>
	</div>
</main>
