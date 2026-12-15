<script lang="ts">
	// Security: two-step sign-in, auto sign-out, and sign-in sessions with sign out. A preview: no real
	// sign-in or session is changed.
	import { i18n, t } from '#lib/i18n.svelte.js';
	import { security } from '#lib/settings.svelte.js';
	import SettingGroup from '#lib/SettingGroup.svelte';
	import SettingRow from '#lib/SettingRow.svelte';
	import Segmented from '#lib/Segmented.svelte';
	import Switch from '#lib/Switch.svelte';

	const loc = $derived(i18n.lang === 'bn' ? 'bn-BD' : 'en-US');
	const num = $derived(new Intl.NumberFormat(loc));
	const when = $derived(new Intl.DateTimeFormat(loc, { month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' }));
	const autoOptions = $derived([15, 30, 60, 0].map((m) => ({ v: String(m), label: m ? t('min_n').replace('{n}', num.format(m)) : t('never') })));
	const others = $derived(security.sessions.filter((s) => !s.current));

	let ask = $state<HTMLDialogElement>();
	const signOut = (id: string) => (security.sessions = security.sessions.filter((s) => s.id !== id));
</script>

<svelte:head>
	<title>{t('set_security')} · {t('settings')} · {t('app')}</title>
</svelte:head>

<div class="flex flex-col gap-(--section-gap) py-(--page-pad)">
	<h1 class="heading-lg text-ink">{t('set_security')}</h1>

	<SettingGroup id="g-signin" title={t('sg_signin')}>
		<SettingRow id="two" name={t('sec_two')}>
			<Switch checked={security.twoStep} label={t('sec_two')} onchange={(on) => (security.twoStep = on)} />
		</SettingRow>
		<SettingRow id="auto" name={t('sec_auto')}>
			<Segmented name="auto-signout" labelledby="auto-label" options={autoOptions} value={String(security.autoSignOut)} onpick={(v) => (security.autoSignOut = Number(v) as 15 | 30 | 60 | 0)} />
		</SettingRow>
	</SettingGroup>

	{#snippet signOutAll()}
		{#if others.length}
			<button type="button" onclick={() => ask?.showModal()} class="label h-9 rounded-sm border border-line-control px-3 text-critical hover:bg-surface-sunken">{t('sign_out_all')}</button>
		{/if}
	{/snippet}
	<SettingGroup id="g-sessions" title={t('sessions')} action={signOutAll}>
		<ul>
			{#each security.sessions as s (s.id)}
				<li class="flex items-center gap-4 border-t border-line px-5 py-(--row-pad) first:border-t-0">
					<span class="flex min-w-0 flex-1 flex-col">
						<span class="label text-ink">{s.device}{#if s.current} <span class="caption ml-1 rounded-sm bg-brand-tint px-1.5 text-brand-ink">{t('this_device')}</span>{/if}</span>
						<span class="caption text-ink-subtle tabular-nums">{s.place} · {when.format(s.last)}</span>
					</span>
					{#if !s.current}
						<button type="button" onclick={() => signOut(s.id)} class="label h-9 rounded-sm px-3 text-ink-muted hover:bg-surface-sunken hover:text-critical">{t('sign_out')}</button>
					{/if}
				</li>
			{/each}
		</ul>
	</SettingGroup>
</div>

<dialog bind:this={ask} aria-labelledby="signout-title" class="m-auto w-[360px] max-w-[calc(100vw-2rem)] rounded-md border border-line bg-ground p-6 text-ink backdrop:bg-art-matte/40">
	<h2 id="signout-title" class="heading-sm text-ink">{t('confirm_sign_out_all')}</h2>
	<div class="mt-6 flex justify-end gap-3">
		<button type="button" onclick={() => ask?.close()} class="label h-10 rounded-sm px-4 text-ink-muted hover:bg-surface-sunken hover:text-ink">{t('go_back')}</button>
		<button
			type="button"
			onclick={() => ((security.sessions = security.sessions.filter((s) => s.current)), ask?.close())}
			class="label h-10 rounded-sm border border-critical px-4 text-critical hover:bg-surface-sunken">{t('sign_out_all')}</button
		>
	</div>
</dialog>
