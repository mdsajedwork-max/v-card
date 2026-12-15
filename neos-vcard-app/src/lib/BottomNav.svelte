<script lang="ts">
	// Phone bottom bar (under 760px): the main destinations, icon over label, above the home indicator.
	// The primary item (Share, the QR page) sits in the centre in a raised brand-colour circle, its icon
	// cycling through the ways to share (ShareIcon).
	import { navigating, page } from '$app/state';
	import { HugeiconsIcon } from '@hugeicons/svelte';
	import ShareIcon from '#lib/ShareIcon.svelte';
	import { t } from '#lib/i18n.svelte.js';
	import { isActive, nav } from '#lib/nav.js';
</script>

<nav aria-label={t('nav_label')} class="bar fixed inset-x-0 bottom-0 z-20 border-t border-line bg-ground pb-[env(safe-area-inset-bottom)] nav:hidden">
	<ul class="grid grid-cols-5">
		{#each nav as d (d.href)}
			{@const on = isActive(d.href, navigating.to?.url.pathname ?? page.url.pathname)}
			<li class="min-w-0">
				<a
					href={d.href}
					aria-current={on ? 'page' : undefined}
					class="caption flex h-14 flex-col items-center justify-center gap-1 px-1 transition-colors duration-(--dur-base) ease-(--ease-out) {on ? 'text-brand-ink' : 'text-ink-muted hover:text-ink'}"
				>
					{#if 'primary' in d}
						<span class="-mt-5 grid size-11 place-items-center rounded-full bg-brand text-on-brand ring-4 ring-(--ground)">
							<ShareIcon />
						</span>
					{:else}
						<HugeiconsIcon icon={d.icon} size={20} strokeWidth={1.5} />
					{/if}
					<span class="max-w-full truncate">{t(d.key)}</span>
				</a>
			</li>
		{/each}
	</ul>
</nav>

<style>
	.bar {
		transition:
			background-color var(--dur-slow) var(--ease-out),
			border-color var(--dur-slow) var(--ease-out);
	}
</style>
