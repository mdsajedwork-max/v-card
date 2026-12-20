<script module lang="ts">
	import { HugeiconsIcon } from '@hugeicons/svelte';
	import { CallIcon, Location01Icon, Mail01Icon, WhatsappIcon } from '@hugeicons/core-free-icons';
	import { kindLabel } from '#lib/ProfileView.svelte';
	import { telHref, waHref } from '#lib/contacts.js';
	import { t } from '#lib/i18n.svelte.js';
	import { href, KINDS, short } from '#lib/links.js';
	import { addressLine, visible, type Profile } from '#lib/profile.svelte.js';
	import { cvs } from '#lib/cv.svelte.js';
	import { File01Icon } from '@hugeicons/core-free-icons';

	export type Item = { key: string; icon: typeof CallIcon; name: string; value: string; href: string; external?: boolean };

	// Every Public contact item and link of a profile, as something to open
	export const itemsOf = (p: Profile): Item[] => [
		...(
			[
				visible('phone', 'public', p) && { key: 'phone', icon: CallIcon, name: t('field_phone'), value: p.phone, href: telHref(p.phone) },
				visible('whatsapp', 'public', p) && { key: 'whatsapp', icon: WhatsappIcon, name: t('whatsapp'), value: p.phone, href: waHref(p.phone), external: true },
				visible('email', 'public', p) && { key: 'email', icon: Mail01Icon, name: t('email'), value: p.email, href: `mailto:${p.email}` },
				visible('address', 'public', p) && {
					key: 'address',
					icon: Location01Icon,
					name: t('field_address'),
					value: addressLine(p),
					href: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(addressLine(p))}`,
					external: true
				}
			] as (Item | false)[]
		).filter((i): i is Item => !!i),
		...p.links
			.filter((l) => visible(l, 'public', p))
			.map((l) => {
				const url = href(l.kind, l.value);
				return { key: l.id, icon: KINDS[l.kind].icon, name: kindLabel(l.kind, l.label), value: short(url), href: url, external: true };
			}),
		// The user's own profile's CV, when Public (other people have no CVs in the mock)
		...cvItem(p)
	];
	const cvItem = (p: Profile): Item[] => {
		const id = 'id' in p ? (p as { id: string }).id : '';
		const cv = id ? cvs[id] : undefined;
		return cv?.vis === 'public' ? [{ key: 'cv', icon: File01Icon, name: t('cv'), value: t(`cv_t_${cv.template}`), href: `/preview/cv/${id}` }] : [];
	};

	// The main contact buttons, in the order the person picked them; a pick that is not Public is not shown
	export const mainOf = (p: Profile, items = itemsOf(p)) => p.primary.map((k) => items.find((i) => i.key === k)).filter((i): i is Item => !!i);

	export { mainButtons };
</script>

<!-- Labelled main contact buttons, two side by side. Orange for the first only: one main action per view.
     Also used by a saved contact's profile in its bottom bar. -->
{#snippet mainButtons(main: Item[])}
	{#each main as it, i (it.key)}
		<a
			href={it.href}
			target={it.external ? '_blank' : undefined}
			rel={it.external ? 'noopener' : undefined}
			aria-label="{it.name}: {it.value}"
			class="vc-btn {i === 0 ? 'vc-btn--primary' : 'vc-btn--secondary'} w-full min-w-0"
		>
			<HugeiconsIcon icon={it.icon} size={20} strokeWidth={1.5} />
			<span class="truncate">{it.name}</span>
		</a>
	{/each}
{/snippet}

<script lang="ts">
	import type { Face } from '#lib/faces.js';
	// What a stranger sees after tapping the user's card or scanning their QR: the profile top, the bio
	// on the off-white band cut to two lines with Read more, then every Public contact item and link as
	// a tile with its icon and a short one-line name that opens it (call, chat, email, map, or the link / its app). Public items only.
	// The user's main contacts (up to 2) leave the grid and sit under the bio as labelled buttons.
	import { onMount, type Snippet } from 'svelte';
	import ProfileHeader from '#lib/ProfileHeader.svelte';
	import FeedPost from '#lib/FeedPost.svelte';
	import ProfileSections from '#lib/ProfileSections.svelte';
	import type { Post } from '#lib/feed.svelte.js';
	import type { Finish, Texture } from '#lib/NfcCard.svelte';
	import { profile } from '#lib/profile.svelte.js';

	// p: whose profile (the user's own by default, or someone else's); face, card and actions (controls on
	// the photo's row) go to the header. under: shown in place of the main contact buttons (a saved
	// contact's profile puts Share there and its main buttons in the bottom bar).
	let {
		p = profile,
		face,
		finish,
		texture,
		actions,
		middle,
		under,
		posts,
		postsOnly = false
	}: { p?: Profile; face?: Face; finish?: Finish; texture?: Texture; actions?: Snippet; middle?: Snippet; under?: Snippet; posts?: Post[]; postsOnly?: boolean } = $props();

	// posts: someone else's profile gets Info / Posts tabs after the bio, like Me's Manage / Your posts.
	// postsOnly (an unsaved feed author): no tabs, no contact buttons or tiles, just the posts.
	const uid = $props.id();
	let picked = $state<'info' | 'posts'>('info');
	const tab = $derived(postsOnly ? 'posts' : picked);

	const items = $derived(itemsOf(p));
	const main = $derived(mainOf(p, items));
	const rest = $derived(items.filter((i) => !main.includes(i)));

	// Read more only when the bio really is cut; measure again once web fonts have loaded
	let body = $state<HTMLParagraphElement>();
	let clamped = $state(false);
	let expanded = $state(false);
	onMount(() => {
		const measure = () => body && (clamped = body.scrollHeight > body.clientHeight + 1);
		measure();
		document.fonts?.ready.then(measure);
	});
</script>

<div class="flex flex-col gap-6">
	<ProfileHeader audience="public" {p} {face} {finish} {texture} {actions} {middle} />

	{#if visible('bio', 'public', p)}
		<!-- Same off-white band as on Me: edge to edge on phones, a rounded panel from 760px -->
		<div class="-mx-(--layout-gutter) bg-ground-alt px-(--layout-gutter) py-4 nav:mx-0 nav:rounded-md nav:px-5">
			<p bind:this={body} class="body-lg whitespace-pre-line text-ink" class:line-clamp-2={!expanded}>{p.bio}</p>
			{#if clamped && !expanded}
				<button type="button" onclick={() => (expanded = true)} class="label mt-1 rounded-sm text-brand-ink transition-colors duration-(--dur-base) ease-(--ease-out) hover:text-ink">
					{t('read_more')}
				</button>
			{/if}
		</div>
	{/if}

	{#if posts && !postsOnly}
		<!-- Same segmented tabs as Me and Feed: edge to edge on phones, with a hairline above and below -->
		<fieldset>
			<legend class="sr-only">{p.name}</legend>
			<div class="flex gap-0.5 rounded-sm border border-line p-0.5 max-nav:-mx-(--layout-gutter) max-nav:rounded-none max-nav:border-x-0">
				{#each [['info', t('tab_info')], ['posts', t('tab_posts_other')]] as const as [k, label] (k)}
					<label
						class="label flex h-10 flex-1 cursor-pointer items-center justify-center rounded-sm px-3 text-ink-muted transition-colors duration-(--dur-base) ease-(--ease-out) hover:text-ink has-[:checked]:bg-brand-tint has-[:checked]:text-brand-ink has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-(--focus-ring)"
					>
						<input type="radio" class="sr-only" name="tab-{uid}" value={k} checked={tab === k} onchange={() => (picked = k)} />
						{label}
					</label>
				{/each}
			</div>
		</fieldset>
	{/if}

	{#if posts && tab === 'posts'}
		{#if posts.length}
			<!-- White posts on an off-white band, as on Feed -->
			<div class="-mx-(--layout-gutter) flex flex-col gap-2 bg-ground-alt px-(--layout-gutter) py-2 nav:mx-0 nav:gap-4 nav:rounded-md nav:p-4">
				{#each posts as post (post.id)}<FeedPost {post} />{/each}
			</div>
		{:else}
			<p class="body-lg py-10 text-center text-ink-muted">{t('no_posts_other')}</p>
		{/if}
	{:else if under}
		{@render under()}
	{:else if main.length}
		<div class="grid gap-2 nav:max-w-[512px] {main.length > 1 ? 'grid-cols-2' : ''}">{@render mainButtons(main)}</div>
	{/if}

	{#if rest.length && !(posts && tab === 'posts')}
		<ul class="grid grid-cols-4 gap-3 nav:max-w-[512px] nav:grid-cols-6">
			{#each rest as it (it.key)}
				<li>
					<a
						href={it.href}
						target={it.external ? '_blank' : undefined}
						rel={it.external ? 'noopener' : undefined}
						aria-label="{it.name}: {it.value}"
						title="{it.name}: {it.value}"
						class="flex aspect-square w-full min-w-0 flex-col items-center justify-center gap-1.5 rounded-md border border-line px-1 text-ink transition-colors duration-(--dur-base) ease-(--ease-out) hover:bg-brand-tint hover:text-brand-ink active:bg-brand-tint active:text-brand-ink"
					>
						<HugeiconsIcon icon={it.icon} size={24} strokeWidth={1.5} />
						<!-- Name under the icon: small, one line, cut with an ellipsis so it never leaves the tile -->
						<span aria-hidden="true" class="block w-full truncate text-center text-[11px] leading-[14px] font-medium text-ink-muted">{it.name}</span>
					</a>
				</li>
			{/each}
		</ul>
	{/if}
	<!-- Background sections (experience, education...) under the tiles, on Info only -->
	{#if !(posts && tab === 'posts')}
		<ProfileSections sections={p.sections} />
	{/if}
</div>
