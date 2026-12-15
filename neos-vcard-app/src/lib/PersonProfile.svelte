<script lang="ts">
	// Someone else's profile, full screen over whatever page is open: the same view as the user's own
	// Preview (ProfilePreview), a close button at the top, and a bar fixed to the bottom. Two ways in:
	// - after a bump: it drops in from the top; the bar has Save (adds them to Contacts and closes; reads
	//   Saved once they are) and Share
	// - after a QR scan: the same, but it grows out of the scanner's viewfinder
	// - from a saved contact on Home: it grows out of the tapped row; the bar has their main contact
	//   buttons (Share moves up to where those buttons were; with none, Share stays in the bar)
	// Every profile has a three-dot menu on the photo's row: Remove from contacts (when saved), Report and
	// Block (each confirmed in a bottom sheet)
	// After Save, when they have other Public profiles not yet saved or declined, a sheet offers them (all
	// ticked); unticked or dismissed ones are declined. A saved contact with more than one saved profile
	// shows them as pages to swipe (scroll-snap), with pills under the card (arrows from 760px) and arrow
	// keys; the bar follows the page.
	// Share uses the device share sheet, or copies their details. Both entrances settle with a jelly
	// wobble (GSAP elastic) and leave the way they came; no motion under reduced motion. Native modal
	// dialog: Escape closes it, the page behind is inert, and focus goes back to where it was.
	import { gsap } from 'gsap';
	import { HugeiconsIcon } from '@hugeicons/svelte';
	import { ArrowLeft01Icon, ArrowRight01Icon, Cancel01Icon, Flag02Icon, MoreVerticalIcon, Share08Icon, Tick02Icon, UserAdd01Icon, UserBlock01Icon, UserRemove01Icon } from '@hugeicons/core-free-icons';
	import ProfilePreview, { mainButtons, mainOf } from '#lib/ProfilePreview.svelte';
	import { bump, leave, profileOf } from '#lib/bump.svelte.js';
	import { i18n, t } from '#lib/i18n.svelte.js';
	import { href, short } from '#lib/links.js';
	import { blockContact, decline, extrasOf, isSaved, offerFor, removeContact, saveContact, saveExtras } from '#lib/saved.svelte.js';
	import { faceStyle } from '#lib/faces.js';
	import { feed } from '#lib/feed.svelte.js';
	// ponytail: posts match by author name (sample people have no id); match by person id with a backend
	const postsOf = (name: string) => feed.posts.filter((post) => !post.author.profileId && post.author.name === name);
	import type { Contact, Other } from '#lib/contacts.js';

	let dialog: HTMLDialogElement;
	let menu = $state<HTMLDivElement>();
	let dots = $state<HTMLButtonElement>();
	let note = $state('');
	const c = $derived(bump.met);
	const listed = $derived(bump.from === 'list');
	// An unsaved author opened from the feed: their posts only, no info and no bottom bar
	const fromFeed = $derived(bump.from === 'feed');
	// A saved contact's saved profiles, default first; anyone else is one page
	const pages = $derived<Contact[]>(c ? (listed ? [c, ...extrasOf(c)] : [c]) : []);
	let at = $state(0);
	let strip = $state<HTMLDivElement>();
	const p = $derived(pages.length ? profileOf(pages[Math.min(at, pages.length - 1)]) : null);
	const num = (n: number) => n.toLocaleString(i18n.lang === 'bn' ? 'bn-BD' : 'en');
	const saved = $derived(!!c && isSaved(c.id));
	const main = $derived(p ? mainOf(p) : []);
	const swapped = $derived(listed && main.length > 0); // main buttons in the bar, Share under the bio

	const still = () => document.documentElement.classList.contains('reduced');
	// The row's box as a clip on the full-screen dialog, so the profile can grow out of it and back
	const clipTo = (el: HTMLElement) => {
		const r = el.getBoundingClientRect();
		return `inset(${r.top}px ${innerWidth - r.right}px ${innerHeight - r.bottom}px ${r.left}px round 8px)`;
	};
	const FULL = 'inset(0px 0px 0px 0px round 0px)';
	// Transform and clip are cleared when the motion ends: a transform left on would turn the fixed close
	// button and bottom bar into children that scroll with the profile
	const clear = () => gsap.set(dialog, { clearProps: 'transform,clipPath' });

	$effect(() => {
		if (!c || dialog.open) return;
		note = '';
		at = 0;
		if (strip) strip.scrollLeft = 0;
		dialog.showModal();
		dialog.scrollTop = 0;
		if (still()) return;
		if (bump.origin?.isConnected) {
			gsap.fromTo(dialog, { clipPath: clipTo(bump.origin) }, { clipPath: FULL, duration: 0.9, ease: 'elastic.out(1, 0.7)', onComplete: clear });
			return;
		}
		gsap
			.timeline({ onComplete: clear })
			.set(dialog, { transformOrigin: '50% 0%' })
			.fromTo(dialog, { yPercent: -100 }, { yPercent: 0, duration: 0.9, ease: 'elastic.out(1, 0.6)' })
			.fromTo(dialog, { scaleX: 0.94, scaleY: 1.06 }, { scaleX: 1, scaleY: 1, duration: 1, ease: 'elastic.out(1.2, 0.4)' }, 0.12);
	});

	// x, Save, Remove and Escape all leave this way: back into the row when it is still there, else up
	let leaving = false;
	function dismiss(toRow = true) {
		if (leaving) return;
		menu?.hidePopover();
		if (still()) return dialog.close();
		leaving = true;
		const done = () => {
			dialog.close();
			clear();
			leaving = false;
		};
		const row = toRow && bump.origin?.isConnected ? bump.origin : null;
		if (row) gsap.to(dialog, { clipPath: clipTo(row), duration: 0.35, ease: 'power3.in', onComplete: done });
		else gsap.to(dialog, { yPercent: -100, duration: 0.35, ease: 'power3.in', onComplete: done });
	}

	// Save, then offer their other Public profiles if there are any; the profile closes after the sheet
	let offer = $state<HTMLDialogElement>();
	let offered = $state<Other[]>([]);
	let ticked = $state<string[]>([]);
	let kept = false;
	function save() {
		if (!c) return;
		saveContact(c);
		offered = offerFor(c);
		if (!offered.length) return dismiss();
		ticked = offered.map((o) => o.id);
		kept = false;
		offer?.showModal();
	}
	function keep() {
		if (!c) return;
		saveExtras(c, ticked);
		decline(c, offered.map((o) => o.id).filter((id) => !ticked.includes(id)));
		kept = true;
		offer?.close();
	}
	// Not now, Escape and a tap outside add none, and none of them is offered again
	function offerClosed() {
		if (c && !kept) decline(c, offered.map((o) => o.id));
		dismiss();
	}

	// Pages: the strip snaps one profile per screen width; arrows and arrow keys move one page
	const goTo = (i: number) => {
		if (!strip) return;
		const n = Math.max(0, Math.min(pages.length - 1, i));
		strip.scrollTo({ left: n * strip.clientWidth, behavior: still() ? 'auto' : 'smooth' });
	};
	// A mouse can't swipe a scroll strip (touch and trackpads can), so dragging with the mouse does it:
	// snapping pauses while dragging, then a drag past 15% of the width goes to the next or previous page,
	// else back. The click that ends a drag is swallowed so it doesn't open a link.
	let drag: { x: number; left: number; moved: boolean } | null = null;
	let swallow = false;
	function dragStart(e: PointerEvent) {
		if (e.pointerType === 'mouse' && e.button === 0 && pages.length > 1 && strip) drag = { x: e.clientX, left: strip.scrollLeft, moved: false };
	}
	function dragMove(e: PointerEvent) {
		if (!drag || !strip) return;
		const dx = e.clientX - drag.x;
		if (!drag.moved) {
			if (Math.abs(dx) < 6) return;
			drag.moved = true;
			strip.setPointerCapture(e.pointerId);
			Object.assign(strip.style, { scrollSnapType: 'none', userSelect: 'none', cursor: 'grabbing' });
		}
		strip.scrollLeft = drag.left - dx;
	}
	function dragEnd() {
		const d = drag;
		drag = null;
		if (!d?.moved || !strip) return;
		Object.assign(strip.style, { scrollSnapType: '', userSelect: '', cursor: '' });
		const w = strip.clientWidth;
		const from = Math.round(d.left / w);
		const dx = strip.scrollLeft - d.left;
		goTo(Math.abs(dx) > w * 0.15 ? from + Math.sign(dx) : from);
		swallow = true;
	}

	const onKey = (e: KeyboardEvent) => {
		if (pages.length < 2 || (e.target as Element)?.closest?.('input, textarea, select')) return;
		if (e.key === 'ArrowRight') goTo(at + 1);
		else if (e.key === 'ArrowLeft') goTo(at - 1);
	};

	// The row is about to disappear from the list, so the profile lifts out instead of shrinking into it
	function remove() {
		if (c) removeContact(c.id);
		dismiss(false);
	}

	// Three-dot menu (every profile): Remove from contacts when saved, Report and Block. Report and Block
	// open a bottom sheet (a centred panel from 760px) over the profile.
	// ponytail: a report goes nowhere yet; send it to moderation when there is a backend.
	const REASONS = ['spam', 'fake', 'harassment', 'inappropriate', 'other'] as const;
	let sheet = $state<HTMLDialogElement>();
	let sheetFor = $state<'report' | 'block' | 'reported'>('report');
	let reason = $state('');
	let details = $state('');
	function openSheet(kind: 'report' | 'block') {
		menu?.hidePopover();
		sheetFor = kind;
		reason = '';
		details = '';
		sheet?.showModal();
	}
	function block() {
		sheet?.close();
		if (c) blockContact(c);
		dismiss(false);
	}

	// Name, occupation and every way to reach them, one per line
	async function share() {
		if (!p) return;
		const lines = [p.name, p.occupation, p.phone, p.email, ...p.links.map((l) => short(href(l.kind, l.value)))].filter(Boolean);
		const data = { title: t('share_title').replace('{name}', p.name), text: lines.join('\n') };
		if (navigator.canShare?.(data)) {
			await navigator.share(data).catch(() => {}); // cancelled: nothing to do
			return;
		}
		try {
			await navigator.clipboard.writeText(data.text);
			note = t('details_copied');
		} catch {
			note = t('copy_details_failed');
		}
		setTimeout(() => (note = ''), 3000);
	}

	const item =
		'caption flex h-9 w-full items-center gap-2 rounded-sm px-2 text-left transition-colors duration-(--dur-base) ease-(--ease-out) hover:bg-surface-sunken focus-visible:bg-surface-sunken';
	const round =
		'grid size-11 place-items-center rounded-pill border border-line bg-ground/80 text-ink backdrop-blur-sm transition-colors duration-(--dur-base) ease-(--ease-out) hover:bg-surface-sunken';
