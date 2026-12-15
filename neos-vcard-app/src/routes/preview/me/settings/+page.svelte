<script lang="ts">
	// Settings, under Me (behind the gear): a profile summary, then grouped lists on cards. Preferences
	// (language, theme) and the notification and privacy switches work now; every other row opens a
	// placeholder page until its screen is built. Sign out ends the session and shows the login page.
	import { onMount, type Snippet } from 'svelte';
	import { HugeiconsIcon } from '@hugeicons/svelte';
	import {
		Alert02Icon,
		ArrowLeft01Icon,
		ArrowRight01Icon,
		Comment01Icon,
		ContractsIcon,
		File01Icon,
		LockPasswordIcon,
		Logout01Icon,
		Mail01Icon,
		NfcIcon,
		PackageIcon,
		PauseIcon,
		PolicyIcon,
		ReturnRequestIcon,
		Search01Icon,
		UserBlock01Icon,
		UserGroupIcon,
	} from '@hugeicons/core-free-icons';
	import { goto } from '$app/navigation';
	import { faceStyle } from '#lib/faces.js';
	import { resume, session, signOut } from '#lib/session.svelte.js';
	import { i18n, setLang, t, type Lang } from '#lib/i18n.svelte.js';
	import { profile } from '#lib/profile.svelte.js';
	import { initSettings, setSwitch, settings, type Page, type Switch } from '#lib/settings.svelte.js';
	import { setTheme, theme, type ThemeChoice } from '#lib/theme.svelte.js';

	type Icon = typeof Mail01Icon;
	const BASE = '/preview/me/settings';

	onMount(initSettings);
	let warn: HTMLDialogElement | undefined = $state();

	const notifications: [Switch, Icon][] = [
		['notify_taps', NfcIcon],
		['notify_saves', UserGroupIcon],
		['notify_feed', Comment01Icon],
		['notify_orders', PackageIcon]
	];
	const legal: [Page, Icon][] = [
		['privacy', PolicyIcon],
		['terms', ContractsIcon],
		['refund', ReturnRequestIcon]
	];
</script>

