<script lang="ts">
	// Sign in: the landing page's hero on a black ground (two-tone headline, the five finishes fanned over
	// the brand glow) beside the form. The demo admin's email and password are filled in, so Sign in opens
	// the panel at once. Goes back to the page that asked for sign-in (?to=), or the dashboard.
	import { goto } from '$app/navigation';
	import { page } from '$app/state';
	import CardFace from '#lib/CardFace.svelte';
	import Logo from '#lib/Logo.svelte';
	import TextField from '#lib/TextField.svelte';
	import { DEMO, signIn } from '#lib/auth.svelte.js';
	import { t } from '#lib/i18n.svelte.js';
	import { SEED } from '#lib/products.ts';

	let email = $state(DEMO.email);
	let password = $state(DEMO.password);
	let error = $state('');

	// Hero fan: centre on top, each slot turned 6deg and spread sideways
	const fan = SEED.filter((p) => p.face).slice(0, 5).map((p, i) => ({ face: p.face!, slot: [0, 1, -1, 2, -2][i] }));

	function submit(e: SubmitEvent) {
		e.preventDefault();
		if (!signIn(email, password)) {
			error = t('signin_wrong');
			return;
		}
		const to = page.url.searchParams.get('to') ?? '';
		goto(to.startsWith('/') && !to.startsWith('//') ? to : '/dashboard', { replaceState: true });
	}
</script>

<svelte:head>
	<title>{t('sign_in')} · {t('app')}</title>
</svelte:head>

<main class="grid min-h-dvh lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)]">
	<!-- Brand side: always the black ground -->
	<section data-theme="black" class="relative flex flex-col justify-between gap-(--section-gap) overflow-hidden px-(--layout-gutter) py-(--page-pad) lg:px-16">
		<div class="flex items-center gap-3">
			<Logo label="V Card" class="h-6 w-auto" />
			<span aria-hidden="true" class="h-4 w-px bg-line"></span>
			<span class="caption tracking-wide text-ink-muted uppercase">{t('signin_eyebrow')}</span>
		</div>

		<div aria-hidden="true" class="relative mx-auto hidden aspect-[16/10] w-full max-w-xl lg:block">
			<span class="absolute inset-x-[10%] top-[15%] bottom-0 rounded-full bg-[radial-gradient(closest-side,var(--glow-brand),transparent)]"></span>
			{#each fan as f (f.slot)}
				<div class="absolute top-[24%] left-1/2 w-[46%]" style="transform: translateX(calc(-50% + {f.slot * 24}%)) rotate({f.slot * 6}deg); z-index: {10 - Math.abs(f.slot) * 2}">
					<CardFace face={f.face} class="shadow-card" />
				</div>
			{/each}
		</div>

		<p class="heading-lg max-w-md">
			<span class="text-ink">{t('signin_head')}</span>
			<span class="text-ink-muted">{t('signin_sub')}</span>
		</p>
	</section>

	<!-- Form side -->
	<section class="flex items-center justify-center border-line px-(--layout-gutter) py-(--page-pad) lg:border-l">
		<form novalidate onsubmit={submit} class="flex w-full max-w-sm flex-col gap-(--section-gap)">
			<div class="flex flex-col gap-2">
				<h1 class="heading-lg text-ink">{t('sign_in')}</h1>
				<p class="body-sm text-ink-muted">{t('signin_demo')}</p>
			</div>
			<div class="flex flex-col gap-4">
				<TextField id="si-email" label={t('f_email')} type="email" inputmode="email" bind:value={email} />
				<TextField id="si-password" label={t('f_password')} type="password" bind:value={password} {error} />
			</div>
			<button type="submit" class="label h-11 rounded-sm bg-brand px-5 text-on-brand transition-[background-color,transform] duration-(--dur-fast) ease-(--ease-out) hover:bg-brand-hover active:scale-[0.98]">{t('sign_in')}</button>
		</form>
	</section>
</main>