</script>

{#snippet shareButton(cls: string)}
	<button type="button" onclick={share} class="vc-btn {cls} w-full">
		<HugeiconsIcon icon={Share08Icon} size={20} strokeWidth={1.5} />
		{t('share')}
	</button>
{/snippet}

<!-- A saved contact's Share, where the main contact buttons sit on every other profile -->
{#snippet shareUp()}
	<div class="grid nav:max-w-[512px]">{@render shareButton('vc-btn--secondary')}</div>
{/snippet}

<!-- Which saved profile is shown, centred under the card: a pill per profile, the shown one orange and
     wider; tap one to go there. Phones swipe; from 760px plain arrows sit either side. -->
{#snippet pager()}
	<div class="flex items-center gap-1">
		<button type="button" aria-label={t('prev_profile')} disabled={at === 0} onclick={() => goTo(at - 1)} class="hidden size-8 place-items-center rounded-sm text-ink-muted hover:text-ink disabled:opacity-40 nav:grid">
			<HugeiconsIcon icon={ArrowLeft01Icon} size={16} strokeWidth={1.5} />
		</button>
		{#each pages as pg, i (pg.id)}
			<button type="button" aria-label={t('profile_of').replace('{i}', num(i + 1)).replace('{n}', num(pages.length))} aria-current={i === at ? 'true' : undefined} onclick={() => goTo(i)} class="grid h-8 place-items-center px-0.5">
				<span class="block h-1.5 rounded-pill transition-all duration-(--dur-base) ease-(--ease-out) {i === at ? 'w-6 bg-brand' : 'w-3 bg-line-control'}"></span>
			</button>
		{/each}
		<button type="button" aria-label={t('next_profile')} disabled={at === pages.length - 1} onclick={() => goTo(at + 1)} class="hidden size-8 place-items-center rounded-sm text-ink-muted hover:text-ink disabled:opacity-40 nav:grid">
			<HugeiconsIcon icon={ArrowRight01Icon} size={16} strokeWidth={1.5} />
		</button>
	</div>
{/snippet}

<!-- Plain three dots on the photo's row, under the card (where Me has Edit and Preview) -->
{#snippet more()}
	<button
		type="button"
		popovertarget="person-menu"
		onclick={(e) => (dots = e.currentTarget)}
		aria-label={t('more_options')}
		class="grid size-11 place-items-center rounded-sm text-ink-muted transition-colors duration-(--dur-base) ease-(--ease-out) hover:text-ink"
	>
		<HugeiconsIcon icon={MoreVerticalIcon} size={20} strokeWidth={1.5} />
	</button>
{/snippet}

<dialog
	bind:this={dialog}
	aria-label={p?.name}
	onclose={leave}
	oncancel={(e) => {
		e.preventDefault();
		dismiss();
	}}
	onkeydown={onKey}
	class="m-0 h-dvh max-h-none w-full max-w-none overflow-y-auto bg-ground p-0 text-ink backdrop:bg-ink/40"
>
	{#if c && p}
		<button type="button" aria-label={t('close')} onclick={() => dismiss()} class="fixed top-3 right-3 z-30 {round}">
			<HugeiconsIcon icon={Cancel01Icon} size={20} strokeWidth={1.5} />
		</button>
		{#if c}
			<!-- Native popover: Escape and a tap outside close it. Opens under the three dots, right edges lined up. -->
			<div
				bind:this={menu}
				id="person-menu"
				popover
				onbeforetoggle={(e) => {
					const r = dots?.getBoundingClientRect();
					if (e.newState === 'open' && r && menu) Object.assign(menu.style, { top: `${r.bottom + 4}px`, right: `${innerWidth - r.right}px` });
				}}
				class="inset-auto m-0 w-56 rounded-md border border-line bg-surface-card p-1 text-ink shadow-float"
			>
				{#if saved}
					<button type="button" onclick={remove} class={item}>
						<HugeiconsIcon icon={UserRemove01Icon} size={16} strokeWidth={1.5} />
						{t('unsave')}
					</button>
				{/if}
				<button type="button" onclick={() => openSheet('report')} class={item}>
					<HugeiconsIcon icon={Flag02Icon} size={16} strokeWidth={1.5} />
					{t('report')}
				</button>
				<button type="button" onclick={() => openSheet('block')} class="{item} text-critical">
					<HugeiconsIcon icon={UserBlock01Icon} size={16} strokeWidth={1.5} />
					{t('block')}
				</button>
			</div>

			<!-- Report and Block: a bottom sheet on phones, a centred panel from 760px -->
			<dialog
				bind:this={sheet}
				aria-label={sheetFor === 'block' ? t('block_title').replace('{name}', c.name) : t('report_title').replace('{name}', c.name)}
				class="m-0 mt-auto w-full max-w-none rounded-t-lg border-t border-line bg-surface-card p-0 text-ink shadow-float backdrop:bg-ink/40 nav:m-auto nav:max-w-[440px] nav:rounded-lg nav:border"
			>
				<div class="flex flex-col gap-4 p-5 pb-[calc(20px+env(safe-area-inset-bottom))]">
					{#if sheetFor === 'block'}
						<h2 class="heading-sm">{t('block_title').replace('{name}', c.name)}</h2>
						<p class="body-sm text-ink-muted">{t('block_body')}</p>
						<div class="grid grid-cols-2 gap-2">
							<button type="button" onclick={() => sheet?.close()} class="vc-btn vc-btn--secondary w-full">{t('cancel')}</button>
							<button type="button" onclick={block} class="vc-btn w-full bg-critical text-ground hover:opacity-90">{t('block')}</button>
						</div>
					{:else if sheetFor === 'report'}
						<form
							onsubmit={(e) => {
								e.preventDefault();
								if (reason) sheetFor = 'reported';
							}}
							class="flex flex-col gap-4"
						>
							<h2 class="heading-sm">{t('report_title').replace('{name}', c.name)}</h2>
							<fieldset>
								<legend class="caption mb-2 text-ink-muted">{t('report_why')}</legend>
								<div class="flex flex-col divide-y divide-line border-y border-line">
									{#each REASONS as r (r)}
										<label class="flex min-h-12 cursor-pointer items-center gap-3 py-2">
											<input type="radio" name="report-reason" value={r} bind:group={reason} class="size-4 accent-(--brand)" />
											<span class="body-sm">{t(`report_${r}`)}</span>
										</label>
									{/each}
								</div>
							</fieldset>
							<div class="flex flex-col gap-2">
								<label for="report-details" class="caption text-ink-muted">{t('report_details')}</label>
								<textarea
									id="report-details"
									bind:value={details}
									rows="3"
									maxlength="500"
									class="field-sizing-content block min-h-20 w-full resize-none rounded-sm border border-line-control bg-ground px-3 py-2.5 text-ink focus:border-brand-ink focus:ring-4 focus:ring-brand-tint-strong focus:outline-none"
								></textarea>
							</div>
							<div class="grid grid-cols-2 gap-2">
								<button type="button" onclick={() => sheet?.close()} class="vc-btn vc-btn--secondary w-full">{t('cancel')}</button>
								<button type="submit" disabled={!reason} class="vc-btn vc-btn--primary w-full">{t('report_send')}</button>
							</div>
						</form>
					{:else}
						<h2 class="heading-sm">{t('report_sent_title')}</h2>
						<p class="body-sm text-ink-muted">{t('report_sent')}</p>
						<button type="button" onclick={() => sheet?.close()} class="vc-btn vc-btn--primary w-full">{t('done')}</button>
					{/if}
				</div>
			</dialog>

			<!-- After Save: their other Public profiles, all ticked (a bottom sheet; a centred panel from 760px) -->
			<!-- svelte-ignore a11y_click_events_have_key_events, a11y_no_noninteractive_element_interactions -->
			<dialog
				bind:this={offer}
				aria-labelledby="offer-title"
				onclose={offerClosed}
				onclick={(e) => e.target === e.currentTarget && offer?.close()}
				class="m-0 mt-auto w-full max-w-none rounded-t-lg border-t border-line bg-surface-card p-0 text-ink shadow-float backdrop:bg-ink/40 nav:m-auto nav:max-w-[440px] nav:rounded-lg nav:border"
			>
				<div class="flex flex-col gap-4 p-5 pb-[calc(20px+env(safe-area-inset-bottom))]">
					<div class="flex flex-col gap-1">
						<h2 id="offer-title" class="heading-sm">
							{t(offered.length === 1 ? 'offer_title_one' : 'offer_title').replace('{name}', c.name).replace('{n}', num(offered.length))}
						</h2>
						<p class="body-sm text-ink-muted">{t('offer_body')}</p>
					</div>
					<ul class="divide-y divide-line border-y border-line">
						{#each offered as o (o.id)}
							<li>
								<label class="flex min-h-14 cursor-pointer items-center gap-3 py-2">
									<span aria-hidden="true" class="block size-10 shrink-0 rounded-full" style={faceStyle(o.face)}></span>
									<span class="flex min-w-0 flex-1 flex-col">
										<span class="label truncate">{o.label}</span>
										<span class="caption truncate text-ink-muted">{o.name} · {o.occupation}</span>
									</span>
									<input type="checkbox" value={o.id} bind:group={ticked} class="size-5 shrink-0 accent-(--brand)" />
								</label>
							</li>
						{/each}
					</ul>
					<div class="grid grid-cols-2 gap-2">
						<button type="button" onclick={() => offer?.close()} class="vc-btn vc-btn--secondary w-full">{t('not_now')}</button>
						<button type="button" onclick={keep} disabled={!ticked.length} class="vc-btn vc-btn--primary w-full">{t('save')}</button>
					</div>
				</div>
			</dialog>
		{/if}

		{#if pages.length > 1}
			<p aria-live="polite" class="sr-only">{t('profile_of').replace('{i}', num(at + 1)).replace('{n}', num(pages.length))}</p>
		{/if}

		<!-- One page per saved profile; bottom padding keeps the last row clear of the fixed bar (69px) and the home indicator -->
		<!-- The mouse drag only adds what touch already does; keyboard users have the pills, arrows and arrow keys -->
		<!-- svelte-ignore a11y_no_static_element_interactions -->
		<div
			bind:this={strip}
			onscroll={() => strip && (at = Math.round(strip.scrollLeft / strip.clientWidth))}
			onpointerdown={dragStart}
			onpointermove={dragMove}
			onpointerup={dragEnd}
			onpointercancel={dragEnd}
			onclickcapture={(e) => {
				if (!swallow) return;
				swallow = false;
				e.preventDefault();
				e.stopPropagation();
			}}
			class="flex snap-x snap-mandatory overflow-x-auto overscroll-x-contain [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
		>
			{#each pages as pg (pg.id)}
				{@const pp = profileOf(pg)}
				<div class="w-full shrink-0 snap-start">
					<div class="vc-frame flex flex-col items-center pt-8 pb-[calc(69px+env(safe-area-inset-bottom)+32px)]">
						<div class="w-full max-w-[720px]">
							<ProfilePreview p={pp} face={pg.face} finish={pg.finish} texture={pg.texture} actions={more} middle={pages.length > 1 ? pager : undefined} under={listed && mainOf(pp).length ? shareUp : undefined} posts={postsOf(pp.name)} postsOnly={fromFeed} />
						</div>
					</div>
				</div>
			{/each}
		</div>

		<!-- Same bar as the Preview's: Save and Share after a bump; a saved contact's main contact buttons,
		     or Share when they have none -->
		<div class="fixed inset-x-0 bottom-0 z-20 border-t border-line bg-ground pb-[env(safe-area-inset-bottom)]" class:hidden={fromFeed}>
			<p aria-live="polite" class="caption text-center text-ink-muted empty:hidden {note ? 'pt-2' : ''}">{note}</p>
			<div class="vc-frame py-3">
				{#if swapped}
					<div class="mx-auto grid gap-2 nav:max-w-[512px] {main.length > 1 ? 'grid-cols-2' : ''}">{@render mainButtons(main)}</div>
				{:else}
					<div class="grid gap-2 nav:flex nav:justify-center {listed ? '' : 'grid-cols-2'}">
						{#if !listed}
							<button type="button" onclick={save} disabled={saved} class="vc-btn vc-btn--primary w-full nav:w-auto">
								<HugeiconsIcon icon={saved ? Tick02Icon : UserAdd01Icon} size={20} strokeWidth={1.5} />
								{saved ? t('saved_done') : t('save')}
							</button>
						{/if}
						{@render shareButton(listed ? 'vc-btn--primary nav:w-auto' : 'vc-btn--secondary nav:w-auto')}
					</div>
				{/if}
			</div>
		</div>
	{/if}
</dialog>
