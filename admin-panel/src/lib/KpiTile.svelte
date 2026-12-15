<script lang="ts">
	// One dashboard figure (StatRow style): label, light tabular number, and the signed change against the
	// previous period. The number shows at once and glides to a new value when the range changes;
	// instant under reduced motion. Screen readers get the final value only.
	import { untrack } from 'svelte';

	// invert: a rise is bad news (refunds, money still owed), so it reads red; the sign stays true
	let { label, value, show, change, pct, vs, invert = false }: { label: string; value: number; show: (n: number) => string; change: number; pct: string; vs: string; invert?: boolean } = $props();
	const good = $derived(invert ? -change : change);

	let shown = $state(untrack(() => value));

	$effect(() => {
		const to = value;
		if (document.documentElement.classList.contains('reduced')) {
			shown = to;
			return;
		}
		const from = untrack(() => shown);
		if (from === to) return;
		const dur = 360;
		const t0 = performance.now();
		let raf = 0;
		const step = (now: number) => {
			const k = Math.min(1, (now - t0) / dur);
			shown = from + (to - from) * (1 - Math.pow(1 - k, 3));
			if (k < 1) raf = requestAnimationFrame(step);
		};
		raf = requestAnimationFrame(step);
		return () => cancelAnimationFrame(raf);
	});
</script>

<div class="flex min-w-0 flex-col gap-2 bg-ground px-(--row-pad) py-5">
	<dt class="caption truncate text-ink-muted">{label}</dt>
	<dd class="flex flex-col gap-2">
		<span class="text-[34px] leading-10 font-light tracking-[-0.024em] text-ink tabular-nums">
			<span aria-hidden="true">{show(shown)}</span><span class="sr-only">{show(value)}</span>
		</span>
		<span class="body-sm flex items-center gap-1.5">
			<span class="inline-flex items-center gap-1 rounded-sm bg-surface-sunken px-1.5 {good > 0 ? 'text-positive' : good < 0 ? 'text-critical' : 'text-ink-muted'}">
				<span aria-hidden="true">{change > 0 ? '↑' : change < 0 ? '↓' : '→'}</span>
				<span class="tabular-nums">{change > 0 ? '+' : change < 0 ? '−' : ''}{pct}</span>
			</span>
			<span class="truncate text-ink-subtle">{vs}</span>
		</span>
	</dd>
</div>
