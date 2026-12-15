<script lang="ts">
	// Bump tutorial animation, head to head like NameDrop, on a diagonal: the other person's phone comes
	// in from the top right, yours from the bottom left, tops facing, and they bump in the middle. They glide in, bump top to top and rebound, a ripple runs out
	// through a 0/1 dot matrix from the contact point (the landing page's DotMatrix), then each screen
	// shows the OTHER person's mini profile, and yours shows "Cards swapped" with a check, before they
	// part. No buttons: a bump just swaps.
	// GSAP timeline in NullMotion's motion language (power3.out entrances, back.out pops, staggers, sine
	// float). Always a dark stage. Screen contents are drawn in container units so they scale with the
	// phone. Loops about every 5s, pauses off screen; with reduced motion it shows the 'saved' frame
	// and a still matrix. Decorative.
	import { onMount } from 'svelte';
	import { gsap } from 'gsap';
	import { HugeiconsIcon } from '@hugeicons/svelte';
	import { CheckmarkCircle02Icon } from '@hugeicons/core-free-icons';
	import DotMatrix from '#lib/DotMatrix.svelte';
	import { faceStyle, type Face } from '#lib/faces.js';
	import { t } from '#lib/i18n.svelte.js';
	import { profile } from '#lib/profile.svelte.js';

	let stage: HTMLDivElement;
	let pair: HTMLDivElement;
	let matrix: DotMatrix;
	let them: HTMLDivElement; // upper phone (the other person), drawn upside down
	let me: HTMLDivElement; // lower phone (the user)

	onMount(() => {
		let tl: gsap.core.Timeline | null = null;
		let visible = true;
		const reduced = document.documentElement.classList.contains('reduced');
		const q = (sel: string) => [...stage.querySelectorAll<HTMLElement>(sel)];

		function build() {
			const at = tl ? tl.progress() : 0;
			tl?.kill();
			gsap.set([them, me, ...q('.incoming'), ...q('.swapped'), ...q('.check')], { clearProps: 'all' });

			const H = stage.offsetHeight;
			const apart = H * 0.06; // distance each phone waits before the bump
			const rebound = H * 0.012;
			// The pair lies on a diagonal: their phone comes in from the top right, yours from the bottom left,
			// and they bump in the middle (every move below runs along that line)
			gsap.set(pair, { transformPerspective: 1000, rotationX: 8, rotation: 40 });

			tl = gsap.timeline({ repeat: reduced ? 0 : -1, repeatDelay: 0.6, paused: true });
			tl.set(q('.incoming'), { y: -12, scale: 0.92, autoAlpha: 0 })
				.set(q('.idle'), { autoAlpha: 1 })
				.set(q('.swapped'), { y: 6, autoAlpha: 0 })
				.set(q('.check'), { scale: 0, autoAlpha: 0 })
				// 0.0 glide in from the top and bottom, stopping a little apart
				.fromTo(them, { y: -H * 0.6, autoAlpha: 0 }, { y: -apart, autoAlpha: 1, duration: 0.7, ease: 'power3.out' }, 0)
				.fromTo(me, { y: H * 0.6, autoAlpha: 0 }, { y: apart, autoAlpha: 1, duration: 0.7, ease: 'power3.out' }, 0.1)
				// 0.75 the bump: tops meet, then spring back a hair
				.to(them, { y: 0, duration: 0.22, ease: 'power2.in' }, 0.75)
				.to(me, { y: 0, duration: 0.22, ease: 'power2.in' }, 0.75)
				.to(them, { y: -rebound, duration: 0.4, ease: 'back.out(2.2)' }, 0.97)
				.to(me, { y: rebound, duration: 0.4, ease: 'back.out(2.2)' }, 0.97)
				// 0.97 the ripple runs out through the matrix from the contact point, a softer echo behind it
				.call(() => matrix.ripple(2.2), [], 0.97)
				.call(() => matrix.ripple(1.1), [], 1.2)
				// 1.3 each screen swaps its idle state for the other person's profile
				.to(q('.idle'), { autoAlpha: 0, duration: 0.2 }, 1.2)
				.to(q('.incoming'), { y: 0, scale: 1, autoAlpha: 1, duration: 0.5, ease: 'back.out(1.6)', stagger: 0.08 }, 1.3)
				// 2.1 "Cards swapped" on your screen
				.to(q('.swapped'), { y: 0, autoAlpha: 1, duration: 0.4, ease: 'power3.out' }, 2.1)
				// 2.7 saved
				.to(q('.check'), { scale: 1, autoAlpha: 1, duration: 0.3, ease: 'back.out(2)' }, 2.7)
				.addLabel('saved', 3.0);
			if (reduced) {
				tl.seek('saved');
				return;
			}
			// 3.1 hold with a gentle float and drift, then part
			tl.to([them, me], { y: (i) => (i ? rebound + 3 : -rebound - 3), duration: 0.5, ease: 'sine.inOut', yoyo: true, repeat: 1 }, 3.1)
				.to(pair, { rotationX: 5, duration: 1, ease: 'sine.inOut', yoyo: true, repeat: 1 }, 3.1)
				.to(them, { y: -H * 0.6, autoAlpha: 0, duration: 0.5, ease: 'power2.in' }, 4.2)
				.to(me, { y: H * 0.6, autoAlpha: 0, duration: 0.5, ease: 'power2.in' }, 4.2);
			tl.progress(at);
			if (visible) tl.play();
		}

		const io = new IntersectionObserver(([entry]) => {
			visible = entry.isIntersecting;
			if (reduced) return;
			if (visible) tl?.play();
			else tl?.pause();
		});
		io.observe(stage);
		let rf = 0;
		const ro = new ResizeObserver(() => {
			cancelAnimationFrame(rf);
			rf = requestAnimationFrame(build);
		});
		ro.observe(stage);
		return () => {
			io.disconnect();
			ro.disconnect();
			cancelAnimationFrame(rf);
			tl?.kill();
		};
	});
