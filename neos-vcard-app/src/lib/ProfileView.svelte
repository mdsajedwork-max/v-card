<script module lang="ts">
	import { t as tr } from '#lib/i18n.svelte.js';
	import { KINDS as K, type LinkKind } from '#lib/links.js';

	// A link's name: brand names as they are; generic kinds translated; Other uses its own label
	const GENERIC = { website: 'link_website', blog: 'link_blog', portfolio: 'link_portfolio', shop: 'link_shop', booking: 'link_booking' } as const;
	export const kindLabel = (kind: LinkKind, label = '') =>
		kind === 'other' ? label.trim() || tr('link_other') : kind in GENERIC ? tr(GENERIC[kind as keyof typeof GENERIC]) : K[kind].label;
</script>

<script lang="ts">
	// The owner's own profile on Me: header (cover, photo, name, occupation), bio, Contact rows and
	// Links rows, each part with its who-can-see menu. Rows: icon tile, label over value, aligned
	// control. The stranger's view is ProfilePreview; both share ProfileHeader and visible().
	import type { Snippet } from 'svelte';
	import { HugeiconsIcon } from '@hugeicons/svelte';
	import { CallIcon, Cancel01Icon, Edit02Icon, File01Icon, Location01Icon, Mail01Icon, PlusSignIcon, StarIcon, WhatsappIcon } from '@hugeicons/core-free-icons';
	import FeedPost from '#lib/FeedPost.svelte';
	import ProfileHeader from '#lib/ProfileHeader.svelte';
	import { SECTION_ICONS, sectionName } from '#lib/ProfileSections.svelte';
	import { SECTION_DEFS, SECTION_KEYS, type ProfileSection, type SectionKey } from '#lib/profile-sections.js';
	import { cardFor } from '#lib/gear.svelte.js';
	import { cvs } from '#lib/cv.svelte.js';
	import { feed } from '#lib/feed.svelte.js';
	import VisibilityMenu from '#lib/VisibilityMenu.svelte';
	import { telHref, waHref } from '#lib/contacts.js';
	import { t } from '#lib/i18n.svelte.js';
	import { href, KINDS, short } from '#lib/links.js';
	import { addressLine, canPick, profile, setVis, togglePrimary, visible, type Audience, type Field, type Link } from '#lib/profile.svelte.js';
	import { session } from '#lib/session.svelte.js';

	let { audience, onaddlink, actions, title }: { audience: Audience; onaddlink?: () => void; actions?: Snippet; title?: Snippet } = $props();

	const owner = $derived(audience === 'owner');

	// Owner tabs after the bio: Manage (main contacts, contact and link rows) and Your posts (this
	// profile's posts from the feed, newest first)
	type Tab = 'manage' | 'posts';
	let tab = $state<Tab>('manage');
	const tabs = $derived<[Tab, string][]>([
		['manage', t('tab_manage')],
		['posts', t('tab_posts')]
	]);
	const posts = $derived(feed.posts.filter((p) => p.author.profileId === profile.id));

	type Row = { key: string; item: Field | Link; icon: typeof CallIcon; label: string; text: string; href?: string; external?: boolean };

	const contact = $derived<Row[]>(
		(
			[
				{ key: 'phone', item: 'phone', icon: CallIcon, label: t('field_phone'), text: profile.phone, href: telHref(profile.phone) },
				{ key: 'whatsapp', item: 'whatsapp', icon: WhatsappIcon, label: t('whatsapp'), text: profile.phone, href: waHref(profile.phone), external: true },
				{ key: 'email', item: 'email', icon: Mail01Icon, label: t('email'), text: profile.email, href: `mailto:${profile.email}` },
				{ key: 'address', item: 'address', icon: Location01Icon, label: t('field_address'), text: addressLine() }
			] as Row[]
		).filter((r) => visible(r.item, audience))
	);
	const links = $derived<Row[]>(
		profile.links
			.filter((l) => visible(l, audience))
			.map((l) => {
				const url = href(l.kind, l.value);
				return { key: l.id, item: l, icon: KINDS[l.kind].icon, label: kindLabel(l.kind, l.label), text: short(url), href: url, external: true };
			})
	);

	// Profile sections on Manage: the ones this profile has (fixed order), and the rest for Add section
	const haveKeys = $derived(SECTION_KEYS.filter((k) => profile.sections[k]));
	const missing = $derived(SECTION_KEYS.filter((k) => !profile.sections[k]));
	let adding = $state(false);
	// One line: the first entry's title and organisation, or the first three items and "+N"
	const summary = (k: SectionKey, s: ProfileSection) => {
		if (SECTION_DEFS[k].kind === 'entries') return [s.entries[0]?.title, s.entries[0]?.org].filter(Boolean).join(', ');
		return s.items.slice(0, 3).join(', ') + (s.items.length > 3 ? ` +${s.items.length - 3}` : '');
	};

	const vis = (item: Field | Link) => (typeof item === 'string' ? profile.vis[item] : item.vis);
	// The starred rows, in pick order, repeated side by side under the bio so they can be seen and unstarred without scrolling
	const starred = $derived(profile.primary.map((k) => [...contact, ...links].find((r) => r.key === k)).filter((r): r is Row => !!r));
