// Scroll snap: when a user scroll gesture ends between rest points, ease the page on to the next rest
// point in the gesture's direction. The tween moves scrollY, so every scroll-driven section animates
// along the way. Sections register providers of rest points (document scrollY values); providers are
// read at settle time, so they always match the latest measure(). Inside a free range nothing snaps.

type SnapSet = { points?: number[]; free?: [number, number] };
const providers = new Set<() => SnapSet>();

export function snapPoints(fn: () => SnapSet) {
	providers.add(fn);
	return () => void providers.delete(fn);
}

// All rest points, sorted (the page tour pauses on each)
export function restPoints() {
	const pts = [0];
	for (const fn of providers) pts.push(...(fn().points ?? []));
	return pts.sort((a, b) => a - b);
}

const KEYS: Record<string, number> = { ArrowDown: 1, PageDown: 1, End: 1, ' ': 1, ArrowUp: -1, PageUp: -1, Home: -1 };
// gentle in-out: an ease-out front-loads the motion and the animations rush by
const ease = (x: number) => (1 - Math.cos(Math.PI * x)) / 2;
// settle duration in ms: SPEED per viewport of distance, clamped
const SPEED = 1400;
const MIN = 900;
const MAX = 3200; // long multi-stage glides (App, Business entry) need room to play out

export function initSnap() {
	const html = document.documentElement;
	if (!html.classList.contains('js') || html.classList.contains('reduced')) return () => {};
	let dir = 0;
	let armed = false; // set by a user gesture, cleared once a settle has run (phone momentum can last seconds)
	let touchY = 0;
	let touching = false;
	let tween = 0;
	let timer = 0;

	const cancel = () => {
		cancelAnimationFrame(tween);
		tween = 0;
	};
	const gesture = (d: number) => {
		cancel();
		if (d) dir = Math.sign(d);
		armed = true;
	};

	function settle() {
		// intro locks scrolling with overflow:hidden
		if (touching || tween || !dir || !armed || html.style.overflow === 'hidden') return;
		armed = false;
		const y = scrollY;
		const pts = [0];
		for (const fn of providers) {
			const s = fn();
			if (s.free && y >= s.free[0] && y <= s.free[1]) return;
			if (s.points) pts.push(...s.points);
		}
		if (pts.some((p) => Math.abs(p - y) < 4)) return;
		const t = dir > 0 ? Math.min(...pts.filter((p) => p > y)) : Math.max(...pts.filter((p) => p < y));
		if (!Number.isFinite(t)) return;
		const to = Math.min(t, html.scrollHeight - innerHeight);
		const from = y;
		const dur = Math.min(MAX, Math.max(MIN, (Math.abs(to - from) / innerHeight) * SPEED));
		const t0 = performance.now();
		const step = (now: number) => {
			const k = Math.min(1, (now - t0) / dur);
			scrollTo({ top: from + (to - from) * ease(k), behavior: 'instant' });
			tween = k < 1 ? requestAnimationFrame(step) : 0;
		};
		tween = requestAnimationFrame(step);
	}

	// scrollend waits for trackpad/touch momentum; browsers without it get a short debounce
	const hasEnd = 'onscrollend' in window;
	const later = () => {
		clearTimeout(timer);
		timer = setTimeout(settle, 150);
	};
	const onScroll = () => (hasEnd ? clearTimeout(timer) : later());
	const onWheel = (e: WheelEvent) => {
		if (e.deltaY && !e.ctrlKey) gesture(e.deltaY);
	};
	const onKey = (e: KeyboardEvent) => {
		const t = e.target as HTMLElement;
		if (!(e.key in KEYS) || t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName)) return;
		gesture(e.key === ' ' && e.shiftKey ? -1 : KEYS[e.key]);
	};
	const onTouchStart = (e: TouchEvent) => {
		touching = true;
		touchY = e.touches[0].clientY;
		cancel();
	};
	const onTouchMove = (e: TouchEvent) => {
		const ny = e.touches[0].clientY;
		gesture(touchY - ny);
		touchY = ny;
	};
	const onTouchEnd = () => {
		touching = false;
		later(); // momentum scroll events clear this and scrollend takes over
	};
	const onClick = () => (armed = false); // anchor links and buttons scroll programmatically: never snap after them

	const opts = { passive: true };
	addEventListener('wheel', onWheel, opts);
	addEventListener('keydown', onKey);
	addEventListener('touchstart', onTouchStart, opts);
	addEventListener('touchmove', onTouchMove, opts);
	addEventListener('touchend', onTouchEnd, opts);
	addEventListener('click', onClick);
	addEventListener('scroll', onScroll, opts);
	if (hasEnd) addEventListener('scrollend', settle);
	return () => {
		cancel();
		clearTimeout(timer);
		removeEventListener('wheel', onWheel);
		removeEventListener('keydown', onKey);
		removeEventListener('touchstart', onTouchStart);
		removeEventListener('touchmove', onTouchMove);
		removeEventListener('touchend', onTouchEnd);
		removeEventListener('click', onClick);
		removeEventListener('scroll', onScroll);
		removeEventListener('scrollend', settle);
	};
}
