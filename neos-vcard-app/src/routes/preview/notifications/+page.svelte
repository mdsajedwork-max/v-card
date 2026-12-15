<script lang="ts">
	// Notifications, as a page of its own (from the bell in the top bar): Back, the title and Mark all as read,
	// then every notification. Each row: an icon for what it is about, the text (and the comment, when there
	// is one), how long ago, and a dot while unread; rows split by hairlines. Opening a row marks it read.
	import { goto } from '$app/navigation';
	import { HugeiconsIcon } from '@hugeicons/svelte';
	import {
		ArrowLeft01Icon,
		Comment01Icon,
		DeliveryTruck01Icon,
		FavouriteIcon,
		NfcIcon,
		SparklesIcon,
		ThumbsUpIcon,
		UserAdd01Icon
	} from '@hugeicons/core-free-icons';
	import { i18n, t } from '#lib/i18n.svelte.js';
	import { markAllRead, notifs, unread, type NotifType } from '#lib/notifications.svelte.js';

	const ICON: Record<NotifType, typeof Comment01Icon> = {
		like_post: FavouriteIcon,
		like_comment: ThumbsUpIcon,
		comment: Comment01Icon,
		reply: Comment01Icon,
		saved: UserAdd01Icon,
		bump: NfcIcon,
		order: DeliveryTruck01Icon,
		app: SparklesIcon
	};

	const count = $derived(unread());
	const ago = $derived(new Intl.RelativeTimeFormat(i18n.lang === 'bn' ? 'bn-BD' : 'en', { style: 'narrow', numeric: 'auto' }));
	const when = (mins: number) =>
		mins < 60 ? ago.format(-mins, 'minute') : mins < 1440 ? ago.format(-Math.round(mins / 60), 'hour') : ago.format(-Math.round(mins / 1440), 'day');
	const num = (n: number) => n.toLocaleString(i18n.lang === 'bn' ? 'bn-BD' : 'en');
</script>

<svelte:head><title>{t('notifications')} · V Card</title></svelte:head>

<section class="vc-frame flex min-h-dvh flex-col items-center pt-[env(safe-area-inset-top)] pb-[calc(24px+env(safe-area-inset-bottom))]">
	<div class="flex w-full max-w-[640px] flex-1 flex-col">
		<header class="flex h-14 items-center gap-1">
			<button type="button" onclick={() => (history.length > 1 ? history.back() : goto('/preview'))} aria-label={t('back')} class="-ml-2 grid size-11 place-items-center rounded-sm text-ink transition-colors duration-(--dur-base) ease-(--ease-out) hover:bg-surface-sunken">
				<HugeiconsIcon icon={ArrowLeft01Icon} size={20} strokeWidth={1.5} />
			</button>
			<h1 class="label flex-1 truncate">{t('notifications')}</h1>
			{#if count}
				<button type="button" onclick={markAllRead} class="caption -mr-2 h-11 rounded-sm px-2 text-brand-ink transition-colors duration-(--dur-base) ease-(--ease-out) hover:text-ink">
					{t('mark_all_read')}
				</button>
			{/if}
		</header>
		<div class="flex flex-col overflow-hidden bg-surface-card max-nav:-mx-(--layout-gutter) nav:rounded-md">
			{#if notifs.length}
				<ul class="divide-y divide-line ">
					{#each notifs as n (n.id)}
						<li>
							<button
								type="button"
								onclick={() => (n.read = true)}
								class="flex w-full items-start gap-3 px-4 py-3 text-left transition-colors duration-(--dur-base) ease-(--ease-out) hover:bg-surface-sunken"
							>
								<span class="grid size-10 shrink-0 place-items-center rounded-sm {n.read ? 'bg-surface-sunken text-ink-muted' : 'bg-brand-tint text-brand-ink'}">
									<HugeiconsIcon icon={ICON[n.type]} size={20} strokeWidth={1.5} />
								</span>
								<span class="flex min-w-0 flex-1 flex-col gap-0.5">
									<span class="body-sm {n.read ? 'text-ink-muted' : 'text-ink'}">{t(`notif_${n.type}`).replace('{name}', n.name ?? '')}</span>
									{#if n.quote}<span class="caption line-clamp-1 text-ink-muted">“{n.quote}”</span>{/if}
									<span class="caption text-ink-subtle">{when(n.mins)}</span>
								</span>
								<span class="mt-1.5 size-2 shrink-0 rounded-full {n.read ? '' : 'bg-brand'}">
									{#if !n.read}<span class="sr-only">{t('notif_unread').replace('{n}', num(1))}</span>{/if}
								</span>
							</button>
						</li>
					{/each}
				</ul>
			{:else}
				<p class="body-sm px-4 py-16 text-center text-ink-muted">{t('no_notifications')}</p>
			{/if}
				</div>
	</div>
</section>
