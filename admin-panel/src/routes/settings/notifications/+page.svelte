<script lang="ts">
	// Notifications: which alerts the admin gets and where (in panel, email; one channel stays while on),
	// and a daily summary at a chosen time. Changes apply at once.
	import { t, type Key } from '#lib/i18n.svelte.js';
	import { lastOn } from '#lib/settings.ts';
	import { ALERTS, notify } from '#lib/settings.svelte.js';
	import SettingGroup from '#lib/SettingGroup.svelte';
	import SettingRow from '#lib/SettingRow.svelte';
	import Switch from '#lib/Switch.svelte';

	const CHANNELS = ['panel', 'email'] as const;
</script>

<svelte:head>
	<title>{t('set_notifications')} · {t('settings')} · {t('app')}</title>
</svelte:head>

<div class="flex flex-col gap-(--section-gap) py-(--page-pad)">
	<h1 class="heading-lg text-ink">{t('set_notifications')}</h1>

	<SettingGroup id="g-alerts" title={t('sg_alerts')} desc={t('sg_alerts_d')}>
		{#each ALERTS as a (a)}
			{@const al = notify.alerts[a]}
			{@const chans = CHANNELS.map((c) => al[c])}
			<SettingRow id="al-{a}" name={t(`al_${a}` as Key)} hint={a === 'stuck' ? t('al_stuck_hint') : ''}>
				<div class="flex flex-wrap items-center gap-4">
					{#each CHANNELS as c, i (c)}
						{@const locked = al.on && lastOn(chans, i)}
						<label class="caption flex items-center gap-2 text-ink-muted transition-opacity duration-(--dur-base) {al.on ? '' : 'opacity-40'} {locked ? 'cursor-not-allowed' : 'cursor-pointer'}">
							<input
								type="checkbox"
								checked={al[c]}
								disabled={!al.on || locked}
								aria-describedby={locked ? `al-${a}-last` : undefined}
								onchange={(e) => (al[c] = e.currentTarget.checked)}
								class="size-4 accent-(--brand)"
							/>
							{t(`ch_${c}`)}
						</label>
					{/each}
					<Switch checked={al.on} label={t(`al_${a}` as Key)} onchange={(on) => (al.on = on)} />
				</div>
				{#if al.on && chans.filter(Boolean).length === 1}<span id="al-{a}-last" class="caption text-ink-subtle">{t('last_channel')}</span>{/if}
			</SettingRow>
		{/each}
	</SettingGroup>

	<SettingGroup id="g-summary" title={t('summary')}>
		<SettingRow id="summary" name={t('summary_time')}>
			<div class="flex items-center gap-4">
				<input type="time" aria-labelledby="summary-label" bind:value={notify.summary.time} disabled={!notify.summary.on} class="label h-9 rounded-sm border border-line-control bg-surface-card px-2 text-ink disabled:opacity-40" />
				<Switch checked={notify.summary.on} label={t('summary')} onchange={(on) => (notify.summary.on = on)} />
			</div>
		</SettingRow>
	</SettingGroup>
</div>
