<script lang="ts">
	// Delete account, the end: a goodbye, then sign out (the layout sends the user to the login page).
	// ponytail: nothing is deleted; the demo account still signs in.
	import { onMount } from 'svelte';
	import { HugeiconsIcon } from '@hugeicons/svelte';
	import { CheckmarkCircle02Icon } from '@hugeicons/core-free-icons';
	import { t } from '#lib/i18n.svelte.js';
	import { signOut } from '#lib/session.svelte.js';

	onMount(() => {
		const id = setTimeout(signOut, 2200);
		return () => clearTimeout(id);
	});
</script>

<section class="vc-frame flex min-h-dvh flex-col items-center justify-center py-8">
	<div role="status" class="flex max-w-[440px] flex-col items-center gap-3 text-center">
		<span class="grid size-14 place-items-center rounded-full bg-surface-sunken text-ink-muted">
			<HugeiconsIcon icon={CheckmarkCircle02Icon} size={28} strokeWidth={1.5} />
		</span>
		<h1 class="heading-lg">{t('del_done_title')}</h1>
		<p class="body-sm text-ink-muted">{t('del_done_body')}</p>
	</div>
</section>
