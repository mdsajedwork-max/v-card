<script lang="ts">
	// Profile: the signed-in admin's name, email, phone and photo (shown in the top bar) and their role.
	// Edits a copy; Save checks it and writes it to the profile.
	import { t } from '#lib/i18n.svelte.js';
	import { photoOk, validateProfile, PHOTO } from '#lib/settings.ts';
	import { profile } from '#lib/settings.svelte.js';
	import SettingGroup from '#lib/SettingGroup.svelte';
	import SettingRow from '#lib/SettingRow.svelte';
	import TextField from '#lib/TextField.svelte';

	let draft = $state({ ...profile });
	let tried = $state(false);
	let photoError = $state('');
	let saved = $state('');
	const errors = $derived(validateProfile(draft));
	const message = { required: 'err_required', email: 'err_email', phone: 'err_phone' } as const;
	const err = (f: keyof typeof errors) => (tried && errors[f] ? t(message[errors[f]!]) : '');
	const initials = $derived(draft.name.split(/\s+/).filter(Boolean).slice(0, 2).map((w) => w[0]).join('').toUpperCase());

	let file = $state<HTMLInputElement>();
	function pick(f?: File) {
		if (!f) return;
		if (!photoOk(f)) {
			photoError = t('err_photo');
			return;
		}
		photoError = '';
		draft.photo = URL.createObjectURL(f);
	}
	function save() {
		tried = true;
		saved = '';
		if (Object.keys(errors).length) return;
		Object.assign(profile, $state.snapshot(draft));
		saved = t('saved');
	}
</script>

<svelte:head>
	<title>{t('set_profile')} · {t('settings')} · {t('app')}</title>
</svelte:head>

<form
	novalidate
	onsubmit={(e) => {
		e.preventDefault();
		save();
	}}
	class="flex flex-col gap-(--section-gap) py-(--page-pad)"
>
	<h1 class="heading-lg text-ink">{t('set_profile')}</h1>

	<SettingGroup id="g-account" title={t('sg_account')}>
		<SettingRow id="photo" name={t('f_photo')} hint={t('photo_hint')}>
			<div class="flex items-center gap-3">
				{#if draft.photo}
					<img src={draft.photo} alt="" class="size-12 rounded-full border border-line object-cover" />
				{:else}
					<span aria-hidden="true" class="label grid size-12 place-items-center rounded-full bg-brand-tint text-brand-ink">{initials}</span>
				{/if}
				<button type="button" onclick={() => file?.click()} class="label h-9 rounded-sm border border-line-control px-3 text-brand-ink hover:bg-brand-tint">{t('photo_choose')}</button>
				{#if draft.photo}<button type="button" onclick={() => (draft.photo = null)} class="label h-9 rounded-sm px-3 text-ink-muted hover:bg-surface-sunken hover:text-critical">{t('photo_remove')}</button>{/if}
				<input bind:this={file} type="file" accept={PHOTO.types.join(',')} tabindex="-1" aria-hidden="true" class="sr-only" onchange={(e) => (pick(e.currentTarget.files?.[0]), (e.currentTarget.value = ''))} />
			</div>
			{#if photoError}<span aria-live="polite" class="caption text-critical">{photoError}</span>{/if}
		</SettingRow>
		<SettingRow id="role" name={t('f_role')}>
			<span class="label rounded-sm bg-brand-tint px-2 py-1 text-brand-ink">{t('role_owner')}</span>
		</SettingRow>
	</SettingGroup>

	<SettingGroup id="g-contact" title={t('sg_contact')} pad>
		<div class="grid gap-4 sm:grid-cols-2">
			<div class="sm:col-span-2"><TextField id="p-name" label={t('f_name')} bind:value={draft.name} error={err('name')} /></div>
			<TextField id="p-email" label={t('f_email')} type="email" inputmode="email" bind:value={draft.email} error={err('email')} />
			<TextField id="p-phone" label={t('f_phone')} type="tel" inputmode="tel" bind:value={draft.phone} error={err('phone')} />
		</div>
	</SettingGroup>

	<div class="flex items-center justify-end gap-4 border-t border-line pt-6">
		<span aria-live="polite" class="body-sm text-positive">{saved}</span>
		<button type="submit" class="label h-11 rounded-sm bg-brand px-5 text-on-brand transition-[background-color,transform] duration-(--dur-fast) ease-(--ease-out) hover:bg-brand-hover active:scale-[0.98]">{t('save')}</button>
	</div>
</form>
