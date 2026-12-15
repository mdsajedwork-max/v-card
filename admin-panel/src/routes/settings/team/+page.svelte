<script lang="ts">
	// Team & roles: the admins with their roles (the Owner is fixed), invitations, removal after confirming,
	// what each role sees, and Preview as role, which hides the sidebar sections that role cannot open.
	import { HugeiconsIcon } from '@hugeicons/svelte';
	import { CheckmarkCircle02Icon, Delete02Icon } from '@hugeicons/core-free-icons';
	import { i18n, t, type Key } from '#lib/i18n.svelte.js';
	import { canEditAdmin, canSee, ROLES, SECTIONS, validateInvite, type Admin, type Role } from '#lib/settings.ts';
	import { adminView, team } from '#lib/settings.svelte.js';
	import Segmented from '#lib/Segmented.svelte';
	import SettingGroup from '#lib/SettingGroup.svelte';

	const loc = $derived(i18n.lang === 'bn' ? 'bn-BD' : 'en-US');
	const when = $derived(new Intl.DateTimeFormat(loc, { month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' }));
	const admins = $derived(team.admins.map(adminView));
	const sectionName: Record<string, Key> = {
		'/dashboard': 'dashboard',
		'/products': 'products',
		'/feed': 'feed',
		'/orders': 'orders',
		'/finance': 'finance',
		'/settings': 'settings'
	};

	let email = $state('');
	let role = $state<Role>('support');
	let inviteError = $state('');
	function invite() {
		const e = validateInvite(email, admins);
		if (e) {
			inviteError = t(e === 'email' ? 'err_email' : 'err_exists');
			return;
		}
		inviteError = '';
		team.admins.push({ id: `a-${Date.now().toString(36)}`, name: email.trim().split('@')[0], email: email.trim(), role, status: 'invited', last: null });
		email = '';
	}

	let ask = $state<HTMLDialogElement>();
	let leaving = $state<Admin | null>(null);
	function confirmRemove() {
		if (leaving && canEditAdmin(leaving)) team.admins = team.admins.filter((a) => a.id !== leaving!.id);
		leaving = null;
		ask?.close();
	}
	const previewOptions = $derived([{ v: 'none', label: t('preview_none') }, ...ROLES.filter((r) => r !== 'owner').map((r) => ({ v: r, label: t(`role_${r}`) }))]);
</script>

<svelte:head>
	<title>{t('set_team')} · {t('settings')} · {t('app')}</title>
</svelte:head>

<div class="flex flex-col gap-(--section-gap) py-(--page-pad)">
	<h1 class="heading-lg text-ink">{t('set_team')}</h1>

	<SettingGroup id="g-admins" title={t('admins')} desc={t('owner_fixed')}>
		<table class="w-full text-left [&_tr>*:first-child]:pl-5 [&_tr>*:last-child]:pr-5 [&_tbody_tr:last-child]:border-b-0">
			<thead>
				<tr class="caption border-b border-line text-ink-muted">
					<th scope="col" class="py-2 font-medium">{t('col_name')}</th>
					<th scope="col" class="py-2 font-medium">{t('col_role')}</th>
					<th scope="col" class="hidden py-2 font-medium md:table-cell">{t('col_last')}</th>
					<th scope="col" class="py-2"><span class="sr-only">{t('remove')}</span></th>
				</tr>
			</thead>
			<tbody>
				{#each admins as a, i (a.id)}
					<tr class="border-b border-line">
						<th scope="row" class="py-3 font-normal">
							<span class="label block text-ink">{a.name}</span>
							<span class="caption text-ink-subtle">{a.email}</span>
						</th>
						<td class="py-3">
							{#if canEditAdmin(a)}
								<select
									value={a.role}
									aria-label="{t('col_role')}: {a.name}"
									onchange={(e) => (team.admins[i].role = e.currentTarget.value as Role)}
									class="label h-9 rounded-sm border border-line-control bg-surface-card pr-8 pl-2 text-ink"
								>
									{#each ROLES.filter((r) => r !== 'owner') as r (r)}<option value={r}>{t(`role_${r}`)}</option>{/each}
								</select>
							{:else}
								<span class="label rounded-sm bg-brand-tint px-2 py-1 text-brand-ink" title={t('owner_fixed')}>{t('role_owner')}</span>
							{/if}
						</td>
						<td class="body-sm hidden py-3 text-ink-muted tabular-nums md:table-cell">
							{a.status === 'invited' ? t('status_invited') : a.last ? when.format(a.last) : '–'}
						</td>
						<td class="py-3 text-right">
							{#if canEditAdmin(a)}
								<button type="button" aria-label="{t('remove')}: {a.name}" onclick={() => ((leaving = a), ask?.showModal())} class="grid size-9 place-items-center rounded-sm text-ink-subtle hover:bg-surface-sunken hover:text-critical">
									<HugeiconsIcon icon={Delete02Icon} size={18} strokeWidth={1.5} />
								</button>
							{/if}
						</td>
					</tr>
				{/each}
			</tbody>
		</table>

		<form
			novalidate
			onsubmit={(e) => {
				e.preventDefault();
				invite();
			}}
			class="flex flex-col gap-2 border-t border-line p-5"
		>
			<span class="label text-ink">{t('invite_title')}</span>
			<div class="flex flex-wrap items-end gap-3">
				<label class="flex min-w-0 flex-1 flex-col gap-1 sm:max-w-sm">
					<span class="caption text-ink-muted">{t('invite_email')}</span>
					<input type="email" inputmode="email" bind:value={email} aria-invalid={!!inviteError} class="label h-10 rounded-sm border bg-surface-card px-3 text-ink {inviteError ? 'border-critical' : 'border-line-control'}" />
				</label>
				<label class="flex flex-col gap-1">
					<span class="caption text-ink-muted">{t('col_role')}</span>
					<select bind:value={role} class="label h-10 rounded-sm border border-line-control bg-surface-card pr-8 pl-3 text-ink">
						{#each ROLES.filter((r) => r !== 'owner') as r (r)}<option value={r}>{t(`role_${r}`)}</option>{/each}
					</select>
				</label>
				<button type="submit" class="label h-10 rounded-sm bg-brand px-4 text-on-brand hover:bg-brand-hover active:scale-[0.98]">{t('invite')}</button>
			</div>
			{#if inviteError}<span aria-live="polite" class="caption text-critical">{inviteError}</span>{/if}
		</form>
	</SettingGroup>

	<!-- Which sections each role can open -->
	<SettingGroup id="g-access" title={t('role_table')}>
		<div class="overflow-x-auto">
			<table class="w-full min-w-[560px] text-left [&_tr>*:first-child]:pl-5 [&_tr>*:last-child]:pr-5 [&_tbody_tr:last-child]:border-b-0">
				<thead>
					<tr class="caption border-b border-line text-ink-muted">
						<th scope="col" class="py-2 font-medium"><span class="sr-only">{t('col_role')}</span></th>
						{#each SECTIONS as s (s)}<th scope="col" class="py-2 text-center font-medium">{t(sectionName[s])}</th>{/each}
					</tr>
				</thead>
				<tbody>
					{#each ROLES as r (r)}
						<tr class="border-b border-line">
							<th scope="row" class="label py-3 font-normal text-ink">{t(`role_${r}`)}</th>
							{#each SECTIONS as s (s)}
								<td class="py-3 text-center">
									{#if canSee(r, s)}
										<HugeiconsIcon icon={CheckmarkCircle02Icon} size={18} strokeWidth={1.5} class="mx-auto text-brand-ink" />
										<span class="sr-only">✓</span>
									{:else}
										<span aria-hidden="true" class="text-ink-subtle">–</span>
										<span class="sr-only">–</span>
									{/if}
								</td>
							{/each}
						</tr>
					{/each}
				</tbody>
			</table>
		</div>
	</SettingGroup>

	<SettingGroup id="g-preview" title={t('preview_role')} desc={t('preview_hint')} pad>
		<Segmented name="preview-role" labelledby="g-preview-title" describedby="g-preview-desc" options={previewOptions} value={team.preview ?? 'none'} onpick={(v) => (team.preview = v === 'none' ? null : (v as Role))} />
	</SettingGroup>
</div>

<dialog bind:this={ask} aria-labelledby="remove-title" class="m-auto w-[360px] max-w-[calc(100vw-2rem)] rounded-md border border-line bg-ground p-6 text-ink backdrop:bg-art-matte/40">
	<h2 id="remove-title" class="heading-sm text-ink">{t('remove_admin').replace('{name}', leaving?.name ?? '')}</h2>
	<div class="mt-6 flex justify-end gap-3">
		<button type="button" onclick={() => ((leaving = null), ask?.close())} class="label h-10 rounded-sm px-4 text-ink-muted hover:bg-surface-sunken hover:text-ink">{t('go_back')}</button>
		<button type="button" onclick={confirmRemove} class="label h-10 rounded-sm border border-critical px-4 text-critical hover:bg-surface-sunken">{t('remove')}</button>
	</div>
</dialog>
