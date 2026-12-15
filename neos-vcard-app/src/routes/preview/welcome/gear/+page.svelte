<script lang="ts">
	// Onboarding, page 2: Add a gear; adding one or Skip goes on to the basic profile step.
	import GearAdd from '#lib/GearAdd.svelte';
	import { t } from '#lib/i18n.svelte.js';
</script>

<svelte:head><title>{t('gear_add')} · V Card</title></svelte:head>

<GearAdd onboarding />