</script>

<!-- key: contact rows and links get the star that makes them a main contact button (up to two, the
     rest lock once two are on); the bio has none -->
{#snippet control(item: Field | Link, name: string, key?: string)}
	{#if owner}
		<div class="flex items-center gap-2">
			{#if key}
				{@const on = profile.primary.includes(key)}
				<button
					type="button"
					aria-label="{t('main_contact')}: {name}"
					aria-pressed={on}
					disabled={!canPick(key)}
					title={canPick(key) ? t('main_contact') : t('main_contacts_hint')}
					onclick={() => togglePrimary(key)}
					class="grid size-7 shrink-0 place-items-center rounded-sm border border-line text-ink-muted transition-colors duration-(--dur-base) ease-(--ease-out) hover:border-line-control hover:text-ink disabled:cursor-default disabled:opacity-40 disabled:hover:border-line disabled:hover:text-ink-muted aria-pressed:border-transparent aria-pressed:bg-brand-tint aria-pressed:text-brand-ink"
				>
					<HugeiconsIcon icon={StarIcon} size={14} strokeWidth={1.5} />
				</button>
			{/if}
			<VisibilityMenu value={vis(item)} {name} onpick={(v) => setVis(item, v)} />
		</div>
	{/if}
{/snippet}

{#snippet section(title: string, rows: Row[], footer?: Snippet)}
	<section class="flex flex-col">
		<h2 class="caption border-b border-line pb-2 text-ink-muted">{title}</h2>
		<ul>
			{#each rows as r (r.key)}
				<li class="grid grid-cols-[40px_minmax(0,1fr)_auto] items-center gap-3 border-b border-line py-3 last:border-b-0">
					<span aria-hidden="true" class="grid size-10 place-items-center rounded-sm border border-line text-ink-muted">
						<HugeiconsIcon icon={r.icon} size={20} strokeWidth={1.5} />
					</span>
					<div class="min-w-0">
						<p class="caption truncate text-ink-muted">{r.label}</p>
						{#if r.href}
							<a
								href={r.href}
								target={r.external ? '_blank' : undefined}
								rel={r.external ? 'noopener' : undefined}
								class="label block truncate rounded-sm text-ink transition-colors duration-(--dur-base) ease-(--ease-out) hover:text-brand-ink"
							>
								{r.text}
							</a>
						{:else}
							<p class="label truncate text-ink">{r.text}</p>
						{/if}
					</div>
					{@render control(r.item, r.label, r.key)}
				</li>
			{/each}
		</ul>
		{@render footer?.()}
	</section>
{/snippet}

<!-- The CV as the last Links row (opens the CV page; who-can-see and Edit on the right), or Create CV -->
{#snippet addLink()}
	{#if owner}
		{@const cv = cvs[profile.id]}
		{#if cv}
			<div class="grid grid-cols-[40px_minmax(0,1fr)_auto] items-center gap-3 border-t border-line py-3">
				<span aria-hidden="true" class="grid size-10 place-items-center rounded-sm border border-line text-ink-muted">
					<HugeiconsIcon icon={File01Icon} size={20} strokeWidth={1.5} />
				</span>
				<div class="min-w-0">
					<p class="caption truncate text-ink-muted">{t('cv')}</p>
					<a href="/preview/cv/{profile.id}" class="label block truncate rounded-sm text-ink transition-colors duration-(--dur-base) ease-(--ease-out) hover:text-brand-ink">
						{t(`cv_t_${cv.template}`)}
					</a>
				</div>
				<div class="flex items-center gap-2">
					<a href="/preview/cv/{profile.id}/edit" aria-label={t('cv_edit')} title={t('cv_edit')} class="grid size-7 place-items-center rounded-sm border border-line text-ink-muted transition-colors duration-(--dur-base) ease-(--ease-out) hover:border-line-control hover:text-ink">
						<HugeiconsIcon icon={Edit02Icon} size={14} strokeWidth={1.5} />
					</a>
					<VisibilityMenu value={cv.vis} name={t('cv')} onpick={(v) => (cv.vis = v)} />
				</div>
			</div>
		{:else}
			<a href="/preview/cv/{profile.id}/edit" class="flex items-center gap-3 border-t border-line py-3 text-left">
				<span aria-hidden="true" class="grid size-10 place-items-center rounded-sm border border-dashed border-line-control text-brand-ink">
					<HugeiconsIcon icon={File01Icon} size={20} strokeWidth={1.5} />
				</span>
				<span class="flex min-w-0 flex-col">
					<span class="label text-brand-ink">{t('cv_create')}</span>
					<span class="caption text-ink-muted">{t('cv_create_hint')}</span>
				</span>
			</a>
		{/if}
	{/if}
	{#if owner && onaddlink}
		<button
			type="button"
			onclick={onaddlink}
			class="label mt-1 flex h-11 w-fit items-center gap-2 rounded-sm px-1 text-brand-ink transition-colors duration-(--dur-base) ease-(--ease-out) hover:text-ink"
		>
			<HugeiconsIcon icon={PlusSignIcon} size={20} strokeWidth={1.5} />
			{t('add_link')}
		</button>
	{/if}
{/snippet}

<div class="flex flex-col gap-8">
	<div>
		<ProfileHeader {audience} {actions} {title} tag={owner ? profile.label : undefined} paused={owner && session.paused} />
		{#if owner && !cardFor(profile.id)}
			<!-- Only the owner, only on a profile with the virtual card -->
			<p class="body-sm mt-3 flex flex-wrap items-center gap-x-2 gap-y-1 rounded-sm bg-surface-sunken px-3 py-2.5 text-ink-muted">
				{t('get_real_card_hint')}
				<a href="/preview/gears?tab=shop" class="label rounded-sm text-brand-ink transition-colors duration-(--dur-base) ease-(--ease-out) hover:text-ink">{t('get_real_card')}</a>
			</p>
		{/if}
		{#if visible('bio', audience)}
			<!-- Off-white band: edge to edge on phones (cancels the page gutter), a rounded panel from 760px -->
			<div class="-mx-(--layout-gutter) mt-4 flex flex-col gap-1 bg-ground-alt px-(--layout-gutter) py-4 nav:mx-0 nav:rounded-md nav:px-5">
				{#if owner}
					<!-- Hairline between the Bio title row and the text -->
					<div class="mb-2 flex items-center justify-between gap-3 border-b border-line pb-3">
						<p class="caption text-ink-muted">{t('field_bio')}</p>
						{@render control('bio', t('field_bio'))}
					</div>
				{/if}
				<p class="body-lg whitespace-pre-line text-ink">{profile.bio}</p>
			</div>
		{/if}
	</div>

	{#if owner}
		<!-- Same segmented tabs as Feed: edge to edge on phones, with a hairline above and below -->
		<fieldset>
			<legend class="sr-only">{t('nav_profile')}</legend>
			<div class="flex gap-0.5 rounded-sm border border-line p-0.5 max-nav:-mx-(--layout-gutter) max-nav:rounded-none max-nav:border-x-0">
				{#each tabs as [k, label] (k)}
					<label
						class="label flex h-10 flex-1 cursor-pointer items-center justify-center rounded-sm px-3 text-ink-muted transition-colors duration-(--dur-base) ease-(--ease-out) hover:text-ink has-[:checked]:bg-brand-tint has-[:checked]:text-brand-ink has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-(--focus-ring)"
					>
						<input type="radio" class="sr-only" name="profile-tab" value={k} checked={tab === k} onchange={() => (tab = k)} />
						{label}
					</label>
				{/each}
			</div>
		</fieldset>
	{/if}

	{#if owner && tab === 'posts'}
		{#if posts.length}
			<!-- White posts on an off-white band, as on Feed -->
			<div class="-mx-(--layout-gutter) flex flex-col gap-2 bg-ground-alt px-(--layout-gutter) py-2 nav:mx-0 nav:gap-4 nav:rounded-md nav:p-4">
				{#each posts as post (post.id)}<FeedPost {post} />{/each}
			</div>
		{:else}
			<div class="flex flex-col items-center gap-4 py-10 text-center">
				<p class="body-lg text-ink-muted">{t('no_posts')}</p>
				<a href="/preview/feed/new" class="vc-btn vc-btn--primary">{t('compose_new')}</a>
			</div>
		{/if}
	{:else}
	{#if owner}
		<section class="flex flex-col gap-2">
			<h2 class="caption border-b border-line pb-2 text-ink-muted">{t('main_contacts')}</h2>
			{#if starred.length}
				<ul class="grid grid-cols-2 gap-2">
					{#each starred as r (r.key)}
						<li class="flex h-11 min-w-0 items-center gap-2 rounded-sm border border-line pr-1 pl-3 text-ink">
							<span aria-hidden="true" class="grid shrink-0 text-brand-ink"><HugeiconsIcon icon={r.icon} size={20} strokeWidth={1.5} /></span>
							<span class="label min-w-0 flex-1 truncate">{r.label}</span>
							<button
								type="button"
								aria-label="{t('main_remove')}: {r.label}"
								title={t('main_remove')}
								onclick={() => togglePrimary(r.key)}
								class="grid size-9 shrink-0 place-items-center rounded-sm text-ink-muted transition-colors duration-(--dur-base) ease-(--ease-out) hover:bg-surface-sunken hover:text-ink"
							>
								<HugeiconsIcon icon={Cancel01Icon} size={16} strokeWidth={1.5} />
							</button>
						</li>
					{/each}
				</ul>
			{:else}
				<p class="body-sm text-ink-muted">{t('main_empty')}</p>
			{/if}
		</section>
	{/if}

	{#if contact.length}
		{@render section(t('col_contact'), contact)}
	{/if}
	{#if links.length || owner}
		{@render section(t('links_title'), links, addLink)}
	{/if}
	{#if owner}
		<!-- Profile sections: same rows as Links (icon tile, name over a one-line summary, Edit, who-can-see),
		     then Add section, which opens the sections not added yet as chips -->
		<section class="flex flex-col">
			<h2 class="caption border-b border-line pb-2 text-ink-muted">{t('ps_title')}</h2>
			{#if haveKeys.length}
				<ul>
					{#each haveKeys as k (k)}
						{@const s = profile.sections[k]!}
						<li class="grid grid-cols-[40px_minmax(0,1fr)_auto] items-center gap-3 border-b border-line py-3 last:border-b-0">
							<span aria-hidden="true" class="grid size-10 place-items-center rounded-sm border border-line text-ink-muted">
								<HugeiconsIcon icon={SECTION_ICONS[k]} size={20} strokeWidth={1.5} />
							</span>
							<div class="min-w-0">
								<p class="caption truncate text-ink-muted">{sectionName(k)}</p>
								<a href="/preview/me/sections/{k}" class="label block truncate rounded-sm text-ink transition-colors duration-(--dur-base) ease-(--ease-out) hover:text-brand-ink">{summary(k, s)}</a>
							</div>
							<div class="flex items-center gap-2">
								<a
									href="/preview/me/sections/{k}"
									aria-label={t('ps_edit').replace('{name}', sectionName(k))}
									title={t('ps_edit').replace('{name}', sectionName(k))}
									class="grid size-7 place-items-center rounded-sm border border-line text-ink-muted transition-colors duration-(--dur-base) ease-(--ease-out) hover:border-line-control hover:text-ink"
								>
									<HugeiconsIcon icon={Edit02Icon} size={14} strokeWidth={1.5} />
								</a>
								<VisibilityMenu value={s.vis} name={sectionName(k)} onpick={(v) => (s.vis = v)} />
							</div>
						</li>
					{/each}
				</ul>
			{:else}
				<p class="body-sm pt-3 text-ink-muted">{t('ps_empty')}</p>
			{/if}
			{#if missing.length}
				<button
					type="button"
					aria-expanded={adding}
					aria-controls="add-section"
					onclick={() => (adding = !adding)}
					class="label mt-1 flex h-11 w-fit items-center gap-2 rounded-sm px-1 text-brand-ink transition-colors duration-(--dur-base) ease-(--ease-out) hover:text-ink"
				>
					<HugeiconsIcon icon={PlusSignIcon} size={20} strokeWidth={1.5} />
					{t('ps_add')}
				</button>
				{#if adding}
					<ul id="add-section" class="flex flex-wrap gap-2 pb-1">
						{#each missing as k (k)}
							<li>
								<a href="/preview/me/sections/{k}" class="label flex h-9 items-center gap-2 rounded-sm border border-line-control px-3 text-ink transition-colors duration-(--dur-base) ease-(--ease-out) hover:bg-surface-sunken">
									<HugeiconsIcon icon={SECTION_ICONS[k]} size={16} strokeWidth={1.5} />
									{sectionName(k)}
								</a>
							</li>
						{/each}
					</ul>
				{/if}
			{/if}
		</section>
	{/if}
	{/if}
</div>
