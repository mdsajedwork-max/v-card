<script lang="ts">
	// Change password: current password, new password and its confirmation, each with a show/hide eye, the
	// fields straight on the page like the login form (no box around them). The rules for a new password
	// tick off as they are met, and Save stays off until all are. A wrong current password says so under
	// its field. After saving, a short confirmation shows and the page returns to Settings.
	// ponytail: checks the demo account's password and changes it for this session only; the account API
	// does this when there is a backend.
	import { goto } from '$app/navigation';
	import { HugeiconsIcon } from '@hugeicons/svelte';
	import { ArrowLeft01Icon, CheckmarkCircle02Icon, Tick02Icon, ViewIcon, ViewOffSlashIcon } from '@hugeicons/core-free-icons';
	import { t } from '#lib/i18n.svelte.js';
	import { DEMO } from '#lib/session.svelte.js';

	let current = $state('');
	let next = $state('');
	let again = $state('');
	let show = $state({ current: false, next: false, again: false });
	let wrong = $state(false);
	let done = $state(false);

	const rules = $derived([
		{ ok: next.length >= 8, label: t('pw_rule_length') },
		{ ok: /\d/.test(next) && /[a-z]/i.test(next), label: t('pw_rule_mix') },
		{ ok: !!next && next !== current, label: t('pw_rule_new') },
		{ ok: !!again && again === next, label: t('pw_rule_match') }
	]);
	const valid = $derived(!!current && rules.every((r) => r.ok));

	function submit(e: SubmitEvent) {
		e.preventDefault();
		if (!valid || done) return;
		if (current !== DEMO.password) {
			wrong = true;
			return;
		}
		DEMO.password = next;
		done = true;
		setTimeout(() => goto('/preview/me/settings', { replaceState: true }), 1600);
	}

	const field =
		'h-12 w-full min-w-0 rounded-sm border border-line-control bg-ground px-3 pr-12 text-ink placeholder:text-ink-subtle focus:border-brand-ink focus:ring-4 focus:ring-brand-tint-strong focus:outline-none';
</script>

{#snippet pw(key: 'current' | 'next' | 'again', label: string, autocomplete: 'current-password' | 'new-password')}
	<div class="flex flex-col gap-2">
		<label for="pw-{key}" class="caption text-ink-muted">{label}</label>
		<div class="relative">
			{#if key === 'current'}
				<input
					id="pw-current"
					bind:value={current}
					oninput={() => (wrong = false)}
					type={show.current ? 'text' : 'password'}
					{autocomplete}
					aria-invalid={wrong}
					aria-describedby={wrong ? 'pw-wrong' : undefined}
					class="{field} {wrong ? 'border-critical' : ''}"
				/>
			{:else if key === 'next'}
				<input id="pw-next" bind:value={next} type={show.next ? 'text' : 'password'} {autocomplete} aria-describedby="pw-rules" class={field} />
			{:else}
				<input id="pw-again" bind:value={again} type={show.again ? 'text' : 'password'} {autocomplete} class={field} />
			{/if}
			<button
				type="button"
				onclick={() => (show[key] = !show[key])}
				aria-label={t('login_show')}
				aria-pressed={show[key]}
				class="absolute inset-y-0 right-0 grid w-12 place-items-center rounded-sm text-ink-muted transition-colors duration-(--dur-base) ease-(--ease-out) hover:text-ink"
			>
				<HugeiconsIcon icon={show[key] ? ViewOffSlashIcon : ViewIcon} size={20} strokeWidth={1.5} />
			</button>
		</div>
		{#if key === 'current' && wrong}<p id="pw-wrong" class="body-sm text-critical">{t('pw_wrong')}</p>{/if}
	</div>
{/snippet}

<section class="vc-frame flex min-h-[calc(100dvh-var(--layout-nav-h)-var(--bottom-nav-h))] flex-col items-center py-6">
	<div class="flex w-full max-w-[440px] flex-col gap-6">
		<a href="/preview/me/settings" class="label -ml-1 flex h-11 w-fit items-center gap-1 rounded-sm px-1 text-ink-muted transition-colors duration-(--dur-base) ease-(--ease-out) hover:text-ink">
			<HugeiconsIcon icon={ArrowLeft01Icon} size={20} strokeWidth={1.5} />
			{t('me_settings')}
		</a>

		{#if done}
			<div role="status" class="flex flex-col items-center gap-3 py-16 text-center">
				<span class="grid size-14 place-items-center rounded-full bg-brand-tint text-brand-ink">
					<HugeiconsIcon icon={CheckmarkCircle02Icon} size={28} strokeWidth={1.5} />
				</span>
				<p class="heading-sm">{t('pw_changed')}</p>
				<p class="body-sm text-ink-muted">{t('pw_changed_body')}</p>
			</div>
		{:else}
			<div class="flex flex-col gap-1">
				<h1 class="heading-lg">{t('pw_title')}</h1>
				<p class="body-sm text-ink-muted">{t('pw_sub')}</p>
			</div>

			<form onsubmit={submit} novalidate class="flex flex-col gap-5">
				{@render pw('current', t('pw_current'), 'current-password')}
				<div class="border-t border-line"></div>
				{@render pw('next', t('pw_new'), 'new-password')}
				{@render pw('again', t('pw_again'), 'new-password')}

				<!-- The rules, ticked off as they are met -->
				<ul id="pw-rules" class="flex flex-col gap-2">
					{#each rules as r (r.label)}
						<li class="body-sm flex items-center gap-2 {r.ok ? 'text-ink' : 'text-ink-muted'}">
							<span
								aria-hidden="true"
								class="grid size-5 shrink-0 place-items-center rounded-full transition-colors duration-(--dur-base) ease-(--ease-out) {r.ok ? 'bg-positive text-ground' : 'border border-line-control'}"
							>
								{#if r.ok}<HugeiconsIcon icon={Tick02Icon} size={12} strokeWidth={2.5} />{/if}
							</span>
							{r.label}
							<span class="sr-only">{r.ok ? t('pw_rule_ok') : t('pw_rule_todo')}</span>
						</li>
					{/each}
				</ul>

				<button type="submit" disabled={!valid} class="vc-btn vc-btn--primary mt-1 w-full">{t('pw_save')}</button>
			</form>
		{/if}
	</div>
</section>
