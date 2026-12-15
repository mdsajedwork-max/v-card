<script lang="ts">
	// Delete account, step 2: what deleting removes, with the user's real numbers. Keep my account goes
	// back to Settings; Continue goes to the confirm step.
	import { HugeiconsIcon } from '@hugeicons/svelte';
	import { Alert02Icon, File01Icon, News01Icon, NfcIcon, UserGroupIcon, UserMultipleIcon } from '@hugeicons/core-free-icons';
	import DeleteStep from '#lib/DeleteStep.svelte';
	import { cvs } from '#lib/cv.svelte.js';
	import { feed } from '#lib/feed.svelte.js';
	import { owned } from '#lib/gear.svelte.js';
	import { i18n, t } from '#lib/i18n.svelte.js';
	import { store } from '#lib/profile.svelte.js';
	import { allContacts } from '#lib/saved.svelte.js';

	const num = (n: number) => n.toLocaleString(i18n.lang === 'bn' ? 'bn-BD' : 'en');
	const ids = $derived(new Set(store.profiles.map((p) => p.id)));
	const posts = $derived(feed.posts.filter((p) => p.author.profileId && ids.has(p.author.profileId)));
	const rows = $derived([
		{ icon: UserMultipleIcon, label: t('del_lose_profiles'), n: store.profiles.length, hint: '' },
		{ icon: File01Icon, label: t('del_lose_cvs'), n: Object.keys(cvs).filter((id) => ids.has(id)).length, hint: '' },
		{ icon: UserGroupIcon, label: t('del_lose_contacts'), n: allContacts().length, hint: '' },
		{
			icon: News01Icon,
			label: t('del_lose_posts'),
			n: posts.length,
			hint: t('del_lose_posts_hint')
				.replace('{likes}', num(posts.reduce((s, p) => s + p.likes, 0)))
				.replace('{comments}', num(posts.reduce((s, p) => s + p.comments.length, 0)))
		},
		{ icon: NfcIcon, label: t('del_lose_gear'), n: owned.length, hint: t('del_lose_gear_hint') }
	]);
</script>

<DeleteStep back="/preview/me/settings/delete" icon={Alert02Icon} tone="critical" title={t('del_lose_title')} body={t('del_lose_body')}>
	<ul class="flex flex-col divide-y divide-line overflow-hidden rounded-md border border-line bg-surface-card">
		{#each rows as r (r.label)}
			<li class="flex min-h-14 items-center gap-3 px-4 py-2.5">
				<span aria-hidden="true" class="grid size-9 shrink-0 place-items-center rounded-sm bg-surface-sunken text-ink-muted">
					<HugeiconsIcon icon={r.icon} size={20} strokeWidth={1.5} />
				</span>
				<span class="flex min-w-0 flex-1 flex-col">
					<span class="label text-ink">{r.label}</span>
					{#if r.hint}<span class="body-sm text-ink-muted">{r.hint}</span>{/if}
				</span>
				<span class="heading-sm shrink-0 tabular-nums">{num(r.n)}</span>
			</li>
		{/each}
	</ul>
	<p class="body-sm text-ink-muted">{t('del_lose_final')}</p>
	<div class="flex flex-col gap-2">
		<a href="/preview/me/settings" class="vc-btn vc-btn--primary w-full">{t('del_keep')}</a>
		<a href="/preview/me/settings/delete/confirm" class="label flex h-11 items-center justify-center rounded-sm text-critical transition-colors duration-(--dur-base) ease-(--ease-out) hover:bg-surface-sunken">{t('del_continue')}</a>
	</div>
</DeleteStep>
