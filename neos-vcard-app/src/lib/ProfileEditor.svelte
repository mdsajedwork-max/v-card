<script lang="ts">
	// Edit profile: works on a copy, so Cancel just drops it and Save replaces the profile. Name and
	// occupation are required, and every link needs an address. Who can see each part is set on the
	// profile rows, not here. addLink: open with a new empty link ready to fill in. creating: a new
	// profile (empty or a copy) to fill in; Save adds it and makes it active.
	// Layout: flat sections on the off-white band, split by hairlines (no boxes inside boxes); the basic
	// info section sits on the white card surface because it matters most. Edge to edge on phones.
	import { onMount, tick } from 'svelte';
	import { HugeiconsIcon } from '@hugeicons/svelte';
	import { ArrowDown01Icon, Delete02Icon, PlusSignIcon, Search01Icon } from '@hugeicons/core-free-icons';
	import { kindLabel } from '#lib/ProfileView.svelte';
	import PhotoPicker from '#lib/PhotoPicker.svelte';
	import { i18n, t } from '#lib/i18n.svelte.js';
	import { KINDS, LINK_KINDS, type LinkKind } from '#lib/links.js';
	import type { Link } from '#lib/profile.svelte.js';
	import { addProfile, canPick, save, shown, togglePrimary, type Mine } from '#lib/profile.svelte.js';

	// onsaved: told the new profile's id after Save (adding gear ties the gear to it)
	let { onclose, onsaved, addLink = false, creating }: { onclose: () => void; onsaved?: (id: string) => void; addLink?: boolean; creating?: Mine } = $props();

	const BIO = 160;
	// A copy taken once when the editor opens: later changes elsewhere must not reset what is being typed
	// svelte-ignore state_referenced_locally
	const draft = $state<Mine>(creating ?? ($state.snapshot(shown()) as Mine));
	const valid = $derived(!!draft.name.trim() && !!draft.occupation.trim() && draft.links.every((l) => l.value.trim()));
	const bioLeft = $derived(t('chars_left').replace('{n}', (BIO - draft.bio.length).toLocaleString(i18n.lang === 'bn' ? 'bn-BD' : 'en')));
	// Main contact buttons: any filled-in contact item or link; once two are ticked the rest lock
	const choices = $derived<[string, string][]>(
		(
			[
				[draft.phone, 'phone', t('field_phone')],
				[draft.phone, 'whatsapp', t('whatsapp')],
				[draft.email, 'email', t('email')],
				[draft.address.area + draft.address.city, 'address', t('field_address')],
				...draft.links.map((l) => [l.value, l.id, kindLabel(l.kind, l.label)])
			] as [string, string, string][]
		)
			.filter(([value]) => value.trim())
			.map(([, key, name]) => [key, name])
	);
	let form: HTMLFormElement;
	let first: HTMLInputElement;
	let seq = 0;
	// Link type is a search over every known app and site, open for one link at a time; a new link
	// opens with it. Search matches the name, its translation and aliases (twitter finds X). A search
	// with no exact match also offers itself as an Other link with that name, so any service works.
	let picking = $state<string | null>(null);
	let q = $state('');
	const found = $derived.by(() => {
		const s = q.trim().toLowerCase();
		return s ? LINK_KINDS.filter((k) => `${kindLabel(k)} ${KINDS[k].label} ${k} ${KINDS[k].alias ?? ''}`.toLowerCase().includes(s)) : LINK_KINDS;
	});
	const exact = $derived(found.some((k) => kindLabel(k).toLowerCase() === q.trim().toLowerCase()));

	async function openPicker(id: string | null) {
		picking = id;
		q = '';
		await tick();
		if (id) form.querySelector<HTMLInputElement>(`[data-picker="${id}"] input`)?.focus();
	}

	// New links are Public until changed on the profile
	function add() {
		const id = `new-${Date.now()}-${seq++}`;
		draft.links.push({ id, kind: 'website', value: '', label: '', vis: 'public' });
		openPicker(id);
	}

	// Choosing sets the type (and for a custom one, its name), closes the search and moves on to the address
	async function pick(l: Link, k: LinkKind, label = '') {
		l.kind = k;
		if (k === 'other') l.label = label;
		picking = null;
		await tick();
		document.getElementById(k === 'other' && !label ? `link-label-${l.id}` : `link-${l.id}`)?.focus();
	}
	// Enter picks the first result (or the custom one) instead of submitting the form
	function searchKey(e: KeyboardEvent, l: Link) {
		if (e.key !== 'Enter') return;
		e.preventDefault();
		if (found.length) pick(l, found[0]);
		else if (q.trim()) pick(l, 'other', q.trim());
	}

	onMount(() => (addLink ? add() : first.focus()));

	function submit(e: SubmitEvent) {
		e.preventDefault();
		if (!valid) return;
		const next: Mine = {
			...draft,
			name: draft.name.trim(),
			occupation: draft.occupation.trim(),
			label: draft.label.trim() || draft.occupation.trim(),
			links: draft.links.map((l) => ({ ...l, value: l.value.trim(), label: l.label.trim() })),
			// Drop picks whose item was emptied or whose link was removed
			primary: draft.primary.filter((k) => choices.some(([key]) => key === k))
		};
		if (creating && addProfile(next)) onsaved?.(next.id);
		else save(next);
		onclose();
	}

	const TYPES = ['type_work', 'type_personal', 'type_student', 'type_business', 'type_freelance', 'type_creator'] as const;
	const field =
		'h-11 w-full min-w-0 rounded-sm border border-line-control bg-ground px-3 text-ink placeholder:text-ink-subtle focus:border-brand-ink focus:ring-4 focus:ring-brand-tint-strong focus:outline-none';
	const labelCls = 'caption text-ink-muted';
	const sectionCls = 'flex flex-col gap-4 border-t border-line px-(--layout-gutter) py-6 nav:px-5';
	const titleCls = 'label text-ink';
