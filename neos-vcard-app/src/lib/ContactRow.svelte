<script module lang="ts">
	// From 860px a row is a table row: name | occupation | city | number or email | actions. The page's
	// column header uses the same template so they line up.
	export const ROW_GRID = 'md:grid md:grid-cols-[minmax(0,2fr)_minmax(0,1.4fr)_minmax(0,1fr)_minmax(0,1.6fr)_88px] md:gap-6';
</script>

<script lang="ts">
	// A saved contact as a list row: avatar and name (a button that opens their profile), occupation and
	// city (stacked under the name below 860px), their number or email from 760px, then the one or two
	// ways they shared to reach them.
	import { HugeiconsIcon } from '@hugeicons/svelte';
	import { CallIcon, Linkedin01Icon, Mail01Icon, WhatsappIcon } from '@hugeicons/core-free-icons';
	import { openContact } from '#lib/bump.svelte.js';
	import { faceStyle } from '#lib/faces.js';
	import { actionsOf, channelHref, type Channel, type Contact } from '#lib/contacts.js';
	import { t } from '#lib/i18n.svelte.js';
	import { extrasOf } from '#lib/saved.svelte.js';

	let { contact: c }: { contact: Contact } = $props();
	const more = $derived(extrasOf(c).length);

	const icons: Record<Channel, typeof CallIcon> = { call: CallIcon, whatsapp: WhatsappIcon, email: Mail01Icon, linkedin: Linkedin01Icon };
	const external = (ch: Channel) => ch === 'whatsapp' || ch === 'linkedin';
	// Shown beside the actions on PC: the number, else the email
	const detail = $derived(c.phone ? { text: c.phone, href: channelHref(c, 'call') } : c.email ? { text: c.email, href: channelHref(c, 'email') } : null);
</script>

{#snippet action(ch: Channel)}
	<a
		href={channelHref(c, ch)}
		aria-label="{t(ch)} {c.name}"
		target={external(ch) ? '_blank' : undefined}
		rel={external(ch) ? 'noopener' : undefined}
		class="grid size-10 shrink-0 place-items-center rounded-sm border border-line text-ink transition-colors duration-(--dur-base) ease-(--ease-out) hover:bg-brand-tint hover:text-brand-ink"
	>
		<HugeiconsIcon icon={icons[ch]} size={20} strokeWidth={1.5} />
	</a>
{/snippet}

<li class="flex min-h-16 items-center gap-3 border-b border-line py-3 last:border-b-0 {ROW_GRID}">
	<!-- Avatar and name open the contact's profile, which grows out of this row -->
	<button
		type="button"
		onclick={(e) => openContact(c, e.currentTarget.closest('li'))}
		class="group flex min-w-0 flex-1 items-center gap-3 rounded-sm text-left"
	>
		<span aria-hidden="true" class="block size-10 shrink-0 rounded-full" style={faceStyle(c.face)}></span>
		<span class="min-w-0">
			<span class="flex min-w-0 items-center gap-1.5">
				<span class="label truncate text-ink transition-colors duration-(--dur-base) ease-(--ease-out) group-hover:text-brand-ink">{c.name}</span>
				{#if more}
					<!-- More of their profiles are saved under this one contact -->
					<span class="caption shrink-0 rounded-sm bg-surface-sunken px-1.5 text-ink-muted"><span aria-hidden="true">+{more}</span><span class="sr-only">{t('more_profiles').replace('{n}', String(more))}</span></span>
				{/if}
			</span>
			<span class="body-sm block truncate text-ink-muted md:hidden">{c.occupation} · {c.city}</span>
		</span>
	</button>
	<p class="body-sm hidden truncate text-ink-muted md:block">{c.occupation}</p>
	<p class="body-sm hidden truncate text-ink-muted md:block">{c.city}</p>
	{#if detail}
		<a
			href={detail.href}
			class="label hidden max-w-[220px] truncate rounded-sm text-ink-muted tabular-nums transition-colors duration-(--dur-base) ease-(--ease-out) hover:text-brand-ink nav:inline md:max-w-none"
		>
			{detail.text}
		</a>
	{:else}
		<span class="hidden md:block"></span>
	{/if}
	<!-- Two buttons wide even with one, so rows line up -->
	<div class="flex w-[88px] shrink-0 justify-end gap-2">
		{#each actionsOf(c) as ch (ch)}
			{@render action(ch)}
		{/each}
	</div>
</li>
