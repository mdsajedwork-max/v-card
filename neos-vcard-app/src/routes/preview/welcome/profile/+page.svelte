<script lang="ts">
	// Onboarding, last step (after Add a gear, added or skipped): the basics of the active profile, name,
	// occupation, phone, city and a short bio, prefilled with what is there. Name and occupation are
	// required (as in Edit profile); a problem shows beside its field and focus goes to the first. Save
	// and finish, or Skip, opens Home. A profile that already has name, occupation, phone and city skips
	// this step and goes straight to Home.
	import { onMount } from 'svelte';
	import { goto } from '$app/navigation';
	import PhotoPicker from '#lib/PhotoPicker.svelte';
	import SkipLink from '#lib/SkipLink.svelte';
	import { i18n, t } from '#lib/i18n.svelte.js';
	import { profile } from '#lib/profile.svelte.js';

	const BIO = 160;
	let name = $state(profile.name);
	let occupation = $state(profile.occupation);
	let phone = $state(profile.phone);
	let city = $state(profile.address.city);
	let bio = $state(profile.bio);
	let face = $state(profile.face);
	let errors = $state<Record<string, string>>({});
	let ready = $state(false);
	let form = $state<HTMLFormElement>();

	const bioLeft = $derived(t('chars_left').replace('{n}', (BIO - bio.length).toLocaleString(i18n.lang === 'bn' ? 'bn-BD' : 'en')));

	onMount(() => {
		if ([profile.name, profile.occupation, profile.phone, profile.address.city].every((v) => v.trim())) goto('/preview', { replaceState: true });
		else ready = true;
	});

	function submit(ev: SubmitEvent) {
		ev.preventDefault();
		const e: Record<string, string> = {};
		if (!name.trim()) e.name = t('reg_name_needed');
		if (!occupation.trim()) e.occupation = t('onb_occupation_needed');
		errors = e;
		const first = Object.keys(e)[0];
		if (first) return form?.querySelector<HTMLElement>(`#ob-${first}`)?.focus();
		Object.assign(profile, { name: name.trim(), occupation: occupation.trim(), phone: phone.trim(), bio: bio.trim(), face });
		profile.address.city = city.trim();
		goto('/preview', { replaceState: true });
	}

	const field =
		'h-12 w-full min-w-0 rounded-sm border border-line-control bg-ground px-3 text-ink placeholder:text-ink-subtle focus:border-brand-ink focus:ring-4 focus:ring-brand-tint-strong focus:outline-none aria-invalid:border-critical';
	const labelCls = 'caption text-ink-muted';
</script>

{#snippet problem(k: string)}
	{#if errors[k]}<p id="ob-{k}-err" class="body-sm text-critical">{errors[k]}</p>{/if}
{/snippet}

<svelte:head><title>{t('onb_profile_title').replace(/[.।]$/, '')} · V Card</title></svelte:head>

{#if ready}
	<section class="vc-frame flex min-h-dvh flex-col items-center pt-[env(safe-area-inset-top)] pb-[calc(24px+env(safe-area-inset-bottom))]">
		<div class="flex w-full max-w-[400px] flex-1 flex-col">
			<header class="flex h-14 items-center justify-end"><SkipLink href="/preview" /></header>

			<div class="flex flex-1 flex-col justify-center gap-6 py-6">
				<h1 class="heading-lg">{t('onb_profile_title')} <span class="text-ink-muted">{t('onb_profile_sub')}</span></h1>

				<form bind:this={form} onsubmit={submit} novalidate class="flex flex-col gap-4">
					<div class="flex flex-col gap-2">
						<span class={labelCls}>{t('photo')}</span>
						<PhotoPicker id="ob-photo" bind:face />
					</div>
					<div class="flex flex-col gap-2">
						<label for="ob-name" class={labelCls}>{t('col_name')} ({t('required')})</label>
						<input id="ob-name" bind:value={name} required autocomplete="name" aria-invalid={!!errors.name} aria-describedby={errors.name ? 'ob-name-err' : undefined} class={field} />
						{@render problem('name')}
					</div>
					<div class="flex flex-col gap-2">
						<label for="ob-occupation" class={labelCls}>{t('col_occupation')} ({t('required')})</label>
						<input id="ob-occupation" bind:value={occupation} required autocomplete="organization-title" aria-invalid={!!errors.occupation} aria-describedby={errors.occupation ? 'ob-occupation-err' : undefined} class={field} />
						{@render problem('occupation')}
					</div>
					<div class="flex flex-col gap-2">
						<label for="ob-phone" class={labelCls}>{t('field_phone')}</label>
						<input id="ob-phone" type="tel" bind:value={phone} autocomplete="tel" inputmode="tel" class={field} />
					</div>
					<div class="flex flex-col gap-2">
						<label for="ob-city" class={labelCls}>{t('col_city')}</label>
						<input id="ob-city" bind:value={city} autocomplete="address-level2" class={field} />
					</div>
					<div class="flex flex-col gap-2">
						<label for="ob-bio" class={labelCls}>{t('field_bio')}</label>
						<textarea
							id="ob-bio"
							bind:value={bio}
							maxlength={BIO}
							rows="3"
							aria-describedby="ob-bio-left"
							class="field-sizing-content block min-h-20 w-full resize-none rounded-sm border border-line-control bg-ground px-3 py-2.5 text-ink focus:border-brand-ink focus:ring-4 focus:ring-brand-tint-strong focus:outline-none"
						></textarea>
						<p id="ob-bio-left" class="caption text-right text-ink-muted tabular-nums">{bioLeft}</p>
					</div>
					<button type="submit" class="vc-btn vc-btn--primary mt-1 w-full">{t('onb_profile_save')}</button>
				</form>
			</div>
		</div>
	</section>
{/if}