</script>

{#snippet device(person: { name: string; meta: string; face: Face }, mine: boolean)}
	<div class="frame">
		<span class="side s1"></span>
		<span class="side s2"></span>
		<span class="side s3"></span>
		<div class="screen">
			<span class="island"></span>
			<div class="status"><span>9:41</span><span class="bars"><i></i><i></i><i></i></span></div>
			<p class="idle">V Card</p>
			<div class="content">
				<div class="incoming">
					<span class="mini-card"><span class="mini-logo"></span></span>
					<span class="face" style={faceStyle(person.face)}></span>
					<p class="who">{person.name}</p>
					<p class="meta">{person.meta}</p>
				</div>
				{#if mine}
					<p class="swapped">{t('cards_swapped')}</p>
					<span class="check"><HugeiconsIcon icon={CheckmarkCircle02Icon} size={14} strokeWidth={2} /></span>
				{/if}
			</div>
		</div>
	</div>
{/snippet}

<div bind:this={stage} data-theme="black" aria-hidden="true" class="stage relative h-full w-full overflow-hidden rounded-lg">
	<DotMatrix bind:this={matrix} />
	<div bind:this={pair} class="pair absolute inset-0">
		<div bind:this={them} class="device upper">
			<!-- Their phone receives your card -->
			<div class="flip">{@render device({ name: profile.name, meta: profile.occupation, face: profile.face }, false)}</div>
		</div>
		<div bind:this={me} class="device lower">
			{@render device({ name: 'Farzana Akter', meta: 'Doctor', face: 6 }, true)}
		</div>
	</div>
</div>

<style>
	/* Always dark: the matrix on black, like the landing page */
	.stage {
		container-type: size;
		background: var(--ground);
		/* Two phones stacked tops-together; each at most 40% of the height, never too wide */
		--ph: min(34cqh, 62cqw); /* smaller than upright: the pair is tilted 40 degrees */
		--pw: calc(var(--ph) * 0.47);
		--gap: 1.2cqh;
	}
	.device {
		position: absolute;
		left: calc(50% - var(--pw) / 2);
		width: var(--pw);
		height: var(--ph);
		container-type: inline-size;
	}
	.upper {
		top: calc(50% - var(--gap) / 2 - var(--ph));
	}
	.lower {
		top: calc(50% + var(--gap) / 2);
	}
	.flip {
		position: absolute;
		inset: 0;
		rotate: 180deg;
	}

	/* Thin metal frame, black screen with an even bezel */
	.frame {
		position: absolute;
		inset: 0;
		padding: 1.6cqi;
		border-radius: 16cqi;
		background: linear-gradient(140deg, var(--ink-subtle), var(--line-control) 40%, var(--ink-subtle) 70%, var(--line-control));
		box-shadow: 0 6cqi 18cqi rgba(0, 0, 0, 0.6);
	}
	.side {
		position: absolute;
		width: 1.2cqi;
		border-radius: 1cqi;
		background: var(--line-control);
	}
	.s1 {
		left: -0.8cqi;
		top: 20%;
		height: 6%;
	}
	.s2 {
		left: -0.8cqi;
		top: 29%;
		height: 10%;
	}
	.s3 {
		right: -0.8cqi;
		top: 26%;
		height: 14%;
	}
	.screen {
		position: relative;
		height: 100%;
		overflow: hidden;
		border-radius: 14.5cqi;
		border: 2.4cqi solid #000;
		background: var(--surface-card);
		color: var(--ink);
	}
	.island {
		position: absolute;
		top: 3cqi;
		left: 50%;
		width: 28cqi;
		height: 8cqi;
		translate: -50% 0;
		border-radius: 999px;
		background: #000;
	}
	.status {
		display: flex;
		justify-content: space-between;
		align-items: center;
		padding: 4cqi 8cqi 0;
		font-size: 6cqi;
		line-height: 1;
		font-weight: 500;
	}
	.bars {
		display: flex;
		gap: 1cqi;
		align-items: flex-end;
	}
	.bars i {
		display: block;
		width: 1.6cqi;
		background: var(--ink);
		border-radius: 0.5cqi;
	}
	.bars i:nth-child(1) {
		height: 2.5cqi;
	}
	.bars i:nth-child(2) {
		height: 3.5cqi;
	}
	.bars i:nth-child(3) {
		height: 4.5cqi;
	}
	.idle {
		position: absolute;
		inset: 0;
		display: grid;
		place-items: center;
		font-size: 8cqi;
		font-weight: 500;
		letter-spacing: 0.02em;
		color: var(--ink-subtle);
	}
	.content {
		position: absolute;
		inset: 20% 9% 7%;
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: 5cqi;
	}
	.incoming {
		width: 100%;
		display: flex;
		flex-direction: column;
		align-items: center;
		text-align: center;
	}
	/* The person's V Card as a small cover, photo overlapping its lower edge, like the profile */
	.mini-card {
		position: relative;
		width: 100%;
		aspect-ratio: 1.586;
		border-radius: 5cqi;
		background: linear-gradient(135deg, var(--surface-sunken), var(--line-control));
		box-shadow: inset 0 0 0 0.4cqi rgba(255, 255, 255, 0.08);
	}
	.mini-logo {
		position: absolute;
		top: 9%;
		left: 8%;
		width: 26%;
		height: 9%;
		border-radius: 1cqi;
		background: var(--brand);
	}
	.face {
		width: 24cqi;
		height: 24cqi;
		margin-top: -12cqi;
		position: relative; /* above the card it overlaps */
		z-index: 1;
		border-radius: 50%;
		box-shadow: 0 0 0 1.4cqi var(--surface-card);
	}
	.who {
		margin-top: 3cqi;
		font-size: 7.5cqi;
		line-height: 1.2;
		font-weight: 500;
		white-space: nowrap;
	}
	.meta {
		font-size: 5.5cqi;
		line-height: 1.3;
		color: var(--ink-muted);
	}
	.swapped {
		font-size: 6cqi;
		line-height: 1.2;
		font-weight: 500;
		color: var(--ink-muted);
	}
	.check {
		display: grid;
		place-items: center;
		width: 14cqi;
		height: 14cqi;
		border-radius: 50%;
		background: var(--brand-tint);
		color: var(--brand-ink);
	}
</style>
