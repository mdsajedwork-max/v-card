<script module lang="ts">
	import { Award01Icon, Book02Icon, Briefcase01Icon, Certificate01Icon, Folder01Icon, HandHelpingIcon, Mortarboard02Icon, UserMultipleIcon, ZapIcon } from '@hugeicons/core-free-icons';
	import { i18n, t as tr, type Key } from '#lib/i18n.svelte.js';
	import type { SectionKey } from '#lib/profile-sections.js';

	// Shared with Me's Manage rows and the section editor
	export const SECTION_ICONS = {
		experience: Briefcase01Icon,
		education: Mortarboard02Icon,
		skills: ZapIcon,
		projects: Folder01Icon,
		certifications: Certificate01Icon,
		awards: Award01Icon,
		publications: Book02Icon,
		volunteer: HandHelpingIcon,
		references: UserMultipleIcon
	} as const;
	export const sectionName = (k: SectionKey) => tr(`ps_${k}` as Key);

	// 'YYYY-MM' as "Apr 2023" in the app's language
	const month = (ym: string) => {
		const [y, m] = ym.split('-').map(Number);
		return y && m ? new Intl.DateTimeFormat(i18n.lang === 'bn' ? 'bn-BD' : 'en-GB', { month: 'short', year: 'numeric' }).format(new Date(y, m - 1)) : '';
	};
	// "Apr 2021 - Present", "Apr 2021 - Jan 2023", or one date; '' when there is no start
	export const dateRange = (start: string, end: string, single = false) => {
		const s = month(start);
		if (!s) return '';
		return single ? s : `${s} - ${end ? month(end) : tr('ps_present')}`;
	};
</script>

<script lang="ts">
	// A profile's public sections for visitors (Info tab, Me's Preview): one hairline frame of groups that
	// open and close (native details, so keyboard and screen readers work with no code), the first open.
	// Entries: title, org · place, dates, description cut to 3 lines with Read more. Skills as tags;
	// Certifications and Awards as a list. Hidden or empty sections are left out; nothing to show, nothing renders.
	import { HugeiconsIcon } from '@hugeicons/svelte';
	import { ArrowDown01Icon } from '@hugeicons/core-free-icons';
	import { href, short } from '#lib/links.js';
	import { publicSections, SECTION_DEFS, type Sections } from '#lib/profile-sections.js';

	let { sections }: { sections: Sections } = $props();
	const shown = $derived(publicSections(sections));
	let more = $state<Record<string, boolean>>({});
	// ponytail: Read more by length, not measured; measure like the bio if long text gets cut oddly
	const LONG = 160;
</script>

{#if shown.length}
	<div class="flex flex-col border-y border-line nav:rounded-md nav:border-x max-nav:-mx-(--layout-gutter)">
		{#each shown as [k, s], i (k)}
			{@const def = SECTION_DEFS[k]}
			{@const count = def.kind === 'entries' ? s.entries.length : s.items.length}
			<details open={i === 0} class="group border-line not-first:border-t">
				<summary class="flex min-h-14 cursor-pointer list-none items-center gap-3 px-(--layout-gutter) py-2 nav:px-4 [&::-webkit-details-marker]:hidden">
					<span aria-hidden="true" class="grid size-10 shrink-0 place-items-center rounded-sm border border-line text-ink-muted">
						<HugeiconsIcon icon={SECTION_ICONS[k]} size={20} strokeWidth={1.5} />
					</span>
					<span class="label min-w-0 flex-1 truncate text-ink">{sectionName(k)}</span>
					<span class="caption text-ink-muted">{count.toLocaleString(i18n.lang === 'bn' ? 'bn-BD' : 'en')}</span>
					<span aria-hidden="true" class="grid text-ink-muted transition-transform duration-(--dur-base) ease-(--ease-out) group-open:rotate-180 motion-reduce:transition-none">
						<HugeiconsIcon icon={ArrowDown01Icon} size={20} strokeWidth={1.5} />
					</span>
				</summary>

				<!-- Indented to line up with the section name (40px tile + 12px gap) -->
				<div class="px-(--layout-gutter) pb-4 nav:px-4"><div class="pl-[52px]">
					{#if def.kind === 'entries'}
						<ul>
							{#each s.entries as e (e.id)}
								{@const when = dateRange(e.start, e.end, def.dates === 'single')}
								{@const meta = [e.org, def.link ? '' : e.place].filter(Boolean).join(' · ')}
								{@const key = `${k}-${e.id}`}
								<li class="flex flex-col gap-0.5 border-line py-3 not-first:border-t first:pt-0">
									<p class="label text-ink">{e.title}</p>
									{#if meta}<p class="body-sm text-ink-muted">{meta}</p>{/if}
									{#if def.dates !== 'none' && when}<p class="caption text-ink-subtle">{when}</p>{/if}
									{#if def.link && e.place}
										<a href={href('website', e.place)} target="_blank" rel="noopener" class="body-sm w-fit truncate rounded-sm text-brand-ink transition-colors duration-(--dur-base) ease-(--ease-out) hover:text-ink">
											{short(href('website', e.place))}
										</a>
									{/if}
									{#if e.text}
										<p class="body-sm mt-1 whitespace-pre-line text-ink" class:line-clamp-3={!more[key]}>{e.text}</p>
										{#if e.text.length > LONG && !more[key]}
											<button type="button" onclick={() => (more[key] = true)} class="label w-fit rounded-sm text-brand-ink transition-colors duration-(--dur-base) ease-(--ease-out) hover:text-ink">
												{tr('read_more')}
											</button>
										{/if}
									{/if}
								</li>
							{/each}
						</ul>
					{:else if k === 'skills'}
						<ul class="flex flex-wrap gap-2">
							{#each s.items as item, j (j)}
								<li class="caption flex h-7 items-center rounded-sm border border-line px-2 text-ink">{item}</li>
							{/each}
						</ul>
					{:else}
						<ul class="flex flex-col gap-2">
							{#each s.items as item, j (j)}
								<li class="body-sm flex gap-2.5 text-ink">
									<span aria-hidden="true" class="mt-2 size-1.5 shrink-0 rounded-full bg-ink-subtle"></span>
									{item}
								</li>
							{/each}
						</ul>
					{/if}
				</div></div>
			</details>
		{/each}
	</div>
{/if}
