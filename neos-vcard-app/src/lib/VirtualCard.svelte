<script lang="ts">
	// The card face of a profile with no V Card card: same box and text positions as NfcCard, so it drops
	// into every slot, but plain on purpose so the real card is worth getting. Flat ground, dashed outline,
	// the logo in one muted colour, a "Virtual" tag where the NFC mark sits, no texture, finish or motion.
	// Decorative, like NfcCard: the page carries the name.
	import Logo from '#lib/Logo.svelte';
	import { t } from '#lib/i18n.svelte.js';

	let { name, meta }: { name: string; meta: string } = $props();
</script>

<div aria-hidden="true" class="card relative aspect-[1.586] w-full overflow-hidden rounded-lg border-[1.5px] border-dashed border-line-control bg-surface-sunken text-left text-ink">
	<Logo label="" class="absolute top-[9%] left-[7%] h-auto w-[30%] text-ink-muted" />
	<span class="caption absolute top-[8%] right-[7%] rounded-sm border border-line-control px-1.5 text-ink-muted">{t('virtual_card')}</span>
	<span class="absolute bottom-[9%] left-[7%]">
		<span class="block text-[clamp(14px,6.2cqw,22px)] leading-tight font-normal tracking-tight">{name}</span>
		<span class="block text-[clamp(10px,3.6cqw,13px)] text-ink-muted">{meta}</span>
	</span>
</div>

<style>
	/* Same type scale as NfcCard (cqw); one-colour logo: its accent follows the text colour */
	.card {
		container-type: inline-size;
		--logo-accent: currentColor;
		--logo-muted: currentColor;
	}
</style>
