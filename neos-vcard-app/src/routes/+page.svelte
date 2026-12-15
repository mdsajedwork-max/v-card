<script lang="ts">
	import { onMount } from 'svelte';
	import { MediaQuery } from 'svelte/reactivity';
	import { HugeiconsIcon } from '@hugeicons/svelte';
	import { ArrowDown01Icon, Cursor01Icon, DashboardSquareEditIcon, FlowchartIcon, LaptopIcon, NfcIcon, QrCodeScanIcon, SmartPhone02Icon, RefreshIcon, RotateClockwiseIcon, SidebarLeftIcon, SmartPhone01Icon, TabletIcon } from '@hugeicons/core-free-icons';
	import { t } from '#lib/i18n.svelte.js';
	import Overlay from '#lib/inspector/Overlay.svelte';
	import Panel from '#lib/inspector/Panel.svelte';
	import FlowMap from '#lib/inspector/Map.svelte';
	import MapNode from '#lib/inspector/MapNode.svelte';
	import type { Box } from '#lib/inspector/flow.js';
	import { find, type El, type Note } from '#lib/inspector/notes.js';
	import { project } from '#lib/inspector/project.svelte.js';
	import type { Tool } from '#lib/inspector/tools.js';

	// CSS viewport sizes (portrait for phones and tablets, default scaled resolution for laptops)
	const PRESETS = [
		{ name: 'Phone 1', w: 360, h: 800, icon: SmartPhone01Icon },
		{ name: 'iPhone 15', w: 393, h: 852, icon: SmartPhone01Icon },
		{ name: 'iPad', w: 820, h: 1180, icon: TabletIcon },
		{ name: 'Galaxy Tab S9', w: 800, h: 1280, icon: TabletIcon },
		{ name: 'MacBook Air M1', w: 1440, h: 900, icon: LaptopIcon },
		{ name: 'MacBook Air M2', w: 1470, h: 956, icon: LaptopIcon }
	];
	const BREAKPOINTS = [640, 760, 860, 1264];
	const NAMES = ['base', 'sm', 'nav', 'md', 'frame'];
	const MIN = 320;
	const MAX = 2560;
	const SNAP = 8;
	const PAD = 32; // canvas padding, p-8
	const RULER = 24; // ruler height, h-6
	const KEY = 'vc-sim';

	type Axis = 'x' | 'y' | 'xy';

	let w = $state(360);
	let h = $state(800);
	let zoom = $state<'fit' | '100'>('fit');
	let collapsed = $state(false);
	let ready = $state(false);
	let cw = $state(0);
	let ch = $state(0);
	// Drag start; its scale stays fixed so the edge stays under the pointer while Fit would rescale
	let held = $state<{ axis: Axis; x: number; y: number; w: number; h: number; s: number } | null>(null);

	// Inspector: reads the same-origin preview document directly, never writes to it
	let inspect = $state(false);
	let map = $state(false);
	let full = $state(false); // Shift+D: hide every panel and the toolbar, preview or map fills the window
	let picked = $state.raw<Box | null>(null); // node selected on the map
	let current = $state('/preview'); // path shown in the preview, highlighted on the map
	let mock = $state<string | null>(null); // ?mock state shown in the preview
	// Inspector notes for the agent; their own key so a bad value never loses the device settings
	let notes = $state<Note[]>([]);
	const NOTES_KEY = 'vc-sim-notes';
	let frame = $state<HTMLIFrameElement>();
	let doc = $state.raw<Document | null>(null);
	let hovered = $state.raw<Element | null>(null);
	let selected = $state.raw<Element | null>(null);
	let tick = $state(0); // bumped once per frame after scroll or resize so geometry is re-read
	let raf = 0;

	// Phone mode (under the app's 760px nav breakpoint): the frame is the real viewport, the panel is a drawer
	const phone = new MediaQuery('(width < 760px)');
	const inspecting = $derived(inspect && !phone.current);
	// Map and full view are desktop-only, like the inspector
	const mapping = $derived(map && !phone.current);
	const fullView = $derived(full && !phone.current);
	let drawer = $state<HTMLDialogElement>();
	let open = $state(false);

	const bump = () => frame?.contentWindow?.postMessage({ type: 'vc-bump' }, location.origin);
	const scan = () => frame?.contentWindow?.postMessage({ type: 'vc-scan' }, location.origin);
	const gearTap = (fresh = false) => frame?.contentWindow?.postMessage({ type: 'vc-gear', fresh }, location.origin);
	const reload = () => frame?.contentWindow?.location.reload();

	const clamp = (n: number) => Math.min(MAX, Math.max(MIN, Math.round(n) || MIN));
	const fit = $derived(Math.max(0.05, Math.min(1, (cw - PAD * 2) / w, (ch - PAD * 2 - (fullView ? 0 : RULER)) / h)));
	const scale = $derived(held ? held.s : zoom === '100' ? 1 : fit);
	const preset = $derived(PRESETS.find((p) => p.w === w && p.h === h));
	const tier = $derived(BREAKPOINTS.filter((b) => w >= b).length);
	const lo = $derived(tier ? BREAKPOINTS[tier - 1] : 0);
	const hi = $derived<number | undefined>(BREAKPOINTS[tier]);
	// Ruler 0 sits at the centred frame's left edge
	const x0 = $derived((Math.max(cw, w * scale + PAD * 2) - w * scale) / 2);

	onMount(() => {
		try {
			const s = JSON.parse(localStorage.getItem(KEY) ?? '{}');
			if (s.w) w = clamp(s.w);
			if (s.h) h = clamp(s.h);
			if (s.zoom === '100') zoom = '100';
			collapsed = !!s.collapsed;
			inspect = !!s.inspect;
			map = !!s.map;
		} catch {
			// unreadable or blocked: keep defaults
		}
		try {
			const saved = JSON.parse(localStorage.getItem(NOTES_KEY) ?? '[]');
			if (Array.isArray(saved)) notes = saved;
		} catch {
			// unreadable or blocked: start with no notes
		}
		if (innerWidth < 860) collapsed = true;
		// The prerendered iframe may finish loading before hydration attaches onload
		const d = frame?.contentDocument;
		if (d?.readyState === 'complete' && d.URL !== 'about:blank') onLoad();
		ready = true;
	});

	$effect(() => {
		const s = JSON.stringify({ w, h, zoom, collapsed, inspect, map });
		// Phone mode leaves the desktop settings as they were
		if (!ready || phone.current) return;
		try {
			localStorage.setItem(KEY, s);
		} catch {
			// storage blocked: settings last for this page only
		}
	});

	$effect(() => {
		const s = JSON.stringify(notes);
		if (!ready) return;
		try {
			localStorage.setItem(NOTES_KEY, s);
		} catch {
			// storage blocked: notes last for this page only
		}
	});

	const device = $derived(`${w} x ${h}, ${NAMES[tier]} breakpoint`);
	// Pins: notes for the page on screen whose element can still be found
	const pins = $derived.by(() => {
		void tick;
		if (!inspecting || !doc) return [];
		const all = Array.from(doc.querySelectorAll('*')) as unknown as El[];
		return notes.flatMap((n, i) => {
			const el = n.page === current ? (find(all, n) as unknown as Element | null) : null;
			return el ? [{ n: i + 1, el }] : [];
		});
	});
	function show(n: Note) {
		const el = doc && n.page === current ? find(Array.from(doc.querySelectorAll('*')) as unknown as El[], n) : null;
		if (el) selected = el as unknown as Element;
	}

	// Shift+D toggles full view, from the shell or from inside the preview; typing in a field keeps the key
	function fullKey(e: KeyboardEvent) {
		if (phone.current || !e.shiftKey || e.ctrlKey || e.metaKey || e.altKey || e.code !== 'KeyD' || e.repeat) return;
		const el = e.target as HTMLElement | null;
		if (el?.closest?.('input, select, textarea, [contenteditable=""], [contenteditable="true"]')) return;
		e.preventDefault();
		full = !full;
	}
	$effect(() => {
		const d = doc;
		if (!d) return;
		d.addEventListener('keydown', fullKey);
		return () => d.removeEventListener('keydown', fullKey);
	});

	// Project tools (src/routes/preview/sim-tools.ts): open a page, or run code in the preview
	function use(tool: Tool) {
		if (tool.href) return navigate(tool.href);
		const win = frame?.contentWindow;
		if (!win || !tool.run) return;
		try {
			tool.run(win);
		} catch (err) {
			console.error(`[sim] tool "${tool.label}" failed`, err);
		}
	}

	function schedule() {
		raf ||= requestAnimationFrame(() => {
			raf = 0;
			if (selected && !selected.isConnected) selected = null;
			if (hovered && !hovered.isConnected) hovered = null;
			tick++;
		});
	}

	function onLoad() {
		doc = frame?.contentDocument ?? null;
		hovered = selected = null;
		if (doc) {
			current = doc.location.pathname;
			mock = new URLSearchParams(doc.location.search).get('mock');
		}
	}

	// Map click: full navigation, so the page reads its ?mock state and onLoad re-attaches the inspector
	function navigate(url: string) {
		map = false;
		frame?.contentWindow?.location.assign(url);
	}

	// Capture-phase listeners on the preview: pointer input selects instead of reaching the page
	$effect(() => {
		if (!inspecting || !doc) {
			hovered = selected = null;
			return;
		}
		const d = doc;
		const win = d.defaultView!;
		const block = (e: Event) => {
			e.preventDefault();
			e.stopPropagation();
		};
		const over = (e: Event) => (hovered = e.target instanceof win.Element ? e.target : null);
		const out = (e: Event) => !(e as PointerEvent).relatedTarget && (hovered = null);
		const pick = (e: Event) => {
			block(e);
			if (e.target instanceof win.Element) selected = e.target;
		};
		const on: [EventTarget, string, EventListener][] = [
			[d, 'pointerover', over],
			[d, 'pointerout', out],
			[d, 'pointerdown', block],
			[d, 'mousedown', block],
			[d, 'auxclick', block],
			[d, 'click', pick],
			[d, 'keydown', key as EventListener],
			[win, 'scroll', schedule],
			[win, 'resize', schedule]
		];
		for (const [t, type, fn] of on) t.addEventListener(type, fn, true);
		return () => {
			for (const [t, type, fn] of on) t.removeEventListener(type, fn, true);
		};
	});

	// Content rendered after load (hydration, mocks, HMR) moves elements: re-read geometry and pins
	$effect(() => {
		if (!inspecting || !doc?.body) return;
		const mo = new (doc.defaultView!.MutationObserver)(schedule);
		mo.observe(doc.body, { childList: true, subtree: true });
		return () => mo.disconnect();
	});

	$effect(() => {
		if (!selected) return;
		const ro = new (selected.ownerDocument.defaultView!.ResizeObserver)(schedule);
		ro.observe(selected);
		return () => ro.disconnect();
	});

	// Shared by the shell and the preview document; text fields and controls that used the key keep it
	function key(e: KeyboardEvent) {
		if (!inspecting || e.defaultPrevented || (e.target as Element)?.closest?.('input, select, textarea')) return;
		if (e.key === 'Escape') {
			selected = null;
			return;
		}
		if (!selected) return;
		const next = (
			{
				ArrowUp: selected.parentElement,
				ArrowDown: selected.firstElementChild,
				ArrowLeft: selected.previousElementSibling,
				ArrowRight: selected.nextElementSibling
			} as Record<string, Element | null>
		)[e.key];
		if (next === undefined) return;
		e.preventDefault();
		if (next && next !== selected.ownerDocument.documentElement) selected = next;
	}

	function setSize(e: Event & { currentTarget: HTMLInputElement }, axis: 'w' | 'h') {
		const n = clamp(+e.currentTarget.value);
		if (axis === 'w') w = n;
		else h = n;
		e.currentTarget.value = String(n);
	}

	function grab(e: PointerEvent & { currentTarget: HTMLElement }, axis: Axis) {
		e.currentTarget.setPointerCapture(e.pointerId);
		held = { axis, x: e.clientX, y: e.clientY, w, h, s: scale };
	}

	function drag(e: PointerEvent) {
		if (!held) return;
		if (held.axis !== 'y') {
			const nw = clamp(held.w + (e.clientX - held.x) / held.s);
			w = BREAKPOINTS.find((b) => Math.abs(b - nw) <= SNAP) ?? nw;
		}
		if (held.axis !== 'x') h = clamp(held.h + (e.clientY - held.y) / held.s);
	}

	const release = () => (held = null);

	function nudge(e: KeyboardEvent, axis: Axis) {
		const step = e.shiftKey ? 50 : 10;
		const d = ({ ArrowRight: [step, 0], ArrowLeft: [-step, 0], ArrowDown: [0, step], ArrowUp: [0, -step] } as Record<string, [number, number]>)[e.key];
		if (!d) return;
		e.preventDefault();
		if (axis !== 'y') w = clamp(w + d[0]);
		if (axis !== 'x') h = clamp(h + d[1]);
	}