</script>

<form
	bind:this={form}
	onsubmit={submit}
	aria-label={creating ? t('new_profile') : t('edit_profile')}
	class="-mx-(--layout-gutter) flex flex-col overflow-hidden bg-ground-alt nav:mx-0 nav:rounded-md"
>
	<h2 class="heading-sm px-(--layout-gutter) py-5 nav:px-5">{creating ? t('new_profile') : t('edit_profile')}</h2>

	<!-- Basic info: the important section, on the white card surface -->
	<section class="{sectionCls} bg-surface-card">
		<div class="flex flex-col gap-2">
			<span id="p-photo-label" class={labelCls}>{t('photo')}</span>
			<PhotoPicker id="p-photo" bind:face={draft.face} />
		</div>
		<div class="flex flex-col gap-2">
			<label for="p-name" class={labelCls}>{t('col_name')} ({t('required')})</label>
			<input id="p-name" bind:this={first} bind:value={draft.name} required autocomplete="name" class={field} />
		</div>
		<div class="flex flex-col gap-2">
			<label for="p-occupation" class={labelCls}>{t('col_occupation')} ({t('required')})</label>
			<input id="p-occupation" bind:value={draft.occupation} required autocomplete="organization-title" class={field} />
		</div>
		<!-- What this profile is for (Work, Personal, ...): only the user sees it, in the profile switcher.
		     Type anything, or tap a suggestion to fill it in. -->
		<div class="flex flex-col gap-2">
			<label for="p-type" class={labelCls}>{t('profile_type')}</label>
			<input id="p-type" bind:value={draft.label} maxlength="24" autocomplete="off" aria-describedby="p-type-hint" class={field} />
			<div class="flex flex-wrap gap-2">
				{#each TYPES as k (k)}
					{@const name = t(k)}
					<button
						type="button"
						aria-pressed={draft.label === name}
						onclick={() => (draft.label = name)}
						class="caption inline-flex h-8 items-center rounded-sm border border-line px-3 text-ink-muted transition-colors duration-(--dur-base) ease-(--ease-out) hover:text-ink aria-pressed:border-transparent aria-pressed:bg-brand-tint aria-pressed:text-brand-ink"
					>
						{name}
					</button>
				{/each}
			</div>
			<p id="p-type-hint" class="caption text-ink-muted">{t('profile_type_hint')}</p>
		</div>
		<div class="flex flex-col gap-2">
			<label for="p-bio" class={labelCls}>{t('field_bio')}</label>
			<textarea
				id="p-bio"
				bind:value={draft.bio}
				maxlength={BIO}
				rows="3"
				aria-describedby="p-bio-left"
				class="field-sizing-content block min-h-20 w-full resize-none rounded-sm border border-line-control bg-ground px-3 py-2.5 text-ink focus:border-brand-ink focus:ring-4 focus:ring-brand-tint-strong focus:outline-none"
			></textarea>
			<p id="p-bio-left" class="caption text-right text-ink-muted tabular-nums">{bioLeft}</p>
		</div>
	</section>

	<section class={sectionCls}>
		<h3 class={titleCls}>{t('col_contact')}</h3>
		<div class="grid gap-4 sm:grid-cols-2">
			<div class="flex flex-col gap-2">
				<label for="p-phone" class={labelCls}>{t('field_phone')}</label>
				<input id="p-phone" type="tel" bind:value={draft.phone} autocomplete="tel" class={field} />
			</div>
			<div class="flex flex-col gap-2">
				<label for="p-email" class={labelCls}>{t('email')}</label>
				<input id="p-email" type="email" bind:value={draft.email} autocomplete="email" class={field} />
			</div>
			<div class="flex flex-col gap-2">
				<label for="p-area" class={labelCls}>{t('field_area')}</label>
				<input id="p-area" bind:value={draft.address.area} autocomplete="address-line1" class={field} />
			</div>
			<div class="flex flex-col gap-2">
				<label for="p-city" class={labelCls}>{t('col_city')}</label>
				<input id="p-city" bind:value={draft.address.city} autocomplete="address-level2" class={field} />
			</div>
		</div>
	</section>

	<fieldset class={sectionCls}>
		<legend class="{titleCls} float-left mb-0 w-full">{t('links_title')}</legend>
		{#each draft.links as l, i (l.id)}
			<div class="flex flex-col gap-2 border-b border-line pb-4 last-of-type:border-b-0">
				<div class="flex gap-2">
					<button
						type="button"
						aria-expanded={picking === l.id}
						aria-controls="picker-{l.id}"
						aria-label="{t('link_type')} {i + 1}: {kindLabel(l.kind, l.label)}"
						onclick={() => openPicker(picking === l.id ? null : l.id)}
						class="{field} flex cursor-pointer items-center gap-3 text-left"
					>
						<HugeiconsIcon icon={KINDS[l.kind].icon} size={20} strokeWidth={1.5} />
						<span class="label min-w-0 flex-1 truncate">{kindLabel(l.kind, l.label)}</span>
						<span class="grid text-ink-muted"><HugeiconsIcon icon={ArrowDown01Icon} size={20} strokeWidth={1.5} /></span>
					</button>
					<button
						type="button"
						aria-label="{t('remove_link')}: {kindLabel(l.kind, l.label)}"
						onclick={() => draft.links.splice(i, 1)}
						class="grid size-11 shrink-0 place-items-center rounded-sm text-ink-muted transition-colors duration-(--dur-base) ease-(--ease-out) hover:bg-surface-sunken hover:text-ink"
					>
						<HugeiconsIcon icon={Delete02Icon} size={20} strokeWidth={1.5} />
					</button>
				</div>
				{#if picking === l.id}
					<div id="picker-{l.id}" data-picker={l.id} role="group" aria-label="{t('link_type')} {i + 1}" class="flex flex-col gap-2 rounded-sm border border-line p-2">
						<div class="relative">
							<span class="pointer-events-none absolute inset-y-0 left-3 grid place-items-center text-ink-muted">
								<HugeiconsIcon icon={Search01Icon} size={20} strokeWidth={1.5} />
							</span>
							<input
								type="search"
								bind:value={q}
								onkeydown={(e) => searchKey(e, l)}
								aria-label={t('link_search')}
								placeholder={t('link_search')}
								autocomplete="off"
								class="{field} pl-11"
							/>
						</div>
						<ul class="grid max-h-64 overflow-y-auto sm:grid-cols-2">
							{#each found as k (k)}
								<li>
									<button
										type="button"
										aria-pressed={l.kind === k}
										onclick={() => pick(l, k)}
										class="label flex h-11 w-full items-center gap-3 rounded-sm px-2 text-left text-ink transition-colors duration-(--dur-base) ease-(--ease-out) hover:bg-brand-tint hover:text-brand-ink aria-pressed:bg-brand-tint aria-pressed:text-brand-ink"
									>
										<HugeiconsIcon icon={KINDS[k].icon} size={20} strokeWidth={1.5} />
										<span class="truncate">{kindLabel(k)}</span>
									</button>
								</li>
							{/each}
							{#if q.trim() && !exact}
								<li class="sm:col-span-2">
									<button
										type="button"
										onclick={() => pick(l, 'other', q.trim())}
										class="label flex h-11 w-full items-center gap-3 rounded-sm px-2 text-left text-brand-ink transition-colors duration-(--dur-base) ease-(--ease-out) hover:bg-brand-tint"
									>
										<HugeiconsIcon icon={KINDS.other.icon} size={20} strokeWidth={1.5} />
										<span class="truncate">{t('link_custom').replace('{q}', q.trim())}</span>
									</button>
								</li>
							{/if}
						</ul>
					</div>
				{/if}
				{#if l.kind === 'other'}
					<input id="link-label-{l.id}" bind:value={l.label} aria-label="{t('link_label')} {i + 1}" placeholder={t('link_label')} class={field} />
				{/if}
				<input id="link-{l.id}" bind:value={l.value} required aria-label="{t('handle_or_url')} {i + 1}" placeholder={t('handle_or_url')} autocomplete="off" class={field} />
			</div>
		{/each}
		<button type="button" onclick={add} class="vc-btn vc-btn--secondary w-full sm:w-fit">
			<HugeiconsIcon icon={PlusSignIcon} size={20} strokeWidth={1.5} />
			{t('add_link')}
		</button>
	</fieldset>

	{#if choices.length}
		<fieldset aria-describedby="p-primary-hint" class={sectionCls}>
			<legend class="{titleCls} float-left mb-0 w-full">{t('main_contacts')}</legend>
			<p id="p-primary-hint" class="body-sm text-ink-muted">{t('main_contacts_hint')}</p>
			<div class="flex flex-wrap gap-2">
				{#each choices as [key, name] (key)}
					{@const open = canPick(key, draft)}
					<label
						class="caption inline-flex h-9 items-center rounded-sm border border-line px-3 text-ink-muted transition-colors duration-(--dur-base) ease-(--ease-out) has-[:checked]:border-transparent has-[:checked]:bg-brand-tint has-[:checked]:text-brand-ink has-[:disabled]:opacity-40 has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-(--focus-ring) {open
							? 'cursor-pointer hover:text-ink'
							: 'cursor-default'}"
					>
						<input
							type="checkbox"
							class="sr-only"
							checked={draft.primary.includes(key)}
							disabled={!open}
							onchange={() => togglePrimary(key, draft)}
						/>
						{name}
					</label>
				{/each}
			</div>
		</fieldset>
	{/if}

	<!-- Fixed to the bottom like the preview bar (the layout keeps room for it); still inside the form so Save submits -->
	<div class="fixed inset-x-0 bottom-0 z-20 border-t border-line bg-ground pb-[env(safe-area-inset-bottom)]">
		<div class="vc-frame grid grid-cols-2 gap-2 py-3 nav:flex nav:justify-center">
			<button type="submit" disabled={!valid} class="vc-btn vc-btn--primary w-full nav:w-auto">{t('save')}</button>
			<button type="button" onclick={onclose} class="vc-btn vc-btn--secondary w-full nav:w-auto">{t('cancel')}</button>
		</div>
	</div>
</form>
