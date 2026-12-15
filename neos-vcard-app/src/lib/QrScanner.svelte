<script lang="ts">
	// Rear camera in a square viewfinder, reading QR codes until one is found, then showing its text
	// (never opening it). Uses the browser's BarcodeDetector where it reads QR, else jsQR, loaded only
	// then. The camera runs only while this is mounted and the page is visible. The simulator's Simulate
	// QR scan (a same-origin 'vc-scan' message) stands in for reading a V Card code: that person's profile
	// grows out of the viewfinder. onread: hand the first code to the caller instead (adding gear), and
	// ignore the simulated person scan.
	import { onMount } from 'svelte';
	import { scanned } from '#lib/bump.svelte.js';
	import { t } from '#lib/i18n.svelte.js';

	let { onread }: { onread?: (text: string) => void } = $props();

	type Status = 'starting' | 'scanning' | 'result' | 'denied' | 'none' | 'blocked';
	type Detect = (v: HTMLVideoElement) => Promise<string | null>;

	let status = $state<Status>('starting');
	let result = $state('');
	let video: HTMLVideoElement;
	let finder: HTMLDivElement;
	let stream: MediaStream | null = null;
	let detect: Detect | null = null;
	let alive = true;
	let raf = 0;
	let last = 0;

	const failed = $derived(status === 'denied' || status === 'none' || status === 'blocked');
	const message = $derived(
		{ starting: t('qr_starting'), scanning: t('qr_point'), result: t('qr_result'), denied: t('qr_denied'), none: t('qr_none'), blocked: t('qr_blocked') }[status]
	);

	async function makeDetector(): Promise<Detect> {
		const BD = (window as any).BarcodeDetector;
		if (BD && (await BD.getSupportedFormats()).includes('qr_code')) {
			const bd = new BD({ formats: ['qr_code'] });
			return async (v) => (await bd.detect(v))[0]?.rawValue ?? null;
		}
		const { default: jsQR } = await import('jsqr');
		const canvas = document.createElement('canvas');
		const ctx = canvas.getContext('2d', { willReadFrequently: true })!;
		return async (v) => {
			canvas.width = v.videoWidth;
			canvas.height = v.videoHeight;
			ctx.drawImage(v, 0, 0);
			return jsQR(ctx.getImageData(0, 0, canvas.width, canvas.height).data, canvas.width, canvas.height)?.data ?? null;
		};
	}

	function stop() {
		cancelAnimationFrame(raf);
		stream?.getTracks().forEach((track) => track.stop());
		stream = null;
	}

	async function start() {
		stop();
		status = 'starting';
		result = '';
		if (!navigator.mediaDevices?.getUserMedia) {
			status = 'blocked';
			return;
		}
		try {
			const s = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' }, audio: false });
			if (!alive) return s.getTracks().forEach((track) => track.stop()); // left while the prompt was open
			stream = s;
		} catch (e) {
			const name = (e as DOMException).name;
			status = name === 'NotAllowedError' ? 'denied' : name === 'NotFoundError' || name === 'OverconstrainedError' ? 'none' : 'blocked';
			return;
		}
		video.srcObject = stream;
		await video.play().catch(() => {});
		detect ??= await makeDetector();
		status = 'scanning';
		loop();
	}

	// Check a frame about every 200ms; stop at the first code
	function loop() {
		raf = requestAnimationFrame(async (now) => {
			if (status !== 'scanning' || !stream) return;
			if (now - last >= 200 && video.readyState >= 2) {
				last = now;
				const text = await detect!(video).catch(() => null);
				if (text && status === 'scanning') {
					result = text;
					status = 'result';
					stop();
					onread?.(text);
					return;
				}
			}
			loop();
		});
	}

	onMount(() => {
		start();
		// Hidden app: release the camera; back: pick up where it was
		const onVisibility = () => {
			if (document.hidden) stop();
			else if (status === 'scanning' || status === 'starting') start();
		};
		document.addEventListener('visibilitychange', onVisibility);
		const onMessage = (e: MessageEvent) => {
			if (!onread && e.origin === location.origin && e.data?.type === 'vc-scan') scanned(finder);
		};
		addEventListener('message', onMessage);
		return () => {
			alive = false;
			document.removeEventListener('visibilitychange', onVisibility);
			removeEventListener('message', onMessage);
			stop();
		};
	});
</script>

<div class="flex flex-col items-center gap-4">
	<div bind:this={finder} class="relative aspect-square w-full overflow-hidden rounded-md border border-line bg-surface-sunken">
		<!-- svelte-ignore a11y_media_has_caption -->
		<video bind:this={video} playsinline muted class="size-full object-cover" class:invisible={status !== 'scanning'}></video>
		{#if status === 'scanning'}
			<span aria-hidden="true" class="absolute inset-[18%] rounded-md border-2 border-brand"></span>
		{:else if status === 'result'}
			<p class="body-sm absolute inset-0 grid place-items-center p-6 text-center break-all text-ink select-text">{result}</p>
		{/if}
	</div>
	<p aria-live="polite" class="body-sm max-w-[320px] text-center {failed ? 'text-ink' : 'text-ink-muted'}">{message}</p>
	{#if status === 'result'}
		<button type="button" class="vc-btn vc-btn--secondary" onclick={start}>{t('qr_again')}</button>
	{:else if failed}
		<button type="button" class="vc-btn vc-btn--secondary" onclick={start}>{t('qr_retry')}</button>
	{/if}
</div>
