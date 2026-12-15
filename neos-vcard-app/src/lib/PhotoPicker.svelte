<script lang="ts">
	// Profile photo: the current photo, Upload photo (the device's picker: camera or gallery on phones) and,
	// once one is uploaded, Remove (back to the illustrated face it had). The picked image is cropped to a
	// centred square and shrunk to 512px, so it stays light wherever the face shows.
	// ponytail: kept as a data URL on the profile until reload; the account API stores the file with a backend.
	import { HugeiconsIcon } from '@hugeicons/svelte';
	import { Camera01Icon } from '@hugeicons/core-free-icons';
	import { faceStyle, type Face } from '#lib/faces.js';
	import { t } from '#lib/i18n.svelte.js';

	let { face = $bindable(), id }: { face: Face; id: string } = $props();
	// svelte-ignore state_referenced_locally
	const drawn = typeof face === 'number' ? face : 0; // the illustrated face to go back to
	let error = $state('');
	let busy = $state(false);

	const SIZE = 512;
	async function shrink(file: File) {
		const img = await createImageBitmap(file);
		const s = Math.min(img.width, img.height);
		const size = Math.min(SIZE, s);
		const canvas = document.createElement('canvas');
		canvas.width = canvas.height = size;
		canvas.getContext('2d')!.drawImage(img, (img.width - s) / 2, (img.height - s) / 2, s, s, 0, 0, size, size);
		img.close();
		return canvas.toDataURL('image/jpeg', 0.85);
	}

	async function pick(e: Event & { currentTarget: HTMLInputElement }) {
		const file = e.currentTarget.files?.[0];
		e.currentTarget.value = ''; // picking the same file again still fires
		if (!file) return;
		error = '';
		if (!file.type.startsWith('image/')) return (error = t('photo_not_image'));
		busy = true;
		try {
			face = await shrink(file);
		} catch {
			error = t('photo_failed');
		} finally {
			busy = false;
		}
	}
</script>

<div class="flex flex-col gap-2">
	<div class="flex items-center gap-4">
		<span aria-hidden="true" class="block size-18 shrink-0 rounded-full bg-surface-sunken {busy ? 'animate-pulse' : ''}" style={faceStyle(face)}></span>
		<div class="flex flex-wrap items-center gap-2">
			<label
				class="vc-btn vc-btn--secondary cursor-pointer has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-(--focus-ring)"
			>
				<input {id} type="file" accept="image/*" class="sr-only" onchange={pick} aria-describedby={error ? `${id}-err` : undefined} />
				<HugeiconsIcon icon={Camera01Icon} size={20} strokeWidth={1.5} />
				{t(typeof face === 'string' ? 'photo_change' : 'photo_upload')}
			</label>
			{#if typeof face === 'string'}
				<button type="button" onclick={() => (face = drawn)} class="label h-11 rounded-sm px-2 text-ink-muted transition-colors duration-(--dur-base) ease-(--ease-out) hover:text-ink">
					{t('photo_remove')}
				</button>
			{/if}
		</div>
	</div>
	{#if error}<p id="{id}-err" class="body-sm text-critical">{error}</p>{/if}
</div>
