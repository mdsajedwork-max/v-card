<script lang="ts">
	// About: the panel's version, what is sample data and what resets on reload, and a reset that reloads the
	// panel (in-page changes clear; Appearance is kept on this device).
	import { t } from '#lib/i18n.svelte.js';
	import { version } from '../../../../package.json';
	import SettingGroup from '#lib/SettingGroup.svelte';
	import SettingRow from '#lib/SettingRow.svelte';

	let ask = $state<HTMLDialogElement>();
</script>

<svelte:head>
	<title>{t('set_about')} · {t('settings')} · {t('app')}</title>
</svelte:head>

<div class="flex flex-col gap-(--section-gap) py-(--page-pad)">
	<h1 class="heading-lg text-ink">{t('set_about')}</h1>
	<SettingGroup id="g-panel" title={t('sg_panel')}>
		<SettingRow id="version" name={t('ab_version')}>
			<span class="label text-ink tabular-nums">{version}</span>
		</SettingRow>
		<SettingRow id="reset" name={t('ab_reset')} hint={t('ab_resets')}>
			<button type="button" onclick={() => ask?.showModal()} class="label h-10 rounded-sm border border-line-control px-4 text-critical hover:bg-surface-sunken">{t('ab_reset')}</button>
		</SettingRow>
	</SettingGroup>
</div>

<dialog bind:this={ask} aria-labelledby="reset-title" class="m-auto w-[380px] max-w-[calc(100vw-2rem)] rounded-md border border-line bg-ground p-6 text-ink backdrop:bg-art-matte/40">
	<h2 id="reset-title" class="heading-sm text-ink">{t('confirm_reset')}</h2>
	<div class="mt-6 flex justify-end gap-3">
		<button type="button" onclick={() => ask?.close()} class="label h-10 rounded-sm px-4 text-ink-muted hover:bg-surface-sunken hover:text-ink">{t('go_back')}</button>
		<button type="button" onclick={() => location.reload()} class="label h-10 rounded-sm border border-critical px-4 text-critical hover:bg-surface-sunken">{t('ab_reset')}</button>
	</div>
</dialog>