{#snippet segment(legend: string, name: string, options: [string, string][], value: string, pick: (v: string) => void)}
	<fieldset class="px-4 py-3">
		<legend class="label float-left mb-2 w-full text-ink">{legend}</legend>
		<div class="flex gap-0.5 rounded-sm border border-line p-0.5">
			{#each options as [v, label] (v)}
				<label
					class="label flex h-10 flex-1 cursor-pointer items-center justify-center rounded-sm px-3 text-ink-muted transition-colors duration-(--dur-base) ease-(--ease-out) hover:text-ink has-[:checked]:bg-brand-tint has-[:checked]:text-brand-ink has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-(--focus-ring)"
				>
					<input type="radio" class="sr-only" {name} value={v} checked={value === v} onchange={() => pick(v)} />
					{label}
				</label>
			{/each}
		</div>
	</fieldset>
{/snippet}

<!-- A group: a quiet title over a card of rows split by hairlines -->
{#snippet group(title: string, rows: Snippet)}
	<section class="flex flex-col gap-2">
		<h2 class="caption px-1 text-ink-muted">{title}</h2>
		<div class="divide-y divide-line overflow-hidden rounded-md border border-line bg-surface-card">{@render rows()}</div>
	</section>
{/snippet}

{#snippet icon(i: Icon)}
	<span aria-hidden="true" class="grid size-9 shrink-0 place-items-center rounded-sm bg-surface-sunken text-ink-muted">
		<HugeiconsIcon icon={i} size={20} strokeWidth={1.5} />
	</span>
{/snippet}

<!-- A row that opens a page: icon, name (and a hint), the current value, chevron -->
{#snippet link(page: Page, i: Icon, value = '')}
	<a
		href="{BASE}/{page}"
		class="flex min-h-14 items-center gap-3 px-4 py-2.5 transition-colors duration-(--dur-base) ease-(--ease-out) hover:bg-surface-sunken"
	>
		{@render icon(i)}
		<span class="label min-w-0 flex-1 truncate text-ink">{t(`set_${page}`)}</span>
		{#if value}<span class="body-sm max-w-[45%] truncate text-ink-muted">{value}</span>{/if}
		<span aria-hidden="true" class="grid shrink-0 text-ink-subtle"><HugeiconsIcon icon={ArrowRight01Icon} size={20} strokeWidth={1.5} /></span>
	</a>
{/snippet}

<!-- A row that only shows a value: no chevron, nothing to open -->
{#snippet info(label: string, i: Icon, value: string)}
	<div class="flex min-h-14 items-center gap-3 px-4 py-2.5">
		{@render icon(i)}
		<span class="label min-w-0 flex-1 truncate text-ink">{label}</span>
		<span class="body-sm max-w-[55%] truncate text-ink-muted">{value}</span>
	</div>
{/snippet}

<!-- An on/off row: the whole row is the label, the switch is a styled native checkbox -->
{#snippet toggle(k: Switch, i: Icon)}
	<label class="flex min-h-14 cursor-pointer items-center gap-3 px-4 py-2.5">
		{@render icon(i)}
		<span class="flex min-w-0 flex-1 flex-col">
			<span class="label text-ink">{t(`set_${k}`)}</span>
			<span class="body-sm text-ink-muted">{t(`set_${k}_hint`)}</span>
		</span>
		<input type="checkbox" role="switch" class="peer sr-only" checked={settings[k]} onchange={(e) => setSwitch(k, e.currentTarget.checked)} />
		<span
			aria-hidden="true"
			class="relative h-6 w-10 shrink-0 rounded-pill bg-line-control transition-colors duration-(--dur-base) ease-(--ease-out) peer-checked:bg-brand peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-(--focus-ring) after:absolute after:top-0.5 after:left-0.5 after:size-5 after:rounded-full after:bg-ground after:shadow-float after:transition-transform after:duration-(--dur-base) after:ease-(--ease-out) peer-checked:after:translate-x-4"
		></span>
	</label>
{/snippet}

<!-- No app top bar or bottom navigation here: just a bar with Back -->
<header class="sticky top-0 z-20 border-b border-line bg-ground">
	<!-- Same frame as the page below, so the frame's side lines run straight down on PC -->
	<div class="vc-frame"><div class="mx-auto flex h-(--layout-nav-h) max-w-[640px] items-center">
		<a href="/preview/me" class="label -ml-1 flex h-11 w-fit items-center gap-1 rounded-sm px-1 text-ink-muted transition-colors duration-(--dur-base) ease-(--ease-out) hover:text-ink">
			<HugeiconsIcon icon={ArrowLeft01Icon} size={20} strokeWidth={1.5} />
			{t('back')}
		</a>
	</div></div>
</header>

<!-- Who is signed in, on a dark band edge to edge right under the bar; opens their profile -->
<a href="/preview/me" data-theme="black" class="me-band group relative block overflow-hidden bg-ground text-ink">
	<div class="vc-frame relative"><div class="mx-auto flex max-w-[640px] items-center gap-4 py-6">
		<span aria-hidden="true" class="block size-16 shrink-0 rounded-full ring-2 ring-brand ring-offset-4 ring-offset-(--ground)" style={faceStyle(profile.face)}></span>
		<span class="flex min-w-0 flex-1 flex-col gap-0.5">
			<span class="heading-lg truncate">{profile.name}</span>
			<!-- Occupation with the profile type beside it -->
			<span class="flex min-w-0 items-center gap-2">
				<span class="body-sm truncate text-ink-muted">{profile.occupation}</span>
				<span class="caption shrink-0 rounded-sm bg-surface-sunken px-2 py-0.5 text-brand-ink">{profile.label}</span>
			</span>
		</span>
		<span aria-hidden="true" class="grid shrink-0 text-ink-subtle transition-transform duration-(--dur-base) ease-(--ease-out) group-hover:translate-x-1"><HugeiconsIcon icon={ArrowRight01Icon} size={20} strokeWidth={1.5} /></span>
	</div></div>
</a>

<section class="vc-frame flex min-h-[calc(100dvh-var(--layout-nav-h))] flex-col items-center py-6">
	<div class="flex w-full max-w-[640px] flex-col gap-8">
		<!-- The page name stays for screen readers -->
		<h1 class="sr-only">{t('me_settings')}</h1>
		{#if session.paused}
			<div role="status" class="flex items-center gap-3 rounded-md bg-brand-tint p-4 text-brand-ink">
				<HugeiconsIcon icon={PauseIcon} size={20} strokeWidth={1.5} class="shrink-0" />
				<p class="label min-w-0 flex-1">{t('del_paused_banner')}</p>
				<button type="button" onclick={resume} class="vc-btn vc-btn--primary shrink-0">{t('del_resume')}</button>
			</div>
		{/if}


		{#snippet prefs()}
			{@render segment(t('lang_label'), 'app-lang', [['en', 'English'], ['bn', 'বাংলা']], i18n.lang, (v) => setLang(v as Lang))}
			{@render segment(
				t('theme_label'),
				'app-theme',
				[['light', t('theme_light')], ['dark', t('theme_dark')], ['system', t('theme_system')]],
				theme.choice,
				(v) => setTheme(v as ThemeChoice)
			)}
		{/snippet}
		{@render group(t('set_group_prefs'), prefs)}

		{#snippet notify()}
			{#each notifications as [k, i] (k)}{@render toggle(k, i)}{/each}
		{/snippet}
		{@render group(t('set_group_notify'), notify)}

		{#snippet privacy()}
			{@render toggle('privacy_search', Search01Icon)}
			{@render link('blocked', UserBlock01Icon)}
		{/snippet}
		{@render group(t('set_group_privacy'), privacy)}

		{#snippet signin()}
			<!-- The sign-in email (not a profile's) can't be changed, so it is shown, not opened -->
			{@render info(t('set_email'), Mail01Icon, session.email)}
			{@render link('password', LockPasswordIcon)}
		{/snippet}
		{@render group(t('set_group_account'), signin)}

		{#snippet policies()}
			{#each legal as [page, i] (page)}{@render link(page, i)}{/each}
		{/snippet}
		{@render group(t('set_group_legal'), policies)}

		<div class="flex flex-col gap-3">
			<button
				type="button"
				onclick={() => {
					signOut();
					goto('/preview/login', { replaceState: true });
				}}
				class="vc-btn vc-btn--secondary w-full"
			>
				<HugeiconsIcon icon={Logout01Icon} size={20} strokeWidth={1.5} />
				{t('set_signout')}
			</button>
			<button type="button" onclick={() => warn?.showModal()} class="label flex h-11 items-center justify-center gap-2 rounded-sm text-critical transition-colors duration-(--dur-base) ease-(--ease-out) hover:bg-surface-sunken">
				{t('set_delete')}
			</button>
			<p class="caption flex items-center justify-center gap-1.5 text-ink-subtle">
				<HugeiconsIcon icon={File01Icon} size={14} strokeWidth={1.5} />
				{t('set_version').replace('{v}', '0.0.1')}
			</p>
		</div>
	</div>
</section>

<!-- Delete account: a warning first; Continue opens the pause offer -->
<dialog
	bind:this={warn}
	aria-labelledby="warn-title"
	onclick={(e) => e.target === e.currentTarget && warn?.close()}
	class="m-0 mt-auto w-full max-w-none rounded-t-lg border-t border-line bg-surface-card p-0 text-ink shadow-float backdrop:bg-ink/40 nav:m-auto nav:max-w-[440px] nav:rounded-lg nav:border"
>
	<div class="flex flex-col gap-4 p-5 pb-[calc(20px+env(safe-area-inset-bottom))]">
		<span aria-hidden="true" class="grid size-12 place-items-center rounded-full bg-critical/10 text-critical">
			<HugeiconsIcon icon={Alert02Icon} size={24} strokeWidth={1.5} />
		</span>
		<div class="flex flex-col gap-1">
			<h2 id="warn-title" class="heading-sm">{t('del_warn_title')}</h2>
			<p class="body-sm text-ink-muted">{t('del_warn_body')}</p>
		</div>
		<div class="grid grid-cols-2 gap-2">
			<button type="button" onclick={() => warn?.close()} class="vc-btn vc-btn--primary w-full">{t('cancel')}</button>
			<button
				type="button"
				onclick={() => {
					warn?.close();
					goto(`${BASE}/delete`);
				}}
				class="vc-btn vc-btn--secondary w-full border-ink!">{t('del_continue')}</button
			>
		</div>
	</div>
</dialog>

<style>
	/* A soft brand glow on the dark band */
	.me-band {
		background-image: radial-gradient(60% 140% at 100% 0%, color-mix(in srgb, var(--brand) 22%, transparent), transparent 70%);
	}
</style>