</script>

{#snippet segment(legend: string, name: string, options: [string, string][], value: string, pick: (v: string) => void)}
	<fieldset>
		<legend class="sr-only">{legend}</legend>
		<div class="flex gap-0.5 rounded-sm border border-line p-0.5">
			{#each options as [v, label] (v)}
				<label
					class="label flex h-10 flex-1 cursor-pointer items-center justify-center rounded-sm px-3 text-ink-muted transition-colors hover:text-ink has-[:checked]:bg-brand-tint has-[:checked]:text-brand-ink has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-(--focus-ring)"
				>
					<input type="radio" class="sr-only" {name} value={v} checked={value === v} onchange={() => pick(v)} />
					{label}
				</label>
			{/each}
		</div>
	</fieldset>
{/snippet}

{#snippet handle(axis: Axis, label: string, cls: string, grip: string)}
	<button
		type="button"
		aria-label={label}
		class="group absolute grid touch-none place-items-center max-nav:hidden {cls}"
		onpointerdown={(e) => grab(e, axis)}
		onpointermove={drag}
		onpointerup={release}
		onpointercancel={release}
		onkeydown={(e) => nudge(e, axis)}
	>
		<span class="rounded-pill transition-colors group-hover:bg-brand {held?.axis === axis ? 'bg-brand' : 'bg-line-control'} {grip}"></span>
	</button>
{/snippet}

<!-- Shared by the desktop panel and the phone drawer; done closes the drawer -->
{#snippet simulate(done?: () => void)}
	<section class="flex flex-col gap-2">
		<h2 class="caption text-ink-muted">{t('sim_simulate')}</h2>
		<!-- Tells the app in the frame that another phone was bumped (same-origin message) -->
		<button
			type="button"
			class="vc-btn vc-btn--secondary w-full"
			onclick={() => {
				bump();
				done?.();
			}}
		>
			<HugeiconsIcon icon={NfcIcon} size={20} strokeWidth={1.5} />
			{t('sim_bump')}
		</button>
		<!-- Tells the QR page's Scan tab that a V Card code was read (same-origin message) -->
		<button
			type="button"
			class="vc-btn vc-btn--secondary w-full"
			onclick={() => {
				scan();
				done?.();
			}}
		>
			<HugeiconsIcon icon={QrCodeScanIcon} size={20} strokeWidth={1.5} />
			{t('sim_scan')}
		</button>
		<!-- Tells the app a gear was tapped: Add a gear reads it, otherwise its link opens (same-origin message) -->
		<button
			type="button"
			class="vc-btn vc-btn--secondary w-full"
			onclick={() => {
				gearTap();
				done?.();
			}}
		>
			<HugeiconsIcon icon={SmartPhone02Icon} size={20} strokeWidth={1.5} />
			{t('sim_gear')}
		</button>
		<!-- A brand-new card nobody owns yet, a different one each press -->
		<button
			type="button"
			class="vc-btn vc-btn--secondary w-full"
			onclick={() => {
				gearTap(true);
				done?.();
			}}
		>
			<HugeiconsIcon icon={NfcIcon} size={20} strokeWidth={1.5} />
			{t('sim_gear_empty')}
		</button>
	</section>
{/snippet}

<!-- Chrome is also hidden by CSS under 760px so a phone's first paint shows no toolbar before hydration -->
<div data-theme="white" class="flex h-dvh overflow-hidden max-nav:pb-[env(safe-area-inset-bottom)]">
	{#if !collapsed && !phone.current && !fullView}
		<aside id="sim-panel" class="flex w-[280px] shrink-0 flex-col gap-8 overflow-y-auto border-r border-line p-6 max-nav:hidden">
			<section class="flex flex-col gap-2">
				<h2 class="caption text-ink-muted">{t('sim_device')}</h2>
				<div class="relative">
					<span class="pointer-events-none absolute inset-y-0 left-3 grid place-items-center text-ink-muted">
						<HugeiconsIcon icon={preset?.icon ?? DashboardSquareEditIcon} size={20} strokeWidth={1.5} />
					</span>
					<select
						aria-label={t('sim_device')}
						value={preset?.name ?? ''}
						onchange={(e) => {
							const p = PRESETS.find((p) => p.name === e.currentTarget.value);
							if (p) [w, h] = [p.w, p.h];
						}}
						class="label h-11 w-full cursor-pointer appearance-none rounded-sm border border-line-control bg-ground pr-10 pl-11 text-ink"
					>
						{#if !preset}<option value="">{t('sim_custom')}</option>{/if}
						{#each PRESETS as p (p.name)}
							<option value={p.name}>{p.name} ({p.w} x {p.h})</option>
						{/each}
					</select>
					<span class="pointer-events-none absolute inset-y-0 right-3 grid place-items-center text-ink-muted">
						<HugeiconsIcon icon={ArrowDown01Icon} size={20} strokeWidth={1.5} />
					</span>
				</div>
			</section>

			<section class="flex flex-col gap-2">
				<h2 class="caption text-ink-muted">{t('sim_size')}</h2>
				<div class="grid grid-cols-2 gap-2">
					{#each [['w', 'sim_width', w], ['h', 'sim_height', h]] as const as [axis, key, value] (axis)}
						<label class="flex flex-col gap-1">
							<span class="caption text-ink-muted">{t(key)}</span>
							<input
								type="number"
								min={MIN}
								max={MAX}
								{value}
								onchange={(e) => setSize(e, axis)}
								class="h-11 w-full rounded-sm border border-line-control bg-ground px-3 tabular-nums text-ink"
							/>
						</label>
					{/each}
				</div>
				<button type="button" class="vc-btn vc-btn--secondary w-full" onclick={() => ([w, h] = [h, w])}>
					<HugeiconsIcon icon={RotateClockwiseIcon} size={20} strokeWidth={1.5} />
					{t('sim_rotate')}
				</button>
			</section>

			{@render simulate()}

			{#if project.tools.tools.length}
				<section class="flex flex-col gap-2" aria-label={t('sim_tools')}>
					<h2 class="caption text-ink-muted">{project.tools.title ?? t('sim_tools')}</h2>
					{#each project.tools.tools as tool, i (i)}
						<button
							type="button"
							onclick={() => use(tool)}
							class="flex min-h-11 w-full flex-col justify-center rounded-sm border border-line-control px-3 py-2 text-left transition-colors hover:bg-surface-sunken"
						>
							<span class="label">{tool.label}</span>
							{#if tool.hint}<span class="caption text-ink-muted">{tool.hint}</span>{/if}
						</button>
					{/each}
				</section>
			{/if}

			<button
				type="button"
				aria-pressed={map}
				onclick={() => (map = !map)}
				class="vc-btn vc-btn--secondary mt-auto w-full shrink-0 aria-pressed:border-brand-ink aria-pressed:bg-brand-tint aria-pressed:text-brand-ink"
			>
				<HugeiconsIcon icon={FlowchartIcon} size={20} strokeWidth={1.5} />
				{t('map_toggle')}
			</button>
		</aside>
	{/if}

	<div class="flex min-w-0 flex-1 flex-col">
		<header class="flex h-14 shrink-0 items-center gap-3 border-b border-line px-3 max-nav:hidden" class:hidden={fullView}>
			<button
				type="button"
				aria-label={t('sim_panel')}
				aria-controls="sim-panel"
				aria-expanded={!collapsed}
				onclick={() => (collapsed = !collapsed)}
				class="grid size-10 place-items-center rounded-sm text-ink-muted transition-colors hover:bg-surface-sunken hover:text-ink"
			>
				<HugeiconsIcon icon={SidebarLeftIcon} size={20} strokeWidth={1.5} />
			</button>
			<!-- Reloads only the preview frame, not the simulator -->
			<button
				type="button"
				aria-label={t('sim_reload')}
				title={t('sim_reload')}
				onclick={reload}
				class="grid size-10 place-items-center rounded-sm text-ink-muted transition-colors hover:bg-surface-sunken hover:text-ink"
			>
				<HugeiconsIcon icon={RefreshIcon} size={20} strokeWidth={1.5} />
			</button>
			<span class="label tabular-nums">{w} x {h}</span>
			<span class="caption rounded-pill border border-line px-2 py-0.5 text-ink-muted">{NAMES[tier]}</span>
			<div class="ml-auto flex items-center gap-3">
				<span class="caption tabular-nums text-ink-muted">{Math.round(scale * 100)}%</span>
				{@render segment(t('sim_zoom'), 'sim-zoom', [['fit', t('sim_fit')], ['100', '100%']], zoom, (v) => (zoom = v as 'fit' | '100'))}
				<button
					type="button"
					aria-pressed={inspect}
					onclick={() => (inspect = !inspect)}
					class="label flex h-10 items-center gap-2 rounded-sm px-3 text-ink-muted transition-colors hover:bg-surface-sunken hover:text-ink aria-pressed:bg-brand-tint aria-pressed:text-brand-ink"
				>
					<HugeiconsIcon icon={Cursor01Icon} size={20} strokeWidth={1.5} />
					{t('ins_toggle')}
				</button>
			</div>
		</header>

		{#if mapping}<FlowMap {current} picked={picked?.key ?? null} onpick={(b) => (picked = b)} />{/if}
		<!-- Kept mounted under the map so the preview and inspector keep their page -->
		<div
			bind:clientWidth={cw}
			bind:clientHeight={ch}
			class="min-h-0 flex-1 overflow-auto bg-ground-alt max-nav:overflow-hidden max-nav:bg-none!"
			class:hidden={mapping}
			style="background-image: radial-gradient(var(--line) 1px, transparent 1px); background-size: 16px 16px"
		>
			<div class="flex min-h-full w-max min-w-full flex-col max-nav:w-full">
				<div class="sticky top-0 z-10 h-6 shrink-0 overflow-hidden border-b border-line bg-ground max-nav:hidden" class:hidden={fullView} aria-hidden="true">
					<div class="absolute inset-y-0 bg-brand-tint" style:left="{x0 + lo * scale}px" style:width={hi ? `${(hi - lo) * scale}px` : '100%'}></div>
					{#each [0, ...BREAKPOINTS] as b, i (b)}
						<span
							class="caption absolute inset-y-0 border-l pl-1 leading-6 tabular-nums {tier === i ? 'border-brand-ink text-brand-ink' : 'border-line-control text-ink-muted'}"
							style:left="{x0 + b * scale}px">{b}</span
						>
					{/each}
				</div>

				<!-- Clicking empty canvas clears the selection; Esc does the same from the keyboard -->
				<!-- svelte-ignore a11y_click_events_have_key_events, a11y_no_static_element_interactions -->
				<div class="flex flex-1 p-8 max-nav:p-0" onclick={(e) => e.target === e.currentTarget && (selected = null)}>
					<!-- In phone mode the frame stretches to fill the screen at 100%, unscaled -->
					<div
						class="relative m-auto max-nav:m-0 max-nav:flex-1"
						style:width={phone.current ? null : `${w * scale}px`}
						style:height={phone.current ? null : `${h * scale}px`}
					>
						<div class="size-full overflow-hidden rounded-lg bg-ground shadow-card ring-1 ring-line max-nav:rounded-none max-nav:shadow-none max-nav:ring-0">
							<iframe
								bind:this={frame}
								onload={onLoad}
								src="/preview"
								allow="camera"
								title={t('sim_frame')}
								class="block origin-top-left {held ? 'pointer-events-none' : ''}"
								style:width={phone.current ? '100%' : `${w}px`}
								style:height={phone.current ? '100%' : `${h}px`}
								style:transform={phone.current ? null : `scale(${scale})`}
							></iframe>
						</div>
						{#if inspecting}<Overlay {scale} {hovered} {selected} {tick} {pins} onpin={(el) => (selected = el)} />{/if}
						{@render handle('x', t('sim_resize_w'), 'top-0 -right-5 h-full w-5 cursor-ew-resize', 'h-8 w-1')}
						{@render handle('y', t('sim_resize_h'), '-bottom-5 left-0 h-5 w-full cursor-ns-resize', 'h-1 w-8')}
						{@render handle('xy', t('sim_resize'), '-right-5 -bottom-5 size-5 cursor-nwse-resize', 'size-2')}
					</div>
				</div>
			</div>
		</div>
	</div>

	{#if fullView}
		<button
			type="button"
			onclick={() => (full = false)}
			class="caption fixed top-3 right-3 z-20 rounded-pill border border-line bg-ground/90 px-3 py-1.5 text-ink-muted opacity-60 shadow-sm transition-opacity hover:text-ink hover:opacity-100"
			>{t('sim_full_exit')}</button
		>
	{:else if mapping}<MapNode box={picked} onopen={navigate} />
	{:else if inspecting}<Panel {selected} {tick} onpick={(el) => (selected = el)} bind:notes page={current} {mock} {device} onshow={show} />{/if}

	{#if phone.current}
		<button
			type="button"
			aria-label={t('sim_panel')}
			aria-controls="sim-drawer"
			aria-expanded={open}
			onclick={() => {
				drawer?.showModal();
				open = true;
			}}
			class="fixed top-1/2 left-2 z-30 grid size-11 -translate-y-1/2 place-items-center rounded-pill border border-line bg-ground/60 text-ink backdrop-blur-sm"
		>
			<HugeiconsIcon icon={SidebarLeftIcon} size={20} strokeWidth={1.5} />
		</button>
		<!-- Native modal: dimmed backdrop, Escape, inert app behind and focus back to the button come free.
		     A click on the dialog itself is a click on the backdrop; the panel fills the inner div. -->
		<!-- svelte-ignore a11y_click_events_have_key_events, a11y_no_noninteractive_element_interactions -->
		<dialog
			bind:this={drawer}
			id="sim-drawer"
			aria-label={t('sim_panel')}
			onclose={() => (open = false)}
			onclick={(e) => e.target === e.currentTarget && drawer?.close()}
			class="inset-y-0 right-auto left-0 m-0 h-dvh max-h-none w-[280px] max-w-[85vw] border-r border-line bg-ground p-0 text-ink backdrop:bg-ink/40"
		>
			<div class="flex h-full flex-col gap-8 overflow-y-auto p-6">
				{@render simulate(() => drawer?.close())}
				<button
					type="button"
					class="vc-btn vc-btn--secondary w-full"
					onclick={() => {
						reload();
						drawer?.close();
					}}
				>
					<HugeiconsIcon icon={RefreshIcon} size={20} strokeWidth={1.5} />
					{t('sim_reload')}
				</button>
			</div>
		</dialog>
	{/if}
</div>

<svelte:window
	onkeydown={(e) => {
		fullKey(e);
		key(e);
	}}
/>

<style>
	@media (prefers-reduced-motion: no-preference) {
		dialog[open] {
			transition: translate 200ms ease-out;
		}
		@starting-style {
			dialog[open] {
				translate: -100% 0;
			}
		}
	}
</style>
