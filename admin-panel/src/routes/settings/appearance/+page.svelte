<script lang="ts">
	import Segmented from '#lib/Segmented.svelte';
	import SettingGroup from '#lib/SettingGroup.svelte';
	import SettingRow from '#lib/SettingRow.svelte';
	import Switch from '#lib/Switch.svelte';
	import { ComputerIcon, Moon02Icon, Sun03Icon } from '@hugeicons/core-free-icons';
	import { setTheme, theme, type ThemeChoice } from '#lib/theme.svelte.js';
	import { i18n, setLang, t, type Key, type Lang } from '#lib/i18n.svelte.js';
	import { prefs, setPref } from '#lib/prefs.svelte.js';

	type Option = { v: string; label: string; icon?: typeof Sun03Icon };
	const o = (v: string, key: Key, icon?: typeof Sun03Icon): Option => ({ v, label: t(key), icon });
</script>

<svelte:head>
	<title>{t('appearance')} · {t('settings')} · {t('app')}</title>
</svelte:head>

<!-- A setting row (the shared SettingRow) holding this page's control -->
{#snippet row(id: string, name: Key, hint: Key | '', control: import('svelte').Snippet)}
	<SettingRow {id} name={t(name)} hint={hint && t(hint)}>{@render control()}</SettingRow>
{/snippet}

<!-- A choice: the shared segmented control with its sliding thumb -->
{#snippet choice(id: string, options: Option[], value: string, pick: (v: string) => void)}
	<Segmented name="admin-{id}" labelledby="{id}-label" describedby={id === 'lang' ? undefined : `${id}-hint`} {options} {value} onpick={pick} />
{/snippet}

<div class="flex flex-col gap-(--section-gap) py-(--page-pad)">
	<h1 class="heading-lg text-ink">{t('appearance')}</h1>

	{#snippet themeCtl()}
		{@render choice('theme', [o('light', 'theme_light', Sun03Icon), o('dark', 'theme_dark', Moon02Icon), o('system', 'system', ComputerIcon)], theme.choice, (v) => setTheme(v as ThemeChoice))}
	{/snippet}
	<!-- Each language is named in its own script, so it reads whichever is active -->
	{#snippet langCtl()}
		{@render choice('lang', [{ v: 'en', label: 'English' }, { v: 'bn', label: 'বাংলা' }], i18n.lang, (v) => setLang(v as Lang))}
	{/snippet}
	{#snippet textCtl()}
		{@render choice('text', [o('sm', 'text_sm'), o('md', 'text_md'), o('lg', 'text_lg')], prefs.text, (v) => setPref('text', v as typeof prefs.text))}
	{/snippet}
	{#snippet densityCtl()}
		{@render choice('density', [o('comfortable', 'density_comfortable'), o('compact', 'density_compact')], prefs.density, (v) => setPref('density', v as typeof prefs.density))}
	{/snippet}
	{#snippet sidebarCtl()}
		<Switch checked={prefs.sidebar === 'collapsed'} label={t('sidebar')} describedby="sidebar-hint" onchange={(on) => setPref('sidebar', on ? 'collapsed' : 'expanded')} />
	{/snippet}
	{#snippet motionCtl()}
		{@render choice('motion', [o('system', 'system'), o('on', 'motion_on'), o('off', 'motion_off')], prefs.motion, (v) => setPref('motion', v as typeof prefs.motion))}
	{/snippet}

	<SettingGroup id="g-display" title={t('sg_display')} desc={t('sg_display_d')}>
		{@render row('theme', 'theme', 'theme_hint', themeCtl)}
		{@render row('lang', 'language', '', langCtl)}
		{@render row('text', 'text', 'text_hint', textCtl)}
	</SettingGroup>

	<SettingGroup id="g-layout" title={t('sg_layout')} desc={t('sg_layout_d')}>
		{@render row('density', 'density', 'density_hint', densityCtl)}
		{@render row('sidebar', 'sidebar', 'sidebar_hint', sidebarCtl)}
		{@render row('motion', 'motion', 'motion_hint', motionCtl)}
	</SettingGroup>
</div>
