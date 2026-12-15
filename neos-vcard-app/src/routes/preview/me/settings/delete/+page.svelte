<script lang="ts">
	// Delete account, step 1 (after the warning sheet): pausing instead. Pause takes every profile offline
	// and keeps everything; Resume in Settings undoes it. "I still want to delete" goes on to the loss summary.
	import { goto } from '$app/navigation';
	import { HugeiconsIcon } from '@hugeicons/svelte';
	import { ArchiveIcon, PauseIcon, PlayIcon, WifiDisconnected01Icon } from '@hugeicons/core-free-icons';
	import DeleteStep from '#lib/DeleteStep.svelte';
	import { t } from '#lib/i18n.svelte.js';
	import { pause } from '#lib/session.svelte.js';

	const points = [
		[WifiDisconnected01Icon, 'del_pause_offline'],
		[ArchiveIcon, 'del_pause_kept'],
		[PlayIcon, 'del_pause_back']
	] as const;
</script>

<DeleteStep back="/preview/me/settings" icon={PauseIcon} title={t('del_pause_title')} body={t('del_pause_body')}>
	<ul class="flex flex-col divide-y divide-line border-y border-line">
		{#each points as [icon, key] (key)}
			<li class="flex items-start gap-3 py-4">
				<span aria-hidden="true" class="grid size-9 shrink-0 place-items-center rounded-sm bg-surface-sunken text-ink-muted">
					<HugeiconsIcon {icon} size={20} strokeWidth={1.5} />
				</span>
				<span class="flex min-w-0 flex-col">
					<span class="label text-ink">{t(key)}</span>
					<span class="body-sm text-ink-muted">{t(`${key}_hint`)}</span>
				</span>
			</li>
		{/each}
	</ul>
	<div class="flex flex-col gap-2">
		<button
			type="button"
			onclick={() => {
				pause();
				goto('/preview/me/settings', { replaceState: true });
			}}
			class="vc-btn vc-btn--primary w-full">{t('del_pause_cta')}</button
		>
		<a href="/preview/me/settings/delete/lose" class="label flex h-11 items-center justify-center rounded-sm text-ink-muted transition-colors duration-(--dur-base) ease-(--ease-out) hover:bg-surface-sunken hover:text-ink">{t('del_still')}</a>
	</div>
</DeleteStep>
