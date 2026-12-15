<script lang="ts">
	// Delete account, step 3: the password and the typed phrase. Delete stays off until the password is
	// filled and the phrase matches (trimmed, any case); a wrong password says so under its field.
	// ponytail: checks the demo password and deletes nothing; the account API does this with a backend.
	import { goto } from '$app/navigation';
	import { HugeiconsIcon } from '@hugeicons/svelte';
	import { Delete02Icon, ViewIcon, ViewOffSlashIcon } from '@hugeicons/core-free-icons';
	import DeleteStep from '#lib/DeleteStep.svelte';
	import { t } from '#lib/i18n.svelte.js';
	import { DEMO } from '#lib/session.svelte.js';

	let password = $state('');
	let phrase = $state('');
	let show = $state(false);
	let wrong = $state(false);

	const matches = $derived(phrase.trim().toLowerCase() === t('del_phrase').toLowerCase());
	const ready = $derived(!!password && matches);

	function submit(e: SubmitEvent) {
		e.preventDefault();
		if (!ready) return;
		if (password !== DEMO.password) {
			wrong = true;
			return;
		}
		goto('/preview/me/settings/delete/done', { replaceState: true });
	}

	const field =
		'h-12 w-full min-w-0 rounded-sm border border-line-control bg-ground px-3 text-ink placeholder:text-ink-subtle focus:border-brand-ink focus:ring-4 focus:ring-brand-tint-strong focus:outline-none';
</script>

<DeleteStep back="/preview/me/settings/delete/lose" icon={Delete02Icon} tone="critical" title={t('del_confirm_title')} body={t('del_confirm_body')}>
	<form onsubmit={submit} novalidate class="flex flex-col gap-5">
		<div class="flex flex-col gap-2">
			<label for="del-password" class="caption text-ink-muted">{t('pw_current')}</label>
			<div class="relative">
				<input
					id="del-password"
					bind:value={password}
					oninput={() => (wrong = false)}
					type={show ? 'text' : 'password'}
					autocomplete="current-password"
					aria-invalid={wrong}
					aria-describedby={wrong ? 'del-wrong' : undefined}
					class="{field} pr-12 {wrong ? 'border-critical' : ''}"
				/>
				<button
					type="button"
					onclick={() => (show = !show)}
					aria-label={t('login_show')}
					aria-pressed={show}
					class="absolute inset-y-0 right-0 grid w-12 place-items-center rounded-sm text-ink-muted transition-colors duration-(--dur-base) ease-(--ease-out) hover:text-ink"
				>
					<HugeiconsIcon icon={show ? ViewOffSlashIcon : ViewIcon} size={20} strokeWidth={1.5} />
				</button>
			</div>
			{#if wrong}<p id="del-wrong" class="body-sm text-critical">{t('pw_wrong')}</p>{/if}
		</div>

		<div class="flex flex-col gap-2">
			<label for="del-phrase" class="caption text-ink-muted">
				{t('del_type')} <span class="font-semibold text-ink select-all">{t('del_phrase')}</span>
			</label>
			<input id="del-phrase" bind:value={phrase} autocomplete="off" autocapitalize="off" spellcheck="false" class={field} />
		</div>

		<button type="submit" disabled={!ready} class="vc-btn w-full bg-critical text-ground hover:opacity-90">{t('set_delete')}</button>
	</form>
</DeleteStep>
