<script lang="ts">
	// Bell in the top bar with an unread dot; opens Notifications as a page of its own.
	import { page } from '$app/state';
	import { HugeiconsIcon } from '@hugeicons/svelte';
	import { Notification01Icon } from '@hugeicons/core-free-icons';
	import { i18n, t } from '#lib/i18n.svelte.js';
	import { unread } from '#lib/notifications.svelte.js';

	const count = $derived(unread());
	const here = $derived(page.url.pathname.startsWith('/preview/notifications'));
	const num = (n: number) => n.toLocaleString(i18n.lang === 'bn' ? 'bn-BD' : 'en');
	const label = $derived(count ? `${t('notifications')}, ${t('notif_unread').replace('{n}', num(count))}` : t('notifications'));
</script>

<a
	href="/preview/notifications"
	aria-label={label}
	aria-current={here ? 'page' : undefined}
	class="relative -mr-2 grid size-10 shrink-0 place-items-center rounded-sm transition-colors duration-(--dur-base) ease-(--ease-out) hover:bg-surface-sunken {here ? 'text-brand-ink' : 'text-ink-muted hover:text-ink'}"
>
	<HugeiconsIcon icon={Notification01Icon} size={20} strokeWidth={1.5} />
	{#if count}<span class="absolute top-2 right-2 size-2 rounded-full bg-brand ring-2 ring-(--ground)"></span>{/if}
</a>
