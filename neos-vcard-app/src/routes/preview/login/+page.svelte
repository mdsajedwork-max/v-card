<script lang="ts">
	// Login: the card wakes up. A dark stage (LoginStage) below the form under 760px and on the left from 760px
	// shows the user's V Card as X-ray line art that reacts to the form: the typed phone or email traces
	// onto it, the password field turns it away, a blank sign-in shakes it, and signing in fills it with
	// colour before Home opens. The form beside it stays a plain form: logo, greeting, fields (no box
	// around them), Forgot password, Sign in, Register now (the Register page). The demo account is filled in, so Sign in works
	// without typing. No top bar or bottom nav.
	import { HugeiconsIcon } from '@hugeicons/svelte';
	import { ViewIcon, ViewOffSlashIcon } from '@hugeicons/core-free-icons';
	import LoginStage from '#lib/LoginStage.svelte';
	import Logo from '#lib/Logo.svelte';
	import { t } from '#lib/i18n.svelte.js';
	import { DEMO, login, signIn } from '#lib/session.svelte.js';

	let password = $state(DEMO.password);
	let show = $state(false);
	let error = $state('');
	let focus = $state<'id' | 'password' | null>(null);
	let busy = $state(false);
	let stage: LoginStage;

	async function submit(e: SubmitEvent) {
		e.preventDefault();
		if (busy) return;
		if (!login.id.trim() || !password) {
			error = t('login_required');
			stage.shake();
			return;
		}
		error = '';
		busy = true;
		// The card fills with colour first (never more than 1.2s); signing in then opens Home
		await Promise.race([stage.success(), new Promise((r) => setTimeout(r, 1200))]);
		signIn();
	}

	const field =
		'h-12 w-full min-w-0 rounded-sm border border-line-control bg-ground px-3 text-ink placeholder:text-ink-subtle focus:border-brand-ink focus:ring-4 focus:ring-brand-tint-strong focus:outline-none';
</script>

<svelte:head><title>{t('login_title')} · V Card</title></svelte:head>

<!-- Phones: the form on top (clear of the keyboard), the stage below it; PC: stage left, form right -->
<main class="grid min-h-dvh grid-rows-[1fr_auto] nav:grid-cols-2 nav:grid-rows-1">
	<div class="max-nav:order-2"><LoginStage bind:this={stage} name={login.id} {focus} shown={show} /></div>

	<div class="vc-frame flex w-full flex-col items-center py-8 max-nav:order-1 nav:py-10">
		<div class="flex w-full max-w-[400px] flex-1 flex-col">
			<Logo label="V Card" class="h-7 w-auto self-center" />

			<div class="flex flex-1 flex-col justify-center gap-7 py-8 max-nav:py-6">
				<div class="flex flex-col gap-2 max-nav:items-center max-nav:text-center">
					<!-- The page name stays for screen readers and the tab title -->
					<h1 class="sr-only">{t('login_title')}</h1>
					<p class="body-lg text-ink-muted">{t('login_sub')}</p>
				</div>

				<form onsubmit={submit} novalidate class="flex flex-col gap-5">
					<div class="flex flex-col gap-2">
						<label for="login-id" class="caption text-ink-muted">{t('login_id')}</label>
						<input
							id="login-id"
							bind:value={login.id}
							onfocus={() => (focus = 'id')}
							onblur={() => (focus = null)}
							autocomplete="username"
							inputmode="email"
							class={field}
						/>
					</div>
					<div class="flex flex-col gap-2">
						<div class="flex items-center justify-between">
							<label for="login-pw" class="caption text-ink-muted">{t('login_password')}</label>
							<a href="/preview/forgot" class="caption rounded-sm text-brand-ink hover:text-ink">{t('login_forgot')}</a>
						</div>
						<div class="relative">
							<input
								id="login-pw"
								bind:value={password}
								onfocus={() => (focus = 'password')}
								onblur={() => (focus = null)}
								type={show ? 'text' : 'password'}
								autocomplete="current-password"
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
					</div>
					<p aria-live="polite" class="body-sm text-critical empty:hidden">{error}</p>
					<button type="submit" disabled={busy} class="vc-btn vc-btn--primary mt-1 w-full">{t('login_submit')}</button>
				</form>
			</div>

			<p class="body-sm text-center text-ink-muted">
				{t('login_no_account')}
				<a href="/preview/register" class="label rounded-sm text-brand-ink hover:text-ink">{t('login_register')}</a>
			</p>
		</div>
	</div>
</main>
